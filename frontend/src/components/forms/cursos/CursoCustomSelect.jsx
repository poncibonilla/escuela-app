import React from "react";
import { Grid, useMediaQuery, useTheme } from "@mui/material";
import CustomSelect from "../../validator/CustomSelect";

const CursoCustomSelect = ({
  value,
  onChange,
  onBlur,
  error,
  touched,
  helperText,
  options,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Grid item xs={12} sm={4} style={{ flexBasis: isMobile ? "98%" : "98%" }}>
      <CustomSelect
        label="Asignaturas"
        labelId="asignaturas-label"
        name="asignaturas"
        multiple
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        error={error}
        touched={touched}
        helperText={helperText}
        options={options}
      />
    </Grid>
  );
};

export default CursoCustomSelect;
