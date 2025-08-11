import React, { useEffect, useState, useCallback } from "react";
import {
  Button,
  Modal,
  Box,
  Typography,
  Stack,
  CircularProgress,
  TextField,
  IconButton,
  Tooltip,
  Grid,
} from "@mui/material";
import { DataGrid, GridActionsCellItem } from "@mui/x-data-grid";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CancelIcon from "@mui/icons-material/Cancel";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import Swal from "sweetalert2";
import TipoEvaluacionFormFields from "../../components/forms/tipoevaluacion/TipoEvaluacionFormFields";

const styleModal = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "60%",
  maxHeight: "90vh",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
  overflowY: "auto",
};

const TipoEvaluacionList = () => {
  const [tipos, setTipos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    codigo: "",
    nombre: "",
    descripcion: "",
    nota_examen: "",
    fecha_examen: "",
  });
  const [errors, setErrors] = useState({});
  const [busqueda, setBusqueda] = useState("");

  const token = localStorage.getItem("token");

  const fetchTipos = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:3001/api/tipo-evaluacion", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTipos(res.data);
    } catch (error) {
      if (
        error.response &&
        (error.response.status === 401 || error.response.status === 403)
      ) {
        Swal.fire(
          "Sesión expirada",
          "Por favor inicia sesión nuevamente",
          "warning"
        ).then(() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        });
      } else {
        Swal.fire("Error", "Error al cargar los tipos de evaluación", "error");
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchTipos();
  }, [fetchTipos]);

  const handleCrear = () => {
    setFormData({
      id: null,
      codigo: "",
      nombre: "",
      descripcion: "",
      nota_examen: "",
      fecha_examen: "",
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleEditar = (tipo) => {
    setFormData({
      id: tipo.id,
      codigo: tipo.codigo,
      nombre: tipo.nombre,
      descripcion: tipo.descripcion,
      nota_examen: tipo.nota_examen,
      fecha_examen: tipo.fecha_examen?.split("T")[0] || "",
    });
    setErrors({});
    setModalOpen(true);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.codigo) newErrors.codigo = "Código es obligatorio";
    if (!formData.nombre) newErrors.nombre = "Nombre es obligatorio";
    if (formData.nota_examen === "" || formData.nota_examen === null)
      newErrors.nota_examen = "Nota examen es obligatoria";
    if (!formData.fecha_examen)
      newErrors.fecha_examen = "Fecha examen es obligatoria";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    console.log("handleChange evento:", e);
    if (!e || !e.target) {
      console.error("handleChange recibió un evento inválido:", e);
      return;
    }
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (formData.id) {
        await axios.put(
          `http://localhost:3001/api/tipo-evaluacion/${formData.id}`,
          formData,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        Swal.fire("Actualizado", "Tipo de evaluación actualizado", "success");
      } else {
        await axios.post(
          "http://localhost:3001/api/tipo-evaluacion",
          formData,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        Swal.fire("Creado", "Tipo de evaluación creado", "success");
      }
      setModalOpen(false);
      fetchTipos();
    } catch (error) {
      if (
        error.response &&
        (error.response.status === 401 || error.response.status === 403)
      ) {
        Swal.fire(
          "Sesión expirada",
          "Por favor inicia sesión nuevamente",
          "warning"
        ).then(() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        });
      } else {
        Swal.fire("Error", "Error al guardar los datos", "error");
      }
    }
  };

  const handleEliminar = (id) => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "No podrás revertir esta acción",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(
            `http://localhost:3001/api/tipo-evaluacion/${id}`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          Swal.fire("Eliminado", "Registro eliminado correctamente", "success");
          fetchTipos();
        } catch (error) {
          if (
            error.response &&
            (error.response.status === 401 || error.response.status === 403)
          ) {
            Swal.fire(
              "Sesión expirada",
              "Por favor inicia sesión nuevamente",
              "warning"
            ).then(() => {
              localStorage.removeItem("token");
              window.location.href = "/login";
            });
          } else {
            Swal.fire("Error", "Error al eliminar el registro", "error");
          }
        }
      }
    });
  };

  const tiposFiltrados = tipos.filter((tipo) => {
    const busq = busqueda.toLowerCase();
    return (
      tipo.codigo.toLowerCase().includes(busq) ||
      tipo.nombre.toLowerCase().includes(busq) ||
      (tipo.descripcion && tipo.descripcion.toLowerCase().includes(busq))
    );
  });

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "codigo", headerName: "Código", flex: 1 },
    { field: "nombre", headerName: "Nombre", flex: 1 },
    { field: "descripcion", headerName: "Descripción", flex: 2 },
    { field: "nota_examen", headerName: "Nota Examen", width: 130 },
    { field: "fecha_examen", headerName: "Fecha Examen", width: 150 },
    {
      field: "actions",
      headerName: "Acciones",
      type: "actions",
      width: 120,
      getActions: (params) => [
        <Tooltip title="Editar" key="edit-tooltip">
          <GridActionsCellItem
            icon={<EditIcon color="primary" />}
            label="Editar"
            onClick={() => handleEditar(params.row)}
          />
        </Tooltip>,
        <Tooltip title="Eliminar" key="delete-tooltip">
          <GridActionsCellItem
            icon={<DeleteIcon color="error" />}
            label="Eliminar"
            onClick={() => handleEliminar(params.id)}
          />
        </Tooltip>,
      ],
    },
  ];

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4"  gutterBottom align="center">Tipos de Evaluación</Typography>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Button
          variant="contained"
          startIcon={<AddCircleIcon />}
          onClick={handleCrear}
        >
          Crear Tipo Evaluacion
        </Button>

        <TextField
          label="Buscar..."
          //variant="outlined"
          size="small"
          fullWidth
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          sx={{ width: 300 }}
        />
      </Stack>
      {loading ? (
        <CircularProgress />
      ) : (
        <div style={{ height: 400, width: "100%" }}>
          <DataGrid
            rows={tiposFiltrados}
            columns={columns}
            getRowId={(row) => row.id}
            pageSize={5}
            rowsPerPageOptions={[5, 10]}
            disableSelectionOnClick
            localeText={{ noRowsLabel: "No hay tipos de evaluación" }}
          />
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <Box sx={styleModal} component="form" onSubmit={handleSubmit}>
          <IconButton
            aria-label="cerrar"
            onClick={() => setModalOpen(false)}
            sx={{ position: "absolute", top: 8, right: 8 }}
          >
            <CloseIcon />
          </IconButton>

          <Typography variant="h6" mb={2}>
            {formData.id
              ? "Editar Tipo de Evaluación"
              : "Nuevo Tipo de Evaluación"}
          </Typography>
          <Grid container spacing={2}>
            <TipoEvaluacionFormFields
              formData={formData}
              handleChange={handleChange}
              errors={errors}
            />
          </Grid>
          <Stack direction="row" justifyContent="flex-end" spacing={2} mt={3}>
            <Button
              variant="outlined"
              startIcon={<CancelIcon />}
              onClick={() => setModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button variant="contained" type="submit" startIcon={<SaveIcon />}>
              {formData.id ? "Actualizar" : "Guardar"}
            </Button>
          </Stack>
        </Box>
      </Modal>
    </Box>
  );
};

export default TipoEvaluacionList;
