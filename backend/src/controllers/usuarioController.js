const Usuario = require("../models/usuario.model");
const { hashPassword, comparePassword } = require("../utils/hash");

// Obtener todos los usuarios (admin)
// Listar usuarios con búsqueda opcional
const listarUsuarios = async (req, res) => {
  const { q } = req.query; // el texto de búsqueda

  try {
    let usuarios = await Usuario.findAll();

    if (q) {
      const buscar = q.toLowerCase();
      usuarios = usuarios.filter(
        (u) =>
          u.nombre.toLowerCase().includes(buscar) ||
          u.email.toLowerCase().includes(buscar) ||
          u.telefono.includes(buscar) ||
          u.direccion.toLowerCase().includes(buscar)
      );
    }

    res.json(usuarios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

// Obtener un solo usuario por ID
const obtenerUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    res.json(usuario);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener usuario" });
  }
};

// Crear nuevo usuario (admin)
const crearUsuario = async (req, res) => {
  try {
    const data = req.body;

    // Validar campos obligatorios
    if (!data.nombre || !data.email || !data.password || !data.rol_id) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    data.password = await hashPassword(data.password);
    const id = await Usuario.create(data);
    res.status(201).json({ message: "Usuario creado", id });
  } catch (err) {
    res.status(500).json({ error: "Error al crear usuario" });
  }
};

// Actualizar usuario (admin)
const actualizarUsuario = async (req, res) => {
  const { nombre, telefono, direccion, foto_perfil, rol_id, estado } = req.body;
  const { id } = req.params;

  if (!nombre || !telefono || !direccion) {
    return res
      .status(400)
      .json({ error: "Nombre, teléfono y dirección son requeridos" });
  }

  try {
    const user = await Usuario.findById(id);
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // Normalizar y validar estado
    let estadoValido = user.estado || "activo"; // Valor actual o default

    if (estado) {
      const estadoNormalizado = estado.toLowerCase();
      if (!["activo", "inactivo"].includes(estadoNormalizado)) {
        return res.status(400).json({ error: "Estado inválido" });
      }
      estadoValido = estadoNormalizado;
    }

    await Usuario.updateById(id, {
      nombre,
      telefono,
      direccion,
      foto_perfil,
      rol_id: rol_id || user.rol_id,
      estado: estadoValido,
      ultima_sesion: new Date(),
    });

    res.json({ message: "Usuario actualizado correctamente" });
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
};

// Eliminar usuario (admin)
const eliminarUsuario = async (req, res) => {
  try {
    await Usuario.deleteById(req.params.id);
    res.json({ message: "Usuario eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ error: "Error al eliminar usuario" });
  }
};

// Obtener perfil (autenticado)
const obtenerPerfil = async (req, res) => {
  try {
    const user = await Usuario.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

    res.json({
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      telefono: user.telefono,
      direccion: user.direccion,
      foto_perfil: user.foto_perfil,
      rol_id: user.rol_id,
      estado: user.estado,
    });
  } catch (err) {
    res.status(500).json({ error: "Error al cargar perfil" });
  }
};

// Actualizar perfil (autenticado)
const actualizarPerfil = async (req, res) => {
  const { nombre, telefono, direccion, foto_perfil } = req.body;

  if (!nombre || !telefono || !direccion) {
    return res.status(400).json({ error: "Todos los campos son requeridos" });
  }

  try {
    await Usuario.updateById(req.user.id, {
      nombre,
      telefono,
      direccion,
      foto_perfil,
    });

    res.json({ message: "Perfil actualizado correctamente" });
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar el perfil" });
  }
};

// Cambiar contraseña (autenticado)
const cambiarPassword = async (req, res) => {
  const { actual, nueva } = req.body;

  if (!actual || !nueva) {
    return res.status(400).json({ error: "Se requieren ambas contraseñas" });
  }

  try {
    const user = await Usuario.findById(req.user.id);
    const esCorrecta = await comparePassword(actual, user.password);
    if (!esCorrecta) {
      return res.status(401).json({ error: "Contraseña actual incorrecta" });
    }

    const nuevaHash = await hashPassword(nueva);
    await Usuario.updatePassword(req.user.id, nuevaHash);

    res.json({ message: "Contraseña actualizada correctamente" });
  } catch (err) {
    res.status(500).json({ error: "Error al cambiar la contraseña" });
  }
};

// Obtener usuarios con roles Admin, Profesor o Secretaria
const getUsuariosProfesores = async (req, res) => {
  try {
    const profesores = await Usuario.getUsuariosPorRolProfesor();
    res.json(profesores);
  } catch (error) {
    console.error("Error al obtener usuarios profesores:", error);
    res.status(500).json({ error: "Error al obtener usuarios profesores" });
  }
};

// Obtener usuarios con Rol Estudiante
const getUsuariosEstudiantes = async (req, res) => {
  try {
    const estudiantes = await Usuario.getUsuariosPorRolEstudiante();
    res.json(estudiantes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener usuarios estudiantes" });
  }
};

module.exports = {
  listarUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
  obtenerPerfil,
  actualizarPerfil,
  cambiarPassword,
  getUsuariosProfesores,
  getUsuariosEstudiantes,
};
