import React, { useState, useContext } from "react";
import {
  TextField,
  Button,
  Alert,
  InputAdornment
} from "@mui/material";
import { Email } from "@mui/icons-material";
import PasswordField from './PasswordField'; // ✅ Correcto
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
const LoginForm = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext); // ✅ usa el contexto

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:3001/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("usuario", JSON.stringify(res.data.usuario));
      login(res.data.usuario); // ✅ actualiza el contexto global
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Error al iniciar sesión");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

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

      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 2, py: 1.5 }}
      >
        Iniciar sesión
      </Button>
    </form>
  );
};

export default LoginForm;
