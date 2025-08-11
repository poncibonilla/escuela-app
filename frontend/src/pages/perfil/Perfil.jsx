import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Alert,
  Stack,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

const Perfil = () => {
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    direccion: "",
    foto_perfil: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // 👈 Hook para redirección

  const token = localStorage.getItem("token");

  useEffect(() => {
    const cargarPerfil = async () => {
      try {
        const res = await axios.get("http://localhost:3001/api/perfil", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setForm(res.data);
      } catch (err) {
        setError("Error al cargar perfil");
      }
    };

    cargarPerfil();
  }, [token]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await axios.put("http://localhost:3001/api/perfil", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Perfil actualizado correctamente");
    } catch (err) {
      setError("Error al actualizar el perfil");
    }
  };

  const handleCancel = () => {
    navigate("/dashboard"); // 👈 Redirige al dashboard
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>   
        <Typography variant="h5" gutterBottom>
          Mi Perfil
        </Typography>

        {message && <Alert severity="success">{message}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}

        <form onSubmit={handleSubmit}>
          <TextField
            label="Nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Teléfono"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Dirección"
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Foto de Perfil (URL)"
            name="foto_perfil"
            value={form.foto_perfil}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <Stack direction="row" justifyContent="flex-end" mt={3} spacing={2}>
            <Button onClick={handleCancel} startIcon={<CancelIcon />} variant="outlined" color="primary" fullWidth>
              Cancelar
            </Button>
            <Button type="submit" variant="contained" color="primary" startIcon={<SaveIcon />} fullWidth>
              Actualizar
            </Button>
            
          </Stack>
        </form>
    </Container>
  );
};

export default Perfil;
