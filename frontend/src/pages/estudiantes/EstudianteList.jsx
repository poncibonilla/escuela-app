import React, { useEffect, useState, useCallback } from "react";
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
import EstudianteFormFields from "../../components/forms/estudiantes/EstudianteFormFields";
import AsignacionFormModal from "./AsignacionFormModal";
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

const EstudianteList = () => {
  const [estudiantes, setEstudiantes] = useState([]);
  const [error, setError] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    apellido_paterno: "",
    apellido_materno: "",
    CI: "",
    fecha_nacimiento: "",
    genero: "",
    email: "",
    telefono: "",
    direccion: "",
    photo: "",
    curso_id: "",
    usuario_id: "",
    modalidad_id: "",
    estado: "",
  });

  const [usuarios, setUsuarios] = useState([]);
  const [estados, setEstados] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [cursos, setCursos] = useState([]);
  const [modalidades, setModalidades] = useState([]);
  const [touchedFields, setTouchedFields] = useState({});
  const [busqueda, setBusqueda] = useState("");
  const [openAsignacionModal, setOpenAsignacionModal] = useState(false);
  const [estudianteAsignacion, setEstudianteAsignacion] = useState(null);

  const token = localStorage.getItem("token");

  const cargarEstudiantes = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/estudiantes", {
        headers: { Authorization: `Bearer ${token}` },
        params: { q: busqueda.trim() },
      });
      setEstudiantes(res.data);
    } catch (err) {
      console.error(err);
      setError("Error al cargar estudiantes");
    }
  }, [token, busqueda]);

  const cargarUsuarios = useCallback(async () => {
    try {
      const res = await axios.get(
        "http://localhost:3001/api/usuarios/estudiantes",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setUsuarios(res.data);
    } catch (err) {
      console.error("Error al cargar usuarios estudiantes:", err);
    }
  }, [token]);

  const cargarEstados = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/estados", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEstados(res.data);
    } catch (err) {
      console.error("Error al cargar estados:", err);
    }
  }, [token]);

  const cargarCursos = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/cursos", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCursos(res.data);
    } catch (err) {
      console.error("Error al cargar cursos:", err);
    }
  }, [token]);

  const cargarModalidades = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/modalidades", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setModalidades(res.data);
    } catch (err) {
      console.error("Error al cargar modalidades:", err);
    }
  }, [token]);

  useEffect(() => {
    cargarEstudiantes();
  }, [cargarEstudiantes]);

  useEffect(() => {
    cargarCursos();
    cargarModalidades();
    cargarUsuarios();
    cargarEstados();
  }, [cargarCursos, cargarModalidades, cargarUsuarios, cargarEstados]);

  const abrirModalCrear = () => {
    setForm({
      nombre: "",
      apellido_paterno: "",
      apellido_materno: "",
      CI: "",
      fecha_nacimiento: "",
      genero: "",
      email: "",
      telefono: "",
      direccion: "",
      photo: "",
      curso_id: "",
      usuario_id: "",
      modalidad_id: "",
      estado: "",
    });
    setSelectedId(null);
    setEditando(false);
    setOpenModal(true);
  };

  const abrirModalEditar = (estudiante) => {
    setForm({
      ...estudiante,
      curso_id: estudiante.curso_id,
      usuario_id: estudiante.usuario_id,
      modalidad_id: estudiante.modalidad_id,
      fecha_nacimiento: estudiante.fecha_nacimiento?.split("T")[0],
    });
    setSelectedId(estudiante.id);
    setEditando(true);
    setOpenModal(true);
  };

  const eliminarEstudiante = async (id) => {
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
      await axios.delete(`http://localhost:3001/api/estudiantes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Swal.fire({
        icon: "success",
        title: "Eliminado",
        text: "El estudiante ha sido eliminado",
        timer: 2000,
        showConfirmButton: false,
      });

      cargarEstudiantes();
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo eliminar el estudiante",
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const numericFields = ["curso_id", "usuario_id", "modalidad_id"];
    const newValue = numericFields.includes(name) ? Number(value) : value;
    setForm({ ...form, [name]: newValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const camposObligatorios = [
      "nombre",
      "apellido_paterno",
      "CI",
      "genero",
      "fecha_nacimiento",
      "curso_id",
      "modalidad_id",
      "estado",
    ];

    if (camposObligatorios.some((campo) => !form[campo])) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Por favor completa todos los campos requeridos",
      });
      return;
    }

    const payload = {
      ...form,
      estado: form.estado?.toLowerCase(),
    };

    try {
      if (editando) {
        await axios.put(
          `http://localhost:3001/api/estudiantes/${selectedId}`,
          payload,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        Swal.fire({
          icon: "success",
          title: "Estudiante actualizado",
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        await axios.post("http://localhost:3001/api/estudiantes", payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Swal.fire({
          icon: "success",
          title: "Estudiante creado",
          timer: 2000,
          showConfirmButton: false,
        });
      }

      setOpenModal(false);
      cargarEstudiantes();
    } catch (err) {
      console.error("Error en handleSubmit:", err.response?.data || err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          err.response?.data?.error || "Error inesperado al guardar estudiante",
      });
    }
  };

  const abrirModalAsignacion = (estudiante) => {
    setEstudianteAsignacion(estudiante);
    setOpenAsignacionModal(true);
  };

  const columns = [
    { field: "nombre", headerName: "Nombres", flex: 1 },
    { field: "apellido_paterno", headerName: "Apellido paterno", flex: 1 },
    { field: "apellido_materno", headerName: "Apellido Materno", flex: 1 },
    { field: "CI", headerName: "CI", flex: 1 },
    {
      field: "curso_id",
      headerName: "Curso",
      flex: 1,
      renderCell: (params) => {
        const cursoId = params.row.curso_id;
        const curso = cursos.find((c) => c.id === cursoId);
        return curso ? curso.nombre : "Sin curso";
      },
    },
    {
      field: "modalidad_id",
      headerName: "Modalidad",
      flex: 1,
      renderCell: (params) => {
        const modalidadId = params.row.modalidad_id;
        const modalidad = modalidades.find((m) => m.id === modalidadId);
        return modalidad ? modalidad.nombre : "Sin modalidad";
      },
    },
    {
      field: "estado",
      headerName: "Estado",
      flex: 1,
      renderCell: (params) => {
        const estado = params.row.estado?.toLowerCase();
        const color = estado === "activo" ? "#4caf50" : "#f44336";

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
      sortable: false,
      width: 150,
      renderCell: (params) => (
        <>
          <Tooltip title="Asignar Asignaturas">
            <IconButton
              onClick={() => abrirModalAsignacion(params.row)}
              color="secondary"
            >
              <AddCircleIcon />
            </IconButton>
          </Tooltip>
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
              onClick={() => eliminarEstudiante(params.row.id)}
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
        Lista de Estudiantes
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Button
          onClick={abrirModalCrear}
          variant="contained"
          startIcon={<AddCircleIcon />}
        >
          Crear Estudiante
        </Button>
        <TextField
          label="Buscar"
          size="small"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          sx={{ width: 300 }}
        />
      </Stack>

      <div style={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={estudiantes}
          columns={columns}
          getRowId={(row) => row.id}
          disableRowSelectionOnClick
          pagination
          pageSizeOptions={[7, 10, 20]}
          slots={{ pagination: CustomPagination }}
          localeText={{
            noRowsLabel: "Estudiantes no registrados",
            MuiTablePagination: { labelRowsPerPage: "Filas por página" },
            ...datagridEsLocale,
          }}
        />
      </div>

      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <Box component="form" onSubmit={handleSubmit} sx={modalStyle}>
          <Typography variant="h6" mb={2}>
            {editando ? "Editar Estudiante" : "Crear Estudiante"}
          </Typography>

          <EstudianteFormFields
            form={form}
            handleChange={handleChange}
            cursos={cursos}
            modalidades={modalidades}
            usuarios={usuarios}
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

      {/* Modal para asignar asignaturas y cursos */}
      <AsignacionFormModal
        open={openAsignacionModal}
        onClose={() => setOpenAsignacionModal(false)}
        estudiante={estudianteAsignacion}
      />
    </Box>
  );
};

export default EstudianteList;
