const db = require("../config/db");
const Usuario = require("../models/usuario.model");
const Rol = require('../models/rol.model');
const Permiso = require('../models/permisoModel');
const { generateToken } = require("../utils/jwt");
const { hashPassword, comparePassword } = require("../utils/hash");


exports.registrar = async (datos) => {
  const existente = await Usuario.findByEmail(datos.email);
  if (existente) throw new Error("El correo ya está registrado");

  datos.password = await hashPassword(datos.password);
  const userId = await Usuario.create(datos);
  return { id: userId };
};

exports.login = async ({ email, password }) => {
  const user = await Usuario.findByEmail(email);
  if (!user) {
    throw new Error("Correo no registrado");
  }

  const match = await comparePassword(password, user.password);
  if (!match) {
    throw new Error("Contraseña incorrecta");
  }

  // Obtener nombre del rol
  const rol = await Rol.findById(user.rol_id);
  
  // Obtener permisos del rol (o del usuario según modelo)
  const permisos = await Permiso.getByRoleId(user.rol_id);

  const token = generateToken({
    id: user.id,
    email: user.email,
    rol_id: user.rol_id,
    rol: rol ? rol.nombre : null,
    permisos: permisos.map(p => p.nombre), // Array de nombres de permisos
  });

  await Usuario.setUltimaSesion(user.id);

  return {
    message: "Inicio de sesión exitoso",
    token,
    usuario: {
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      rol_id: user.rol_id,
      rol: rol ? rol.nombre : null,
      permisos: permisos.map(p => p.nombre),
    }
  };
};
