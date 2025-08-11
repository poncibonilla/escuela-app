import React, { useEffect, useState } from "react";
import { Modal, Box, Typography, Stack, Button } from "@mui/material";
import ProfesorAsignaturaFormFields from "../../components/forms/estudiantes/ProfesorAsignaturaFormFields";
import Swal from "sweetalert2";
import axios from "axios";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: 2,
  p: 4,
};

export default function ProfesorAsignaturaModal({ open, onClose, onSave }) {
  const [profesores, setProfesores] = useState([]);
  const [asignaturas, setAsignaturas] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [formData, setFormData] = useState({ asignaturas_cursos: [] });
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  // Limpia el formulario cada vez que se abre el modal
  useEffect(() => {
    if (open) {
      setFormData({ asignaturas_cursos: [] });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const fetchData = async (url, setState, entidad) => {
      try {
        if (!token) throw new Error("No token disponible");
        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setState(res.data);
      } catch (error) {
        handleAuthError(error, entidad);
      }
    };

    fetchData("http://localhost:3001/api/usuarios/profesores", setProfesores, "profesores");
    fetchData("http://localhost:3001/api/asignaturas", setAsignaturas, "asignaturas");
    fetchData("http://localhost:3001/api/cursos", setCursos, "cursos");
  }, [open, token]);

  const handleAuthError = (error, entidad) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      localStorage.removeItem("token");
      Swal.fire({
        icon: "error",
        title: "Sesión expirada",
        text: `Tu sesión expiró o no tienes permisos para cargar ${entidad}. Por favor, inicia sesión nuevamente.`,
      }).then(() => {
        window.location.href = "/login";
      });
    } else {
      console.error(`Error cargando ${entidad}:`, error);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (!token) {
        await Swal.fire({
          icon: "warning",
          title: "Sin sesión",
          text: "No hay token válido, por favor inicia sesión.",
        });
        return window.location.href = "/login";
      }

      if (!formData.asignaturas_cursos.length) {
        await Swal.fire({
          icon: "warning",
          title: "Campos vacíos",
          text: "Debe asignar al menos una asignatura con curso y profesor.",
        });
        setLoading(false);
        return;
      }

      const usuario_id = formData.asignaturas_cursos[0]?.profesor_id;
      if (!usuario_id) {
        await Swal.fire({
          icon: "error",
          title: "Error",
          text: "Debe seleccionar un profesor válido para la asignación.",
        });
        setLoading(false);
        return;
      }

      const response = await axios.post(
        "http://localhost:3001/api/profesor-asignaturas/profesor_asignatura",
        {
          usuario_id,
          asignaturas_cursos: formData.asignaturas_cursos,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      await Swal.fire({
        icon: "success",
        title: "Asignación exitosa",
        text: response.data.message || "Las asignaciones se guardaron correctamente.",
      });

      // Limpiar formulario después de guardar
      setFormData({ asignaturas_cursos: [] });

      onClose();
    } catch (error) {
      console.error("Error guardando asignaciones:", error);

      if (error.response && (error.response.status === 401 || error.response.status === 403)) {
        localStorage.removeItem("token");
        await Swal.fire({
          icon: "error",
          title: "Sesión expirada",
          text: "Tu sesión expiró o no tienes permisos para guardar asignaciones. Por favor, inicia sesión nuevamente.",
        });
        window.location.href = "/login";
      } else {
        await Swal.fire({
          icon: "error",
          title: "Error",
          text: "Ocurrió un error al guardar las asignaciones.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Typography variant="h6" mb={2}>
          Asignar Asignaturas y Cursos
        </Typography>

        <ProfesorAsignaturaFormFields
          value={formData.asignaturas_cursos}
          onChange={(newAsignaturas) =>
            setFormData({ ...formData, asignaturas_cursos: newAsignaturas })
          }
          asignaturas={asignaturas}
          cursos={cursos}
          profesores={profesores}
        />

        <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 3 }}>
          <Button variant="outlined" onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button variant="contained" onClick={handleSubmit} disabled={loading}>
            {loading ? "Guardando..." : "Guardar Asignaciones"}
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
}
