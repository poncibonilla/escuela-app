import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Typography,
  Button,
  Box,
  Modal,
  Stack,
  TextField,
  Alert,
  Tooltip,
} from "@mui/material";
import { DataGrid, GridActionsCellItem } from "@mui/x-data-grid";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import ProfesorFormFields from "../../components/forms/profesores/ProfesorFormFields";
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

const ProfesorList = () => {
  const [profesores, setProfesores] = useState([]);
  const [error, setError] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({
    CI: "",
    usuario_id: "",
  });
  const [selectedId, setSelectedId] = useState(null);
  const [usuarios, setUsuarios] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [touchedFields, setTouchedFields] = useState({});

  const token = localStorage.getItem("token");

  const cargarProfesores = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/profesores", {
        headers: { Authorization: `Bearer ${token}` },
        params: { q: busqueda.trim() },
      });
      setProfesores(res.data);
    } catch {
      setError("Error al cargar profesores");
    }
  }, [token, busqueda]);

  const cargarUsuarios = useCallback(async () => {
  try {
    const res = await axios.get("http://localhost:3001/api/usuarios/profesores", {
      headers: { Authorization: `Bearer ${token}` },
    });
    //console.log("Usuarios recibidos:", res.data);
    setUsuarios(res.data);
  } catch (err) {
    console.error("Error al cargar usuarios:", err);
  }
}, [token]);

  useEffect(() => {
    cargarProfesores();
    cargarUsuarios();
  }, [cargarProfesores, cargarUsuarios]);

  const abrirModalCrear = () => {
    setForm({
      CI: "",
      usuario_id: "",
    });
    setSelectedId(null);
    setEditando(false);
    setOpenModal(true);
  };

  const abrirModalEditar = (profesor) => {
    setForm({
      ...profesor,
      usuario_id: profesor.usuario_id,
    });
    setSelectedId(profesor.id);
    setEditando(true);
    setOpenModal(true);
  };

  const eliminarProfesor = async (id) => {
    const confirmacion = await Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!confirmacion.isConfirmed) return;
    try {
      await axios.delete(`http://localhost:3001/api/profesores/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      Swal.fire({
        icon: "success",
        title: "Eliminado",
        text: "El estudiante ha sido eliminado",
        timer: 2000,
        showConfirmButton: false,
      });

      cargarProfesores();
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo eliminar el profesor",
      });
    }
  };


  // Ajuste en handleSubmit para enviar el estado como 'activo' o 'inactivo'

 const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Datos enviados:", form);

  const camposObligatorios = ["CI", "usuario_id"];
  if (camposObligatorios.some((campo) => !form[campo])) {
    Swal.fire({
      icon: "warning",
      title: "Campos incompletos",
      text: "Por favor completa todos los campos requeridos",
    });
    return;
  }

  // Normalizar estado antes de enviar
  const payload = {
    ...form,
    estado: form.estado?.toLowerCase() || "activo",
  };

  try {
    if (editando) {
      await axios.put(
        `http://localhost:3001/api/profesores/${selectedId}`,
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Profesor actualizado",
        timer: 2000,
        showConfirmButton: false,
      });
    } else {
      await axios.post(
        "http://localhost:3001/api/profesores",
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Profesor creado",
        timer: 2000,
        showConfirmButton: false,
      });
    }

    setOpenModal(false);
    cargarProfesores();
  } catch (err) {
    console.error("Error en handleSubmit:", err.response?.data || err);
    Swal.fire({
      icon: "error",
      title: "Error",
      text: err.response?.data?.error || "Error inesperado al guardar profesor",
    });
  }
};



  const columns = [
    {
      field: "usuario_id",
      headerName: "Nombre completo",
      flex: 1,
      renderCell: (params) => {
        const UsuarioId = params.row.usuario_id;
        const usuario = usuarios.find((c) => c.id === UsuarioId);
        return usuario ? usuario.nombre : "Sin usuario";
      },
    },
    { field: "CI", headerName: "CI", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    {
      field: "estado",
      headerName: "Estado",
      flex: 1,
      renderCell: (params) => {
        const estado = params.row.estado?.toLowerCase();
        const color = estado === "activo" ? "#4caf50" : "#f44336"; // verde o rojo

        return (
          <span
            style={{
              backgroundColor: color,
              color: "white",
              padding: "2px 8px",
              borderRadius: "4px",
              fontWeight: "bold",
            }}
          >
            {params.row.estado || "Desconocido"}
          </span>
        );
      },
    },
    {
      field: "actions",
      headerName: "Acciones",
      type: "actions",
      width: 100,
      getActions: (params) => [
        <Tooltip title="Editar">
          <GridActionsCellItem
            icon={<EditIcon color="primary" />}
            label="Editar"
           onClick={() => abrirModalEditar(params.row)} // <-- corregido
          />
        </Tooltip>,
        <Tooltip title="Eliminar">
          <GridActionsCellItem
            icon={<DeleteIcon color="error" />}
            label="Eliminar"
            onClick={() => eliminarProfesor(params.id)} // <-- corregido
          />
        </Tooltip>,
      ],
    },
  ];

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Lista de Profesores
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Button
          onClick={abrirModalCrear}
          variant="contained"
          startIcon={<AddCircleIcon />}
        >
          Crear Profesor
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
          rows={profesores}
          columns={columns}
          getRowId={(row) => row.id}
          disableRowSelectionOnClick
          pagination
          pageSizeOptions={[7, 10, 20]}
          slots={{ pagination: CustomPagination }}
          localeText={{
            noRowsLabel: "Profesores no registrados",
            MuiTablePagination: { labelRowsPerPage: "Filas por página" },
            ...datagridEsLocale,
          }}
        />
      </div>

      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <Box component="form" onSubmit={handleSubmit} sx={styleModal}>
          <Typography variant="h6" mb={2}>
            {editando ? "Editar Profesor" : "Crear Profesor"}
          </Typography>

          <ProfesorFormFields
            formData={form}
            setFormData={setForm}
            errors={{}} // si aún no tienes validaciones, deja un objeto vacío
            usuarios={usuarios}
            touchedFields={touchedFields}
            handleBlur={(field) =>
              setTouchedFields((prev) => ({ ...prev, [field]: true }))
            }
          />

          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <Button
              variant="outlined"
              color="primary"
              onClick={() => setOpenModal(false)}
              startIcon={<CancelIcon />}
              fullWidth
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              startIcon={<SaveIcon />}
              fullWidth
            >
              {editando ? "Actualizar" : "Guardar"}
            </Button>
          </Stack>
        </Box>
      </Modal>
    </Box>
  );
};

export default ProfesorList;
