import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Typography,
  Button,
  Box,
  Modal,
  Stack,
  TextField,
  Tooltip,
} from "@mui/material";
import { DataGrid, GridActionsCellItem } from "@mui/x-data-grid";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import AsignaturaFormFields from "../../components/forms/asignaturas/AsignaturaFormFields";
import CustomPagination from "../../components/common/CustomPagination";
import datagridEsLocale from "../../locales/datagridEsLocale";

const styleModal = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

const AsignaturaList = () => {
  const [asignaturas, setAsignaturas] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [formData, setFormData] = useState({ id: null, nombre: "", descripcion: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [busqueda, setBusqueda] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      Swal.fire("Sesíon expirada", "Por favor, inicia sesión nuevamente.", "warning");
      navigate("/login");
    }
  }, [navigate, token]);

  const fetchAsignaturas = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/asignaturas", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAsignaturas(res.data);
    } catch (error) {
      if (error.response?.status === 401) {
        Swal.fire("Token inválido", "Tu sesión ha expirado. Inicia sesión.", "error");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        Swal.fire("Error", "Error al obtener asignaturas", "error");
      }
    }
  }, [token, navigate]);

  useEffect(() => {
    if (token) fetchAsignaturas();
  }, [fetchAsignaturas, token]);

  const handleOpenCrear = () => {
    setModoEdicion(false);
    setFormData({ id: null, nombre: "", descripcion: "" });
    setErrors({});
    setTouched({});
    setOpenModal(true);
  };

  const handleOpenEditar = (asignatura) => {
    setModoEdicion(true);
    setFormData({ id: asignatura.id, nombre: asignatura.nombre || "", descripcion: asignatura.descripcion || "" });
    setErrors({});
    setTouched({});
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setFormData({ id: null, nombre: "", descripcion: "" });
    setErrors({});
    setTouched({});
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = true;
    if (!formData.descripcion.trim()) newErrors.descripcion = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ nombre: true, descripcion: true });

    if (!validateForm()) {
      Swal.fire({ icon: "warning", title: "Campos requeridos", text: "Por favor completa todos los campos." });
      return;
    }

    try {
      if (modoEdicion) {
        await axios.put(`http://localhost:3001/api/asignaturas/${formData.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Swal.fire("Actualizado", "Asignatura actualizada correctamente", "success");
      } else {
        await axios.post("http://localhost:3001/api/asignaturas", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Swal.fire("Creado", "Asignatura creada correctamente", "success");
      }
      fetchAsignaturas();
      handleCloseModal();
    } catch (error) {
      Swal.fire("Error", "Error al guardar asignatura", "error");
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
        await axios.delete(`http://localhost:3001/api/asignaturas/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Swal.fire("Eliminado", "Asignatura eliminada correctamente", "success");
        fetchAsignaturas();
      } catch {
        Swal.fire("Error", "Error al eliminar asignatura", "error");
      }
    }
  };

  const asignaturasFiltradas = asignaturas.filter((a) => {
    const b = busqueda.toLowerCase();
    return (
      a.nombre.toLowerCase().includes(b) ||
      (a.descripcion && a.descripcion.toLowerCase().includes(b))
    );
  });

  const columns = [
    { field: "nombre", headerName: "Nombre", flex: 1 },
    { field: "descripcion", headerName: "Descripción", flex: 2 },
    {
      field: "actions",
      headerName: "Acciones",
      type: "actions",
      width: 100,
      getActions: (params) => [
        <Tooltip title="Editar" key="edit-tooltip">
          <GridActionsCellItem
            icon={<EditIcon color="primary" />}
            label="Editar"
            onClick={() => handleOpenEditar(params.row)}
          />
        </Tooltip>,
        <Tooltip title="Eliminar" key="delete-tooltip">
          <GridActionsCellItem
            icon={<DeleteIcon color="error" />}
            label="Eliminar"
            onClick={() => handleDelete(params.id)}
          />
        </Tooltip>,
      ],
    },
  ];

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Listado de Asignaturas
      </Typography>

      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Button variant="contained" startIcon={<AddCircleIcon />} onClick={handleOpenCrear}>
          Crear Asignatura
        </Button>

        <TextField
          label="Buscar"
          size="small"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          sx={{ width: 300 }}
        />
      </Stack>

      <div style={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={asignaturasFiltradas}
          columns={columns}
          getRowId={(row) => row.id}
          pageSize={7}
          rowsPerPageOptions={[7, 10]}
          disableSelectionOnClick
          slots={{ pagination: CustomPagination }}
          localeText={{ noRowsLabel: "Asignaturas no registradas", ...datagridEsLocale }}
        />
      </div>

      <Modal open={openModal} onClose={handleCloseModal}>
        <Box component="form" onSubmit={handleSubmit} sx={styleModal}>
          <Typography variant="h6" mb={2}>
            {modoEdicion ? "Editar Asignatura" : "Crear Asignatura"}
          </Typography>

          <AsignaturaFormFields
            formData={formData}
            setFormData={setFormData}
            errors={errors}
            touched={touched}
            setTouched={setTouched}
          />

          <Stack direction="row" justifyContent="flex-end" mt={3} spacing={2}>
            <Button onClick={handleCloseModal} startIcon={<CancelIcon />} variant="outlined" color="primary" fullWidth>
              Cancelar
            </Button>
            <Button variant="contained" startIcon={<SaveIcon />} fullWidth type="submit">
              {modoEdicion ? "Actualizar" : "Guardar"}
            </Button>
          </Stack>
        </Box>
      </Modal>
    </Box>
  );
};

export default AsignaturaList;
