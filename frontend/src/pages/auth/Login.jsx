import React from "react";
import { Box, Paper } from "@mui/material";
import LoginForm from "../../components/forms/auth/LoginForm";
import LogoHeader from "../../components/forms/auth/LogoHeader";

const Login = () => {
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
      <Paper elevation={6} sx={{ maxWidth: 400, p: 4, width: "100%", borderRadius: 3 }}>
        <LogoHeader />
        <LoginForm />
      </Paper>
    </Box>
  );
};

export default Login;
