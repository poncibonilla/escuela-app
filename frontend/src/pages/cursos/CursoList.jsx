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
  Grid,
} from "@mui/material";
import { DataGrid, GridActionsCellItem } from "@mui/x-data-grid";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

import CursoFormFields from "../../components/forms/cursos/CursoFormFields";
import CursoCustomSelect from "../../components/forms/cursos/CursoCustomSelect";
import CustomPagination from "../../components/common/CustomPagination";
import datagridEsLocale from "../../locales/datagridEsLocale";

const styleModal = {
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

const CursoList = () => {
  const [cursos, setCursos] = useState([]);
  const [asignaturas, setAsignaturas] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    nombre: "",
    descripcion: "",
    asignaturas: [],
    nivel: "",
    paralelo: "",
    turno: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [busqueda, setBusqueda] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      Swal.fire(
        "Sesión expirada",
        "Por favor, inicia sesión nuevamente.",
        "warning"
      );
      navigate("/login");
    }
  }, [navigate, token]);

  const fetchCursos = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/cursos", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCursos(res.data);
    } catch (error) {
      if (error.response?.status === 401) {
        Swal.fire(
          "Token inválido",
          "Tu sesión ha expirado. Inicia sesión.",
          "error"
        );
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        Swal.fire("Error", "Error al obtener cursos", "error");
      }
    }
  }, [token, navigate]);

  const fetchAsignaturas = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/asignaturas", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAsignaturas(res.data);
    } catch (error) {
      Swal.fire("Error", "Error al obtener asignaturas", "error");
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchCursos();
      fetchAsignaturas();
    }
  }, [fetchCursos, fetchAsignaturas, token]);

  const handleOpenCrear = () => {
    setModoEdicion(false);
    setFormData({
      id: null,
      nombre: "",
      descripcion: "",
      asignaturas: [],
      nivel: "",
      paralelo: "",
      turno: "",
    });
    setErrors({});
    setTouched({});
    setOpenModal(true);
  };

  const handleOpenEditar = (curso) => {
    setModoEdicion(true);
    setFormData({
      id: curso.id,
      nombre: curso.nombre || "",
      descripcion: curso.descripcion || "",
      asignaturas: curso.asignaturas ? curso.asignaturas.map((a) => a.id) : [],
      nivel: curso.nivel || "",
      paralelo: curso.paralelo || "",
      turno: curso.turno || "",
    });
    setErrors({});
    setTouched({});
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setFormData({
      id: null,
      nombre: "",
      descripcion: "",
      asignaturas: [],
      nivel: "",
      paralelo: "",
      turno: "",
    });
    setErrors({});
    setTouched({});
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = true;
    if (!formData.descripcion.trim()) newErrors.descripcion = true;
    if (!formData.asignaturas || formData.asignaturas.length === 0)
      newErrors.asignaturas = "Seleccione al menos una asignatura";
    if (!formData.nivel) newErrors.nivel = true;
    if (!formData.paralelo) newErrors.paralelo = true;
    if (!formData.turno) newErrors.turno = true;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({
      nombre: true,
      descripcion: true,
      asignaturas: true,
      nivel: true,
      paralelo: true,
      turno: true,
    });

    if (!validateForm()) {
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
          `http://localhost:3001/api/cursos/${formData.id}`,
          {
            nombre: formData.nombre,
            descripcion: formData.descripcion,
            nivel: formData.nivel,
            paralelo: formData.paralelo,
            turno: formData.turno,
            asignaturas: formData.asignaturas,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        Swal.fire("Actualizado", "Curso actualizado correctamente", "success");
      } else {
        const res = await axios.post(
          "http://localhost:3001/api/cursos",
          {
            nombre: formData.nombre,
            descripcion: formData.descripcion,
            nivel: formData.nivel,
            paralelo: formData.paralelo,
            turno: formData.turno,
            asignaturas: formData.asignaturas,
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        console.log("Curso creado con ID:", res.data.id);

        Swal.fire("Creado", "Curso creado correctamente", "success");
      }

      fetchCursos();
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
        Swal.fire("Error", "Error al guardar curso", "error");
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
        await axios.delete(`http://localhost:3001/api/cursos/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Swal.fire("Eliminado", "Curso eliminado correctamente", "success");
        fetchCursos();
      } catch {
        Swal.fire("Error", "Error al eliminar curso", "error");
      }
    }
  };

  const cursosFiltrados = cursos.filter((c) => {
    const b = busqueda.toLowerCase();
    return (
      c.nombre.toLowerCase().includes(b) ||
      (c.descripcion && c.descripcion.toLowerCase().includes(b))
    );
  });

  const columns = [
    { field: "nombre", headerName: "Nombre", flex: 1 },
    { field: "descripcion", headerName: "Descripción", flex: 2 },
    { field: "nivel", headerName: "Nivel", flex: 1 },
    { field: "paralelo", headerName: "Paralelo", width: 100 },
    { field: "turno", headerName: "Turno", width: 120 },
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
            onClick={() => {
              handleOpenEditar(params.row);
            }}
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
        Listado de Cursos
      </Typography>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Button
          variant="contained"
          startIcon={<AddCircleIcon />}
          onClick={handleOpenCrear}
        >
          Crear Curso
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
          rows={cursosFiltrados}
          columns={columns}
          getRowId={(row) => row.id}
          pageSize={7}
          rowsPerPageOptions={[7, 10]}
          disableSelectionOnClick
          slots={{ pagination: CustomPagination }}
          localeText={{
            noRowsLabel: "Cursos no registrados",
            ...datagridEsLocale,
          }}
        />
      </div>

      <Modal open={openModal} onClose={handleCloseModal}>
        <Box component="form" onSubmit={handleSubmit} sx={styleModal}>
          <Typography variant="h6" mb={2}>
            {modoEdicion ? "Editar Curso" : "Crear Curso"}
          </Typography>

          <Grid container spacing={2}>
            <CursoFormFields
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              touched={touched}
              setTouched={setTouched}
              handleChange={handleChange}
              handleBlur={handleBlur}
            />

            <CursoCustomSelect
              value={formData.asignaturas}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  asignaturas: e.target.value,
                }))
              }
              onBlur={() =>
                setTouched((prev) => ({ ...prev, asignaturas: true }))
              }
              error={!!errors.asignaturas}
              touched={touched.asignaturas}
              helperText={
                errors.asignaturas &&
                "Por favor selecciona al menos una asignatura"
              }
              options={asignaturas}
            />
          </Grid>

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

export default CursoList;
