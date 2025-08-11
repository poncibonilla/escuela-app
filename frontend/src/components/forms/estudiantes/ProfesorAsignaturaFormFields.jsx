import React, { useEffect, useState } from "react";
import axios from "axios";
import { Grid, TextField, MenuItem, IconButton, Tooltip } from "@mui/material";
import { AddCircle, Delete } from "@mui/icons-material";
import "./ProfesorAsignaturaFormFields.css";

export default function ProfesorAsignaturaFormFields({
  value = [],
  onChange,
  asignaturas = [],
  cursos = [],
  profesores = [],
}) {
  const [listaProfesores, setListaProfesores] = useState(profesores);

  useEffect(() => {
    // Si no se reciben profesores como prop, traerlos desde la API
    if (profesores.length === 0) {
      const token = localStorage.getItem("token");
      if (!token) {
        console.warn("No hay token para cargar profesores");
        return;
      }
      axios
        .get("http://localhost:3001/api/usuarios/profesores", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setListaProfesores(res.data))
        .catch((err) => console.error("Error cargando profesores", err));
    } else {
      // Si ya hay profesores como prop, sincronizamos el estado local
      setListaProfesores(profesores);
    }
  }, [profesores]);

  const handleChange = (index, field, newValue) => {
    const updated = [...value];
    updated[index] = { ...updated[index], [field]: newValue };
    onChange(updated);
  };

  const handleAdd = () => {
    onChange([...value, { profesor_id: "", asignatura_id: "", curso_id: "" }]);
  };

  const handleRemove = (index) => {
    const updated = [...value];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <>
      {value.map((row, index) => (
        <Grid
          container
          spacing={2}
          alignItems="center"
          key={index}
          className="asignacion-row"
          sx={{ mb: 1 }}
        >
          <Grid item xs={4} className="profesor-col">
            <TextField
              className="profesor-field"
              select
              label="Profesor"
              value={row.profesor_id}
              onChange={(e) =>
                handleChange(index, "profesor_id", e.target.value)
              }
              fullWidth
            >
              {listaProfesores.map((prof) => (
                <MenuItem key={prof.id} value={prof.id}>
                  {prof.nombre}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={4} className="asignatura-col">
            <TextField
              className="asignatura-field"
              select
              label="Asignatura"
              value={row.asignatura_id}
              onChange={(e) =>
                handleChange(index, "asignatura_id", e.target.value)
              }
              fullWidth
            >
              {asignaturas.map((asig) => (
                <MenuItem key={asig.id} value={asig.id}>
                  {asig.nombre}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={3} className="curso-col">
            <TextField
              className="curso-field"
              select
              label="Curso"
              value={row.curso_id}
              onChange={(e) => handleChange(index, "curso_id", e.target.value)}
              fullWidth
            >
              {cursos.map((curso) => (
                <MenuItem key={curso.id} value={curso.id}>
                  {curso.nombre}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={1} className="btn-eliminar">
            <Tooltip title="Eliminar asignación">
              <IconButton
                className="btn-eliminar"
                color="error"
                onClick={() => handleRemove(index)}
                size="large"
                aria-label="Eliminar asignación"
              >
                <Delete />
              </IconButton>
            </Tooltip>
          </Grid>
        </Grid>
      ))}
      <Tooltip title="Agregar asignación">
        <IconButton color="primary" onClick={handleAdd} sx={{ mt: 1 }}>
          <AddCircle />
        </IconButton>
      </Tooltip>
    </>
  );
}
