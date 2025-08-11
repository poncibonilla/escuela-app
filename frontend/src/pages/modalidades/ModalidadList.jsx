import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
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

const ModalidadList = () => {
  const [modalidades, setModalidades] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [filtro, setFiltro] = useState("");
  const [tocado, setTocado] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      Swal.fire("Sesión expirada", "Por favor, inicia sesión nuevamente.", "warning");
      navigate("/login");
    }
  }, [navigate, token]);

  const fetchModalidades = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/modalidades", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setModalidades(res.data);
    } catch (error) {
      if (error.response?.status === 401) {
        Swal.fire("Token inválido", "Tu sesión ha expirado. Inicia sesión.", "error");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        Swal.fire("Error", "Error al obtener modalidades", "error");
      }
    }
  }, [token, navigate]);

  useEffect(() => {
    if (token) fetchModalidades();
  }, [fetchModalidades, token]);

  const handleOpenCrear = () => {
    setModoEdicion(false);
    setEditingId(null);
    setNombre("");
    setDescripcion("");
    setModalOpen(true);
    setTocado(false);
  };

  const handleOpenEditar = (modalidad) => {
    setModoEdicion(true);
    setEditingId(modalidad.id);
    setNombre(modalidad.nombre || "");
    setDescripcion(modalidad.descripcion || "");
    setModalOpen(true);
    setTocado(false);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setNombre("");
    setDescripcion("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTocado(true);

    if (!nombre.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Campo requerido",
        text: "El nombre es obligatorio.",
      });
      return;
    }

    const payload = {
      nombre: nombre.trim(),
      descripcion: descripcion?.trim() || null,
    };

    try {
      if (modoEdicion) {
        await axios.put(`http://localhost:3001/api/modalidades/${editingId}`, payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Swal.fire("Actualizado", "Modalidad actualizada correctamente", "success");
      } else {
        await axios.post("http://localhost:3001/api/modalidades", payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Swal.fire("Creado", "Modalidad creada correctamente", "success");
      }

      fetchModalidades();
      handleCloseModal();
    } catch (error) {
      if (error.response?.status === 422) {
        const errores = error.response.data.errores;
        const mensajes = errores.map((e) => `• ${e.msg}`).join("<br>");
        Swal.fire({
          icon: "error",
          title: "Errores de validación",
          html: mensajes,
        });
      } else {
        Swal.fire("Error", "No se pudo guardar la modalidad", "error");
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
        await axios.delete(`http://localhost:3001/api/modalidades/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setModalidades((prev) => prev.filter((m) => m.id !== id));
        Swal.fire("Eliminado", "La modalidad ha sido eliminada", "success");
      } catch {
        Swal.fire("Error", "No se pudo eliminar la modalidad", "error");
      }
    }
  };

  const modalidadesFiltradas = modalidades.filter((m) => {
    const b = filtro.toLowerCase();
    return (
      m.nombre.toLowerCase().includes(b) ||
      (m.descripcion && m.descripcion.toLowerCase().includes(b))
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
            <IconButton color="primary" onClick={() => handleOpenEditar(params.row)}>
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton color="error" onClick={() => handleDelete(params.row.id)}>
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
        Lista de Modalidades
      </Typography>

      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddCircleIcon />}
          onClick={handleOpenCrear}
        >
          Crear Modalidad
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
          rows={modalidadesFiltradas}
          columns={columns}
          pageSize={5}
          rowsPerPageOptions={[5, 10, 25]}
          getRowId={(row) => row.id}
          disableSelectionOnClick
          slots={{ pagination: CustomPagination }}
          localeText={{
            noRowsLabel: "Modalidades no registradas",
            ...datagridEsLocale,
          }}
        />
      </Box>

      <Modal open={modalOpen} onClose={handleCloseModal}>
        <Box component="form" onSubmit={handleSubmit} sx={modalStyle}>
          <Typography variant="h6" mb={2}>
            {modoEdicion ? "Editar Modalidad" : "Crear Modalidad"}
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
            <Button
              onClick={handleCloseModal}
              startIcon={<CancelIcon />}
              variant="outlined"
              color="primary"
              fullWidth
            >
              Cancelar
            </Button>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              fullWidth
              type="submit"
            >
              {modoEdicion ? "Actualizar" : "Guardar"}
            </Button>
          </Stack>
        </Box>
      </Modal>
    </Box>
  );
};

export default ModalidadList;
