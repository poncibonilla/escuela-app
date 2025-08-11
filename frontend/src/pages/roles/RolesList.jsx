import React, { useEffect, useState, useCallback, useMemo } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Typography,
  IconButton,
  Tooltip,
  Button,
  Box,
  Modal,
  TextField,
  Stack,
  InputAdornment,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import ValidatedTextField from "../../components/validator/ValidatedTextField";
import CustomPagination from "../../components/common/CustomPagination";
import datagridEsLocale from "../../locales/datagridEsLocale"; 

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

const RolesList = () => {
  const [roles, setRoles] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [editingRoleId, setEditingRoleId] = useState(null);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [filtro, setFiltro] = useState("");
  const [tocado, setTocado] = useState(false);

  const token = useMemo(() => localStorage.getItem("token"), []);

  const fetchRoles = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/roles", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRoles(res.data);
    } catch (error) {
      Swal.fire("Error", "Error al obtener roles", "error");
    }
  }, [token]);

  useEffect(() => {
    if (token) fetchRoles();
  }, [fetchRoles, token]);

  const handleOpenCrear = () => {
    setModoEdicion(false);
    setEditingRoleId(null);
    setNombre("");
    setDescripcion("");
    setModalOpen(true);
    setTocado(false);
  };

  const handleOpenEditar = (role) => {
    setModoEdicion(true);
    setEditingRoleId(role.id);
    setNombre(role.nombre);
    setDescripcion(role.descripcion);
    setModalOpen(true);
    setTocado(false);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setNombre("");
    setDescripcion("");
    setEditingRoleId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTocado(true);

    if (!nombre.trim() || !descripcion.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Campos requeridos",
        text: "Por favor completa todos los campos.",
      });
      return;
    }

    try {
      if (modoEdicion) {
        await axios.put(
          `http://localhost:3001/api/roles/${editingRoleId}`,
          { nombre, descripcion },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Swal.fire("Actualizado", "Rol actualizado correctamente", "success");
      } else {
        await axios.post(
          "http://localhost:3001/api/roles",
          { nombre, descripcion },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Swal.fire("Creado", "Rol creado correctamente", "success");
      }

      fetchRoles();
      handleCloseModal();
    } catch (error) {
      if (error.response && error.response.status === 422) {
        const errores = error.response.data.errores;
        const mensajes = errores.map((e) => `• ${e.msg}`).join("<br>");
        Swal.fire({
          icon: "error",
          title: "Errores de validación",
          html: mensajes,
        });
      } else {
        Swal.fire("Error", "No se pudo guardar el rol", "error");
      }
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3001/api/roles/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRoles((prev) => prev.filter((role) => role.id !== id));
        Swal.fire("Eliminado", "El rol ha sido eliminado", "success");
      } catch {
        Swal.fire("Error", "No se pudo eliminar el rol", "error");
      }
    }
  };

  const rolesFiltrados = roles.filter((r) => {
    const b = filtro.toLowerCase();
    return (
      r.nombre.toLowerCase().includes(b) ||
      (r.descripcion && r.descripcion.toLowerCase().includes(b))
    );
  });

  const columns = [
    { field: "id", headerName: "ID", width: 100 },
    { field: "nombre", headerName: "Nombre", flex: 1 },
    { field: "descripcion", headerName: "Descripción", flex: 1 },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <>
          <Tooltip title="Editar">
            <IconButton
              color="primary"
              onClick={() => handleOpenEditar(params.row)}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton
              color="error"
              onClick={() => handleDelete(params.row.id)}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Lista de Roles
      </Typography>

      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddCircleIcon />}
          onClick={handleOpenCrear}
        >
          Crear Rol
        </Button>

        <TextField
          label="Buscar"
          size="small"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          sx={{ width: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Stack>

      <Box sx={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={rolesFiltrados}
          columns={columns}
          pageSize={5}
          rowsPerPageOptions={[5, 10, 25]}
          getRowId={(row) => row.id}
          disableSelectionOnClick
          slots={{
            pagination: CustomPagination,
          }}
          localeText={{
            noRowsLabel: "Roles no registrados",
            ...datagridEsLocale,
          }}
        />
      </Box>

      <Modal open={modalOpen} onClose={handleCloseModal}>
        <Box component="form" onSubmit={handleSubmit} sx={modalStyle}>
          <Typography variant="h6" mb={2}>
            {modoEdicion ? "Editar Rol" : "Crear Rol"}
          </Typography>

          <ValidatedTextField
            label="Nombre"
            name="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            onBlur={() => setTocado(true)}
            touched={tocado}
          />

          <ValidatedTextField
            label="Descripción"
            name="descripcion"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            onBlur={() => setTocado(true)}
            touched={tocado}
          />

          <Stack direction="row" justifyContent="flex-end" mt={3} spacing={2}>
            <Button onClick={handleCloseModal} startIcon={<CancelIcon />} variant="outlined" color="primary" fullWidth>Cancelar</Button>
            <Button variant="contained" startIcon={<SaveIcon />} fullWidth type="submit">
              {modoEdicion ? "Actualizar" : "Guardar"}
            </Button>
          </Stack>
        </Box>
      </Modal>
    </Box>
  );
};

export default RolesList;
