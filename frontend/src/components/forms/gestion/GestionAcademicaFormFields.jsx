import React from "react";
import ValidatedTextField from "../../validator/ValidatedTextField";
import { Grid } from "@mui/material";

export default function GestionAcademicaFormFields({ formData, onChange }) {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={12}>
        <ValidatedTextField
          label="Año (nombre)"
          name="nombre"
          value={formData.nombre}
          onChange={(e) => onChange("nombre", e.target.value)}
          required
          maxLength={4} // solo 4 caracteres para el año
          helperText="Ejemplo: 2025"
          type="number"
          inputProps={{ min: 2000, max: 2100 }}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <ValidatedTextField
          label="Fecha inicio"
          name="fecha_inicio"
          type="date"
          value={formData.fecha_inicio}
          onChange={(e) => onChange("fecha_inicio", e.target.value)}
          required
          InputLabelProps={{ shrink: true }}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <ValidatedTextField
          label="Fecha fin"
          name="fecha_fin"
          type="date"
          value={formData.fecha_fin}
          onChange={(e) => onChange("fecha_fin", e.target.value)}
          required
          InputLabelProps={{ shrink: true }}
        />
      </Grid>
    </Grid>
  );
}
