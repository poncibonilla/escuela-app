import React from 'react';
import { Grid } from '@mui/material';
import ValidatedTextField from "../../validator/ValidatedTextField";

const TipoEvaluacionFormFields = ({ formData, handleChange, errors }) => {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6}>
       <ValidatedTextField
          label="Código"
          name="codigo"
          value={formData.codigo}
          onChange={handleChange}
          error={!!errors.codigo}
          helperText={errors.codigo}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <ValidatedTextField
          label="Nombre"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          error={!!errors.nombre}
          helperText={errors.nombre}
        />
      </Grid>
      <Grid item xs={12}>
        <ValidatedTextField
          label="Descripción"
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          error={!!errors.descripcion}
          helperText={errors.descripcion}
          multiline
          rows={3}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <ValidatedTextField
          label="Nota Examen"
          name="nota_examen"
          type="number"
          inputProps={{ min: 0, max: 100, step: 0.1 }}
          value={formData.nota_examen}
          onChange={handleChange}
          error={!!errors.nota_examen}
          helperText={errors.nota_examen}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <ValidatedTextField
          label="Fecha Examen"
          name="fecha_examen"
          type="date"
          value={formData.fecha_examen}
          onChange={handleChange}
          fullWidth
          required
          InputLabelProps={{ shrink: true }}
          error={!!errors.fecha_examen}
          helperText={errors.fecha_examen}
        />
      </Grid>
    </Grid>
  );
};

export default TipoEvaluacionFormFields;
