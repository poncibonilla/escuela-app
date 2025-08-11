import React from "react";
import { Grid } from "@mui/material";
import ValidatedTextField from "../../validator/ValidatedTextField";
import ValidatedSelect from "../../validator/ValidatedSelect_"; // <-- FALTABA IMPORTAR
import { useMediaQuery, useTheme } from "@mui/material";

const ProfesorFormFields = ({
  formData,
  setFormData,
  errors,
  usuarios,
  touchedFields,
  handleBlur
}) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={12} style={{ flexBasis: isMobile ? "98%" : "98%" }}>
        <ValidatedTextField
          label="CI"
          name="CI"
          value={formData.CI || ""}
          onChange={handleChange}
          error={errors.CI}
        />
      </Grid>

      <Grid item xs={12} style={{ flexBasis: isMobile ? "98%" : "98%" }}>
  <ValidatedSelect
  label="Usuario (Profesor)"
  name="usuario_id"
  value={formData.usuario_id || ""}
  onChange={handleChange}
  onBlur={() => handleBlur("usuario_id")}
  touched={touchedFields.usuario_id}
  options={(Array.isArray(usuarios) ? usuarios : []).map((usuario) => ({
    value: usuario.id,
    label: usuario.nombre,
  }))}
/>
</Grid>

    </Grid>
  );
};

export default ProfesorFormFields;
