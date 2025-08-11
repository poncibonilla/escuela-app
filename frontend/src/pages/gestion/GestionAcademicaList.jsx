import React, { useState, useEffect, useCallback } from "react";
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
import SchoolIcon from "@mui/icons-material/School"; // Icono para el botón de Periodo Academico
import GestionAcademicaFormFields from "../../components/forms/gestion/GestionAcademicaFormFields"; // Ajusta ruta si hace falta
import PeriodoAcademicoModal from "./PeriodoAcademicoModal"; // Ajusta la ruta según tu estructura

const styleModal = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "75%",
  maxWidth: 500,
  maxHeight: "90vh",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
  overflowY: "auto",
};

export default function GestionAcademicaList() {
  const [gestiones, setGestiones] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    nombre: "",
    fecha_inicio: "",
    fecha_fin: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [busqueda, setBusqueda] = useState("");

  // Nuevo estado para el modal de Periodo Academico
  const [openPeriodoModal, setOpenPeriodoModal] = useState(false);
  const [gestionSeleccionada, setGestionSeleccionada] = useState(null);

  const token = localStorage.getItem("token");

  const fetchGestiones = useCallback(async () => {
    try {
      const res = await axios.get(
        "http://localhost:3001/api/gestion-academica",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setGestiones(res.data);
    } catch (error) {
      Swal.fire("Error", "Error al cargar la gestión académica", "error");
    }
  }, [token]);

  useEffect(() => {
    if (token) fetchGestiones();
  }, [fetchGestiones, token]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleOpenCrear = () => {
    setModoEdicion(false);
    setFormData({ id: null, nombre: "", fecha_inicio: "", fecha_fin: "" });
    setErrors({});
    setTouched({});
    setOpenModal(true);
  };

  const handleOpenEditar = (gestion) => {
    setModoEdicion(true);
    setFormData({
      id: gestion.id,
      nombre: gestion.nombre,
      fecha_inicio: gestion.fecha_inicio.slice(0, 10),
      fecha_fin: gestion.fecha_fin.slice(0, 10),
    });
    setErrors({});
    setTouched({});
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setFormData({ id: null, nombre: "", fecha_inicio: "", fecha_fin: "" });
    setErrors({});
    setTouched({});
  };

  // Cerrar modal de Periodo Academico
  const handleClosePeriodoModal = () => {
    setOpenPeriodoModal(false);
    setGestionSeleccionada(null);
  };

  // Abrir modal Periodo Academico y pasar gestion
  const handleOpenPeriodoAcademico = (gestion) => {
    setGestionSeleccionada(gestion);
    setOpenPeriodoModal(true);
  };

  // Validación simple
  const validateForm = () => {
    const newErrors = {};
    if (!formData.nombre || !/^\d{4}$/.test(formData.nombre))
      newErrors.nombre = "Debe ser un año válido de 4 dígitos";
    if (!formData.fecha_inicio)
      newErrors.fecha_inicio = "Fecha inicio requerida";
    if (!formData.fecha_fin) newErrors.fecha_fin = "Fecha fin requerida";
    if (
      formData.fecha_inicio &&
      formData.fecha_fin &&
      formData.fecha_fin <= formData.fecha_inicio
    )
      newErrors.fecha_fin = "Fecha fin debe ser posterior a fecha inicio";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ nombre: true, fecha_inicio: true, fecha_fin: true });

    if (!validateForm()) {
      Swal.fire({
        icon: "warning",
        title: "Campos inválidos",
        text: "Por favor corrige los errores en el formulario.",
      });
      return;
    }

    try {
      if (modoEdicion) {
        await axios.put(
          `http://localhost:3001/api/gestion-academica/${formData.id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Swal.fire("Actualizado", "Gestión académica actualizada", "success");
      } else {
        await axios.post(
          "http://localhost:3001/api/gestion-academica",
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Swal.fire("Creado", "Gestión académica creada", "success");
      }
      fetchGestiones();
      handleCloseModal();
    } catch (error) {
      Swal.fire("Error", "No se pudo guardar la gestión académica", "error");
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
        await axios.delete(
          `http://localhost:3001/api/gestion-academica/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        Swal.fire("Eliminado", "Gestión académica eliminada", "success");
        fetchGestiones();
      } catch {
        Swal.fire("Error", "No se pudo eliminar la gestión académica", "error");
      }
    }
  };

  const gestionesFiltradas = gestiones.filter((g) =>
    g.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const rows = gestionesFiltradas.map((item) => ({
    id: item.id,
    nombre: item.nombre,
    fecha_inicio: item.fecha_inicio || "",
    fecha_fin: item.fecha_fin || "",
  }));

  const columns = [
    {
      field: "nombre",
      headerName: "Año",
      flex: 1,
      minWidth: 100,
    },
    {
      field: "fecha_inicio",
      headerName: "Fecha Inicio",
      flex: 1,
      minWidth: 130,
      renderCell: (params) => {
        const rawDate = params.row.fecha_inicio;
        if (!rawDate) return "";
        const date = new Date(rawDate);
        return isNaN(date) ? "" : date.toLocaleDateString();
      },
    },
    {
      field: "fecha_fin",
      headerName: "Fecha Fin",
      flex: 1,
      minWidth: 130,
      renderCell: (params) => {
        const rawDate = params.row.fecha_fin;
        if (!rawDate) return "";
        const date = new Date(rawDate);
        return isNaN(date) ? "" : date.toLocaleDateString();
      },
    },
    {
      field: "actions",
      headerName: "Acciones",
      type: "actions",
      width: 140, // un poco más ancho para el nuevo botón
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
        <Tooltip title="Periodos Académicos" key="periodo-tooltip">
          <GridActionsCellItem
            icon={<SchoolIcon color="info" />}
            label="Periodos Académicos"
            onClick={() => handleOpenPeriodoAcademico(params.row)}
          />
        </Tooltip>,
      ],
    },
  ];

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Gestión Académica
      </Typography>

      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Button
          variant="contained"
          startIcon={<AddCircleIcon />}
          onClick={handleOpenCrear}
        >
          Crear Gestión
        </Button>

        <TextField
          label="Buscar año"
          size="small"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          sx={{ width: 200 }}
        />
      </Stack>

      <div style={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          getRowId={(row) => row.id}
          pageSize={7}
          rowsPerPageOptions={[7, 10]}
          disableSelectionOnClick
          localeText={{ noRowsLabel: "No hay registros" }}
        />
      </div>

      {/* Modal Gestión Académica */}
      <Modal open={openModal} onClose={handleCloseModal}>
        <Box component="form" onSubmit={handleSubmit} sx={styleModal}>
          <Typography variant="h6" mb={2}>
            {modoEdicion
              ? "Editar Gestión Académica"
              : "Crear Gestión Académica"}
          </Typography>

          <GestionAcademicaFormFields formData={formData} onChange={handleChange} />

          <Stack direction="row" justifyContent="flex-end" mt={3} spacing={2}>
            <Button
              onClick={handleCloseModal}
              startIcon={<CancelIcon />}
              variant="outlined"
              color="primary"
            >
              Cancelar
            </Button>
            <Button variant="contained" startIcon={<SaveIcon />} type="submit">
              {modoEdicion ? "Actualizar" : "Guardar"}
            </Button>
          </Stack>
        </Box>
      </Modal>

      {/* Modal Periodo Académico */}
      {gestionSeleccionada && (
        <PeriodoAcademicoModal
          open={openPeriodoModal}
          handleClose={handleClosePeriodoModal}
          gestiones={gestiones}
          fetchPeriodos={() => {
            // Puedes aquí refrescar gestiones o periodos según tu lógica
            // Por ejemplo: fetchPeriodosData() si está definido
          }}
          periodo={null}
          gestionSeleccionada={gestionSeleccionada} // puedes pasarlo para usarlo en el modal
        />
      )}
    </Box>
  );
}
