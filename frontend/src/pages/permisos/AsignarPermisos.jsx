import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Typography,
  Button,
  Box,
  Stack,
  Checkbox,
  InputAdornment,
  TextField,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import SearchIcon from "@mui/icons-material/Search";

const AsignarPermisos = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [permisos, setPermisos] = useState([]);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [permisosSeleccionados, setPermisosSeleccionados] = useState([]);
  const [filtroUsuario, setFiltroUsuario] = useState("");
  const [filtroPermiso, setFiltroPermiso] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Verificar token al cargar
  useEffect(() => {
    if (!token) {
      Swal.fire(
        "Sesión expirada",
        "Por favor, inicia sesión nuevamente.",
        "warning"
      );
      navigate("/login");
    }
  }, [navigate, token]);

  // Obtener usuarios
  const fetchUsuarios = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/usuarios", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsuarios(res.data);
    } catch (error) {
      Swal.fire("Error", "No se pudieron obtener los usuarios", "error");
    }
  }, [token]);

  // Obtener permisos
  const fetchPermisos = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/permisos", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPermisos(res.data);
    } catch (error) {
      Swal.fire("Error", "No se pudieron obtener los permisos", "error");
    }
  }, [token]);

  useEffect(() => {
    fetchUsuarios();
    fetchPermisos();
  }, [fetchUsuarios, fetchPermisos]);

  // Seleccionar usuario y cargar sus permisos
  const handleUsuarioSelect = async (usuario) => {
    setUsuarioSeleccionado(usuario);
    try {
      const res = await axios.get(
        `http://localhost:3001/api/usuario-permisos/${usuario.id}/permisos`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPermisosSeleccionados(res.data.map((p) => p.id));
    } catch {
      Swal.fire(
        "Error",
        "No se pudieron cargar los permisos del usuario",
        "error"
      );
    }
  };

  // Manejar checkbox de permisos
  const togglePermiso = (permisoId) => {
    setPermisosSeleccionados((prev) =>
      prev.includes(permisoId)
        ? prev.filter((id) => id !== permisoId)
        : [...prev, permisoId]
    );
  };

  // Guardar permisos asignados
  const handleGuardar = async () => {
    if (!usuarioSeleccionado) {
      Swal.fire("Atención", "Selecciona un usuario primero", "warning");
      return;
    }

    try {
      const permisosNumericos = permisosSeleccionados.map((p) => Number(p));

      await axios.put(
        `http://localhost:3001/api/usuario-permisos/${usuarioSeleccionado.id}/permisos`,
        { permisos: permisosNumericos },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      Swal.fire("Éxito", "Permisos asignados correctamente", "success");
    } catch (error) {
      console.error(
        "Error al guardar permisos:",
        error.response?.data || error
      );
      Swal.fire("Error", "No se pudieron asignar los permisos", "error");
    }
  };

  // Filtros
  const usuariosFiltrados = usuarios.filter((u) =>
    (u.name || "").toLowerCase().includes(filtroUsuario.toLowerCase())
  );

  const permisosFiltrados = permisos.filter((p) => {
    const b = filtroPermiso.toLowerCase();
    const nombre = p.nombre || "";
    const descripcion = p.descripcion || "";
    return (
      nombre.toLowerCase().includes(b) || descripcion.toLowerCase().includes(b)
    );
  });

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Asignar Permisos
      </Typography>

      {/* Lista de usuarios */}
      <Stack direction="row" spacing={2} mb={3}>
        <TextField
          label="Buscar Usuario"
          size="small"
          value={filtroUsuario}
          onChange={(e) => setFiltroUsuario(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Stack>

      <Box
        mb={2}
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr", // Pantallas móviles: 1 columna
            sm: "repeat(2, 1fr)", // Tablets: 2 columnas
            md: "repeat(4, 1fr)", // Escritorio: 4 columnas
          },
          gap: 2,
        }}
      >
        {usuariosFiltrados.map((usuario) => (
          <Button
            key={usuario.id}
            fullWidth
            sx={{
              width: "100%", // Asegurar que ocupe todo el espacio
            }}
            variant={
              usuarioSeleccionado?.id === usuario.id ? "contained" : "outlined"
            }
            color="primary"
            onClick={() => handleUsuarioSelect(usuario)}
          >
            {usuario.nombre}
          </Button>
        ))}
      </Box>

      {/* Lista de permisos */}
      {usuarioSeleccionado && (
        <>
          <Typography variant="h6" gutterBottom>
            Permisos para {usuarioSeleccionado.name}
          </Typography>

          <TextField
            label="Buscar Permiso"
            size="small"
            value={filtroPermiso}
            onChange={(e) => setFiltroPermiso(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr", // 1 columna en móviles
                sm: "repeat(2, 1fr)", // 2 columnas en pantallas medianas
                md: "repeat(4, 1fr)", // 4 columnas en pantallas grandes
              },
              gap: 2,
            }}
          >
            {permisosFiltrados.map((permiso) => (
              <Box
                key={permiso.id}
                display="flex"
                alignItems="center"
                sx={{
                  border: "1px solid #ddd",
                  p: 1,
                  borderRadius: 1,
                  bgcolor: "#fafafa",
                  cursor: "pointer",
                  userSelect: "none",
                  width: "100%", // Que ocupe todo el ancho en móviles
                }}
                onClick={() => togglePermiso(permiso.id)}
              >
                <Checkbox
                  checked={permisosSeleccionados.includes(permiso.id)}
                  onChange={() => togglePermiso(permiso.id)}
                  sx={{ mr: 1 }}
                />
                <Typography>{permiso.nombre}</Typography>
              </Box>
            ))}
          </Box>

          <Stack direction="row" spacing={2} mt={3}>
            <Button
              variant="outlined"
              startIcon={<CancelIcon />}
              onClick={() => setUsuarioSeleccionado(null)}
            >
              Cancelar
            </Button>
            <Button
              variant="contained"
              color="primary"
              startIcon={<SaveIcon />}
              onClick={handleGuardar}
            >
              Guardar Permisos
            </Button>
          </Stack>
        </>
      )}
    </Box>
  );
};

export default AsignarPermisos;
