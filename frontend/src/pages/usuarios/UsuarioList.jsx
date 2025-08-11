import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Typography,
  IconButton,
  Tooltip,
  Button,
  Modal,
  Box,
  Stack,
  Alert,
  TextField,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Edit, Delete } from "@mui/icons-material";
import axios from "axios";
import Swal from "sweetalert2";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import UsuarioFormFields from "../../components/forms/usuarios/UsuarioFormFields";
import CustomPagination from "../../components/common/CustomPagination";
import datagridEsLocale from "../../locales/datagridEsLocale";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "75%",
  maxWidth: 700,
  maxHeight: "90vh",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
  overflowY: "auto",
};

const UsuarioList = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    telefono: "",
    direccion: "",
    foto_perfil: "",
    rol_id: "",
    estado: "",
  });
  const [selectedId, setSelectedId] = useState(null);
  const [roles, setRoles] = useState([]);
  const [estados, setEstados] = useState([]);
  const [touchedFields, setTouchedFields] = useState({});
  const [busqueda, setBusqueda] = useState("");

  const token = localStorage.getItem("token");

  const navigate = useNavigate();

  const handleTokenExpired = useCallback(() => {
    Swal.fire(
      "Sesión expirada",
      "Tu sesión ha expirado. Por favor, inicia sesión nuevamente.",
      "warning"
    );
    localStorage.removeItem("token");
    navigate("/login");
  }, [navigate]);

  const cargarUsuarios = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/usuarios", {
        headers: { Authorization: `Bearer ${token}` },
        params: { q: busqueda.trim() },
      });
      setUsuarios(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        handleTokenExpired();
      } else {
        console.error(err);
        setError("Error al cargar usuarios");
      }
    }
  }, [token, busqueda, handleTokenExpired]);

  const cargarRoles = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/roles", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRoles(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        handleTokenExpired();
      } else {
        console.error("Error al cargar roles:", err);
      }
    }
  }, [token, handleTokenExpired]);

  const cargarEstados = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/estados", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEstados(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        handleTokenExpired();
      } else {
        console.error("Error al cargar estados:", err);
      }
    }
  }, [token, handleTokenExpired]);

  useEffect(() => {
    cargarUsuarios();
  }, [cargarUsuarios]);

  useEffect(() => {
    cargarRoles();
    cargarEstados();
  }, [cargarRoles, cargarEstados]);

  const handleSearchChange = (e) => setBusqueda(e.target.value);

  const eliminarUsuario = async (id) => {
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
      await axios.delete(`http://localhost:3001/api/usuarios/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Swal.fire({
        icon: "success",
        title: "Eliminado",
        text: "El usuario ha sido eliminado",
        timer: 2000,
        showConfirmButton: false,
      });

      cargarUsuarios();
    } catch (err) {
      if (err.response?.status === 401) {
        handleTokenExpired();
      } else {
        console.error(err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudo eliminar el usuario",
        });
      }
    }
  };

  const abrirModalCrear = () => {
    setForm({
      nombre: "",
      email: "",
      password: "",
      direccion: "",
      telefono: "",
      foto_perfil: "",
      rol_id: "",
      estado: "",
    });
    setSelectedId(null);
    setEditando(false);
    setOpenModal(true);
  };

  const abrirModalEditar = (usuario) => {
    const estadoNombre =
      estados.find(
        (e) =>
          e.id === usuario.estado ||
          e.nombre.toLowerCase() === usuario.estado.toLowerCase()
      )?.nombre || usuario.estado;

    setForm({ ...usuario, estado: estadoNombre, rol_id: usuario.rol_id });
    setSelectedId(usuario.id);
    setEditando(true);
    setOpenModal(true);
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.nombre ||
      !form.email ||
      (!editando && !form.password) ||
      !form.telefono ||
      !form.direccion ||
      !form.rol_id ||
      !form.estado
    ) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Por favor completa todos los campos requeridos",
      });
      return;
    }

    try {
      if (editando) {
        const { nombre, telefono, direccion, foto_perfil, estado } = form;
        const payload = {
          nombre,
          telefono,
          direccion,
          foto_perfil,
          estado: estado.toLowerCase(),
        };

        await axios.put(
          `http://localhost:3001/api/usuarios/${selectedId}`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        Swal.fire({
          icon: "success",
          title: "Usuario actualizado",
          text: "El usuario se ha actualizado correctamente",
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        const payload = {
          nombre: form.nombre,
          email: form.email,
          password: form.password,
          telefono: form.telefono,
          direccion: form.direccion,
          foto_perfil: form.foto_perfil,
          rol_id: form.rol_id,
          estado: form.estado,
        };

        await axios.post("http://localhost:3001/api/usuarios", payload, {
          headers: { Authorization: `Bearer ${token}` },
        });

        Swal.fire({
          icon: "success",
          title: "Usuario creado",
          text: "El usuario ha sido registrado exitosamente",
          timer: 2000,
          showConfirmButton: false,
        });
      }

      setOpenModal(false);
      cargarUsuarios();
    } catch (err) {
      if (err.response?.status === 401) {
        handleTokenExpired();
      } else {
        console.error("Error en handleSubmit:", err);
        const mensaje = err.response?.data?.error || "Error al guardar usuario";
        Swal.fire({
          icon: "error",
          title: "Error",
          text: mensaje,
        });
      }
    }
  };

  const columns = [
    {
      field: "nombre",
      headerName: "Nombre",
      flex: 1,
      headerAlign: "center",
      renderHeader: () => (
        <Typography variant="subtitle2" fontWeight="bold" textAlign="center">
          Nombre
        </Typography>
      ),
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
      headerAlign: "center",
      renderHeader: () => (
        <Typography variant="subtitle2" fontWeight="bold" textAlign="center">
          Email
        </Typography>
      ),
    },
    {
      field: "telefono",
      headerName: "Teléfono",
      flex: 1,
      headerAlign: "center",
      renderHeader: () => (
        <Typography variant="subtitle2" fontWeight="bold" textAlign="center">
          Teléfono
        </Typography>
      ),
    },
    {
      field: "rol_id",
      headerName: "Rol",
      flex: 1,
      headerAlign: "center",
      renderHeader: () => (
        <Typography variant="subtitle2" fontWeight="bold" textAlign="center">
          Rol
        </Typography>
      ),
      renderCell: (params) => {
        const rolId = params.row.rol_id;
        const rol = roles.find((r) => r.id === rolId);
        return rol ? rol.nombre : "Sin rol";
      },
    },
    {
      field: "estado",
      headerName: "Estado",
      flex: 1,
      headerAlign: "center",
      renderHeader: () => (
        <Typography variant="subtitle2" fontWeight="bold" textAlign="center">
          Estado
        </Typography>
      ),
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
      field: "acciones",
      headerName: "Acciones",
      headerAlign: "center",
      sortable: false,
      width: 100,
      renderHeader: () => (
        <Typography variant="subtitle2" fontWeight="bold" textAlign="center">
          Acciones
        </Typography>
      ),
      renderCell: (params) => (
        <>
          <Tooltip title="Editar">
            <IconButton
              onClick={() => abrirModalEditar(params.row)}
              color="primary"
            >
              <Edit />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton
              onClick={() => eliminarUsuario(params.row.id)}
              color="error"
            >
              <Delete />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Lista de Usuarios
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Button
          onClick={abrirModalCrear}
          variant="contained"
          startIcon={<AddCircleIcon />}
          sx={{ mb: 2 }}
        >
          Crear Usuario
        </Button>

        <TextField
          label="Buscar"
          size="small"
          value={busqueda}
          onChange={handleSearchChange}
          sx={{ width: 300 }}
        />
      </Stack>

      <div style={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={usuarios}
          columns={columns}
          getRowId={(row) => row.id}
          rowsPerPageOptions={[7, 10, 20]}
          disableRowSelectionOnClick
          pagination
          pageSizeOptions={[7]}
          slots={{
            pagination: CustomPagination,
          }}
          localeText={{
            noRowsLabel: "Usuarios no registrados",
            MuiTablePagination: {
              labelRowsPerPage: "Filas por página",
            },
            ...datagridEsLocale,
          }}
        />
      </div>

      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <Box component="form" onSubmit={handleSubmit} sx={modalStyle}>
          <Typography variant="h6" mb={2}>
            {editando ? "Editar Usuario" : "Crear Usuario"}
          </Typography>

          <UsuarioFormFields
            form={form}
            handleChange={handleChange}
            roles={roles}
            estados={estados}
            esEdicion={editando}
            touchedFields={touchedFields}
            setTouchedFields={setTouchedFields}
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

export default UsuarioList;
