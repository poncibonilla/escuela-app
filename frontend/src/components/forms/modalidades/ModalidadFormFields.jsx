import React from 'react';
import { Grid } from '@mui/material';
import ValidatedTextField from "../../validator/ValidatedTextField";

const ModalidadFormFields = ({ formData, setFormData, errors }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <ValidatedTextField
          label="Nombre"
          name="nombre"
          value={formData.nombre || ''}
          onChange={handleChange}
          error={errors.nombre}
        />
      </Grid>
      <Grid item xs={12}>
        <ValidatedTextField
          label="Descripción"
          name="descripcion"
          value={formData.descripcion || ''}
          onChange={handleChange}
          error={errors.descripcion}
          multiline
          rows={3}
        />
      </Grid>
    </Grid>
  );
};

export default ModalidadFormFields;
