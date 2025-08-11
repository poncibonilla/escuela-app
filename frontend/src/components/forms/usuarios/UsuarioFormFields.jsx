// UsuarioFormFields.js adaptado con ValidatedTextField y ValidatedSelect
import React from "react";
import { Grid } from "@mui/material";
import ValidatedTextField from "../../validator/ValidatedTextField";
import ValidatedSelect from "../../validator/ValidatedSelect";
import { useMediaQuery, useTheme } from "@mui/material";

const UsuarioFormFields = ({
  form,
  handleChange,
  touchedFields,
  setTouchedFields,
  roles,
  estados,
  esEdicion = false,
}) => {

  const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const handleBlur = (field) => {
    setTouchedFields({ ...touchedFields, [field]: true });
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedTextField
          label="Nombre"
          name="nombre"
          value={form.nombre || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("nombre")}
          touched={touchedFields.nombre}
        />
      </Grid>

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedTextField
          label="Email"
          name="email"
          type="email"
          value={form.email || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("email")}
          touched={touchedFields.email}
        />
      </Grid>

      {!esEdicion && (
        <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
          <ValidatedTextField
            label="Contraseña"
            name="password"
            type="password"
            value={form.password || ""}
            onChange={handleChange}
            onBlur={() => handleBlur("password")}
            touched={touchedFields.password}
          />
        </Grid>
      )}

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedTextField
          label="Teléfono"
          name="telefono"
          value={form.telefono || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("telefono")}
          touched={touchedFields.telefono}
        />
      </Grid>

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedTextField
          label="Dirección"
          name="direccion"
          value={form.direccion || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("direccion")}
          touched={touchedFields.direccion}
        />
      </Grid>

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedTextField
          label="Foto de perfil (URL)"
          name="foto_perfil"
          value={form.foto_perfil || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("foto_perfil")}
          touched={touchedFields.foto_perfil}
        />
      </Grid>

      <Grid style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedSelect
          label="Rol"
          name="rol_id"
          value={form.rol_id || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("rol_id")}
          touched={touchedFields.rol_id}
          options={roles.map((r) => ({ value: r.id, label: r.nombre }))}
        />
      </Grid>

      <Grid style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedSelect
          label="Estado"
          name="estado"
          value={form.estado || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("estado")}
          touched={touchedFields.estado}
          options={estados.map((e) => ({ value: e.id, label: e.nombre }))}
        />
      </Grid>
    </Grid>
  );
};

export default UsuarioFormFields;
