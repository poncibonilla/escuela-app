import React from "react";
import { Grid } from "@mui/material";
import ValidatedFormField from "../../validator/ValidatedTextField";
import ValidatedSelect from "../../validator/ValidatedSelect";

export default function PeriodoAcademicoFormFields({ formData, onChange, gestiones }) {
  return (
    <Grid container spacing={2}>
      {/* Campo oculto para ID si es necesario */}
      {formData.id && (
        <input type="hidden" name="id" value={formData.id} />
      )}

      {/* Selección de Gestión */}
      <Grid item xs={12} sm={6}>
        <ValidatedSelect
          label="Gestión"
          name="gestion_id"
          value={formData.gestion_id}
         onChange={(valor) => onChange("gestion_id", Number(valor))}
          required
          options={gestiones.map((g) => ({
            value: g.id,
            label: g.nombre,
          }))}
        />
      </Grid>

       {/* Fecha Inicio */}
      <Grid item xs={12} sm={6}>
        <ValidatedFormField
          label=" Periodo Academico"
          name="nombre"
          type="text"
          value={formData.nombre}
          onChange={(e) => onChange("nombre", e.target.value)}
          required
        />
      </Grid>

      {/* Fecha Inicio */}
      <Grid item xs={12} sm={6}>
        <ValidatedFormField
          label="Fecha inicio"
          name="fecha_inicio"
          type="date"
          value={formData.fecha_inicio}
          onChange={(e) => onChange("fecha_inicio", e.target.value)}
          required
          InputLabelProps={{ shrink: true }}
        />
      </Grid>

      {/* Fecha Fin */}
      <Grid item xs={12} sm={6}>
        <ValidatedFormField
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
