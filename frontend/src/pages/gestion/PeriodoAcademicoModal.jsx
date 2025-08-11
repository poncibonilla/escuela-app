import React, { useEffect, useState, useCallback } from "react";
import {
  Modal,
  Box,
  Typography,
  Stack,
  Button,
  TextField,
  Grid,
} from "@mui/material";
import { DataGrid, GridActionsCellItem } from "@mui/x-data-grid";
import EditIcon from "@mui/icons-material/Edit";
import CancelIcon from "@mui/icons-material/Cancel";
import SaveIcon from "@mui/icons-material/Save";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import axios from "axios";
import Swal from "sweetalert2";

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

const PeriodoAcademicoModal = ({ open, handleClose, gestionSeleccionada }) => {
  const [periodos, setPeriodos] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [formData, setFormData] = useState({
    id: null,
    nombre: "",
    fecha_inicio: "",
    fecha_fin: "",
    gestion_id: gestionSeleccionada?.id || null,
  });

  const getToken = () => localStorage.getItem("token");

  // Se envuelve fetchPeriodos en useCallback para que no cambie en cada render
  const fetchPeriodos = useCallback(async () => {
    if (!gestionSeleccionada?.id) return;
    try {
      const token = getToken();
      const res = await axios.get(
        `http://localhost:3001/api/periodo-academico?gestion_id=${gestionSeleccionada.id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setPeriodos(res.data);
    } catch (error) {
      console.error("Error al cargar periodos", error);
    }
  }, [gestionSeleccionada]);

  useEffect(() => {
    if (open && gestionSeleccionada) {
      fetchPeriodos();
      setFormOpen(false);
      setFormData({
        id: null,
        nombre: "",
        fecha_inicio: "",
        fecha_fin: "",
        gestion_id: gestionSeleccionada.id,
      });
    }
  }, [open, gestionSeleccionada, fetchPeriodos]);

  const handleCrear = () => {
    setFormData({
      id: null,
      nombre: "",
      fecha_inicio: "",
      fecha_fin: "",
      gestion_id: gestionSeleccionada.id,
    });
    setFormOpen(true);
  };

  const handleEditar = (periodo) => {
    setFormData({
      id: periodo.id,
      nombre: periodo.nombre,
      fecha_inicio: periodo.fecha_inicio.split("T")[0],
      fecha_fin: periodo.fecha_fin.split("T")[0],
      gestion_id: periodo.gestion_id,
    });
    setFormOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.fecha_inicio || !formData.fecha_fin) {
      Swal.fire("Error", "Completa todos los campos", "warning");
      return;
    }

    const token = getToken();
    try {
      if (formData.id) {
        await axios.put(
          `http://localhost:3001/api/periodo-academico/${formData.id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Swal.fire("Actualizado", "Periodo actualizado", "success");
      } else {
        await axios.post(
          `http://localhost:3001/api/periodo-academico`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        Swal.fire("Creado", "Periodo creado", "success");
      }
      fetchPeriodos();
      setFormOpen(false);
    } catch (error) {
      Swal.fire("Error", "Hubo un problema al guardar", "error");
    }
  };

  // Filtrado en vivo
  const periodosFiltrados = periodos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "nombre", headerName: "Nombre", flex: 1 },
    { field: "fecha_inicio", headerName: "Fecha Inicio", width: 150 },
    { field: "fecha_fin", headerName: "Fecha Fin", width: 150 },
    {
      field: "actions",
      headerName: "Acciones",
      type: "actions",
      width: 100,
      getActions: (params) => [
        <GridActionsCellItem
          icon={<EditIcon />}
          label="Editar"
          onClick={() => handleEditar(params.row)}
          key="edit"
        />,
      ],
    },
  ];

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={styleModal}>
        <IconButton
          aria-label="cerrar"
          onClick={handleClose}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
        <Typography variant="h6" mb={2}>
          Periodos Académicos de la Gestión {gestionSeleccionada?.nombre}
        </Typography>

        {!formOpen && (
          <>
            <Stack direction="row" justifyContent="space-between" mb={2}>
              <Button variant="contained" startIcon={<AddCircleIcon />} onClick={handleCrear} sx={{ mb: 2 }}>
                Crear Periodo
              </Button>
              <TextField
                label="Buscar periodo"
                size="small"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                sx={{ width: 200 }}
              />
            </Stack>
            <div style={{ height: 400, width: "100%" }}>
              <DataGrid
                rows={periodosFiltrados}
                columns={columns}
                getRowId={(row) => row.id}
                pageSize={5}
                rowsPerPageOptions={[5, 10]}
                disableSelectionOnClick
                localeText={{ noRowsLabel: "No hay periodos" }}
              />
            </div>
          </>
        )}

        {formOpen && (
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Fecha Inicio"
                  name="fecha_inicio"
                  type="date"
                  value={formData.fecha_inicio}
                  onChange={handleChange}
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Fecha Fin"
                  name="fecha_fin"
                  type="date"
                  value={formData.fecha_fin}
                  onChange={handleChange}
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>

            <Stack direction="row" justifyContent="flex-end" spacing={2} mt={3}>
              <Button
                variant="outlined"
                startIcon={<CancelIcon />}
                onClick={() => setFormOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                variant="contained"
                type="submit"
                startIcon={<SaveIcon />}
              >
                {formData.id ? "Actualizar" : "Guardar"}
              </Button>
            </Stack>
          </Box>
        )}
      </Box>
    </Modal>
  );
};

export default PeriodoAcademicoModal;
