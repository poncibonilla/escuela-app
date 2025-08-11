import React, { useState } from "react";
import {
  TextField,
  Button,
  Alert,
  MenuItem,
  InputAdornment
} from "@mui/material";
import { Email, Person } from "@mui/icons-material";
import PasswordField from './PasswordField'; // ✅ Correcto
import axios from "axios";
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    rol_id: 3 // Por defecto Estudiante
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("http://localhost:3001/api/auth/register", form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Error al registrarse");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <TextField
        name="nombre"
        label="Nombre completo"
        fullWidth
        required
        margin="normal"
        value={form.nombre}
        onChange={handleChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Person />
            </InputAdornment>
          )
        }}
      />

      <TextField
        name="email"
        label="Correo electrónico"
        fullWidth
        required
        margin="normal"
        value={form.email}
        onChange={handleChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Email />
            </InputAdornment>
          )
        }}
      />

      <PasswordField
        value={form.password}
        onChange={handleChange}
        show={showPassword}
        toggle={() => setShowPassword(!showPassword)}
      />

      <TextField
        select
        name="rol_id"
        label="Rol"
        fullWidth
        margin="normal"
        value={form.rol_id}
        onChange={handleChange}
      >
        <MenuItem value={1}>Admin</MenuItem>
        <MenuItem value={2}>Docente</MenuItem>
        <MenuItem value={3}>Estudiante</MenuItem>
      </TextField>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 2, py: 1.5 }}
      >
        Registrarse
      </Button>
    </form>
  );
};

export default RegisterForm;
