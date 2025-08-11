import React from "react";
import { Box, Paper } from "@mui/material";
import RegisterForm from "../../components/forms/auth/RegisterForm";
import LogoHeader from "../../components/forms/auth/LogoHeader";

const Register = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2
      }}
    >
      <Paper elevation={6} sx={{ maxWidth: 450, p: 4, width: "100%", borderRadius: 3 }}>
        <LogoHeader title="Crea tu cuenta" subtitle="Llena el formulario para registrarte" />
        <RegisterForm />
      </Paper>
    </Box>
  );
};

export default Register;
