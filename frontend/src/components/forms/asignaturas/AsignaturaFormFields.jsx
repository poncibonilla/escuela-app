import React from "react";
import { Grid } from "@mui/material";
import { useMediaQuery, useTheme } from "@mui/material";
import ValidatedTextField from "../../validator/ValidatedTextField";

const AsignaturaFormFields = ({
  formData,
  setFormData,
  touched,
  setTouched,
}) => {

  const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "98%" : "98%" }}>
        <ValidatedTextField
          label="Nombre"
          name="nombre"
          value={formData.nombre || ""}
          onChange={handleChange}
          onBlur={handleBlur}
          touched={touched.nombre}
        />
      </Grid>
      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "98%" : "98%" }}>
        <ValidatedTextField
          label="Descripción"
          name="descripcion"
          value={formData.descripcion || ""}
          onChange={handleChange}
          onBlur={handleBlur}
          touched={touched.descripcion}
        />
      </Grid>
    </Grid>
  );
};

export default AsignaturaFormFields;
