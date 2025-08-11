import React from "react";
import { Grid } from "@mui/material";
import { useMediaQuery, useTheme } from "@mui/material";
import ValidatedTextField from "../../validator/ValidatedTextField"; // asumo que tienes este componente
import ValidatedSelect from "../../validator/ValidatedSelect";

const niveles = [
  { value: "Inicial", label: "Inicial" },
  { value: "Primario", label: "Primario" },
  { value: "Secundario", label: "Secundario" },
];

const paralelos = ["A", "B", "C", "D", "E"].map((p) => ({
  value: p,
  label: p,
}));

const turnos = [
  { value: "Mañana", label: "Mañana" },
  { value: "Tarde", label: "Tarde" },
  { value: "Noche", label: "Noche" },
];

const CursoForm = ({
  formData,
  errors,
  touched,
  handleChange,
  handleBlur,
  //isMobile,
}) => {
  const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Grid container spacing={2}>
  {/* Nombre */}
  <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
    <ValidatedTextField
      label="Nombre"
      name="nombre"
      value={formData.nombre || ""}
      onChange={handleChange}
      onBlur={handleBlur}
      touched={touched.nombre}
      error={!!errors.nombre}
      fullWidth
    />
  </Grid>

  {/* Descripción */}
  <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
    <ValidatedTextField
      label="Descripción"
      name="descripcion"
      value={formData.descripcion || ""}
      onChange={handleChange}
      onBlur={handleBlur}
      touched={touched.descripcion}
      error={!!errors.descripcion}
      multiline
      rows={3}
      fullWidth
    />
  </Grid>

  {/* Nivel */}
  <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
    <ValidatedSelect
      label="Nivel"
      name="nivel"
      value={formData.nivel || ""}
      onChange={handleChange}
      onBlur={handleBlur}
      touched={touched.nivel}
      error={!!errors.nivel}
      options={niveles}
      required
      fullWidth
    />
  </Grid>

  {/* Paralelo */}
  <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
    <ValidatedSelect
      label="Paralelo"
      name="paralelo"
      value={formData.paralelo || ""}
      onChange={handleChange}
      onBlur={handleBlur}
      touched={touched.paralelo}
      error={!!errors.paralelo}
      options={paralelos}
      required
      fullWidth
    />
  </Grid>

  {/* Turno */}
  <Grid item xs={12} sm={12} style={{ flexBasis: isMobile ? "98%" : "98%" }}>
    <ValidatedSelect
      label="Turno"
      name="turno"
      value={formData.turno || ""}
      onChange={handleChange}
      onBlur={handleBlur}
      touched={touched.turno}
      error={!!errors.turno}
      options={turnos}
      required
      fullWidth
    />
  </Grid>
</Grid>

  );
};

export default CursoForm;
