import React from "react";
import { Grid } from "@mui/material";
import ValidatedTextField from "../../validator/ValidatedTextField";
import ValidatedSelect from "../../validator/ValidatedSelect";
import { useMediaQuery, useTheme } from "@mui/material";

const EstudianteFormFields = ({
  form,
  handleChange,
  touchedFields,
  setTouchedFields,
  usuarios = [],
  cursos = [],
  modalidades = [],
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
          label="Apellido Paterno"
          name="apellido_paterno"
          value={form.apellido_paterno || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("apellido_paterno")}
          touched={touchedFields.apellido_paterno}
        />
      </Grid>

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedTextField
          label="Apellido Materno"
          name="apellido_materno"
          value={form.apellido_materno || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("apellido_materno")}
          touched={touchedFields.apellido_materno}
        />
      </Grid>

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedTextField
          label="CI"
          name="CI"
          value={form.CI || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("CI")}
          touched={touchedFields.CI}
        />
      </Grid>

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedTextField
          label="Fecha de Nacimiento"
          name="fecha_nacimiento"
          type="date"
          value={form.fecha_nacimiento || ""}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
          onBlur={() => handleBlur("fecha_nacimiento")}
          touched={touchedFields.fecha_nacimiento}
        />
      </Grid>

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedSelect
          label="Género"
          name="genero"
          value={form.genero || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("genero")}
          touched={touchedFields.genero}
          options={[
            { value: "Masculino", label: "Masculino" },
            { value: "Femenino", label: "Femenino" },
            { value: "Otro", label: "Otro" },
          ]}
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
          label="Foto (URL)"
          name="photo"
          value={form.photo || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("photo")}
          touched={touchedFields.photo}
        />
      </Grid>

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedSelect
          label="Curso"
          name="curso_id"
          value={form.curso_id || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("curso_id")}
          touched={touchedFields.curso_id}
          options={(Array.isArray(cursos) ? cursos : []).map((curso) => ({
            value: curso.id,
            label: curso.nombre,
          }))}
        />
      </Grid>
      <Grid style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedSelect
          label="Usuario (Estudiante)"
          name="usuario_id"
          value={form.usuario_id || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("usuario_id")}
          touched={touchedFields.usuario_id}
          options={(Array.isArray(usuarios) ? usuarios : []).map((usuario) => ({
            value: usuario.id, // ID del usuario estudiante
            label: usuario.nombre, // Nombre del usuario estudiante
          }))}
        />
      </Grid>

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedSelect
          label="Modalidad"
          name="modalidad_id"
          value={form.modalidad_id || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("modalidad_id")}
          touched={touchedFields.modalidad_id}
          options={(Array.isArray(modalidades) ? modalidades : []).map(
            (modalidad) => ({
              value: modalidad.id,
              label: modalidad.nombre,
            })
          )}
        />
      </Grid>

      <Grid item xs={12} sm={6} style={{ flexBasis: isMobile ? "96%" : "48%" }}>
        <ValidatedSelect
          label="Estado"
          name="estado"
          value={form.estado || ""}
          onChange={handleChange}
          onBlur={() => handleBlur("estado")}
          touched={touchedFields.estado}
          options={[
            { value: "activo", label: "Activo" },
            { value: "inactivo", label: "Inactivo" },
          ]}
        />
      </Grid>
    </Grid>
  );
};

export default EstudianteFormFields;
