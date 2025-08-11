import React from "react";
import { Box, Typography } from "@mui/material";

const LogoHeader = () => (
  <Box textAlign="center" mb={3}>
    <img src="/logo-light.png" alt="Logo" style={{ height: 40 }} />
    <Typography variant="h5" mt={2}>Bienvenido</Typography>
    <Typography variant="body2" color="text.secondary">
      Inicia sesión con tu correo y contraseña
    </Typography>
  </Box>
);

export default LogoHeader;
