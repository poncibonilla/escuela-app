const db = require("../config/db");

const Usuario = {
  findByEmail: async (email) => {
    const [rows] = await db.query("SELECT * FROM usuarios WHERE email = ?", [
      email,
    ]);
    return rows[0];
  },

  findById: async (id) => {
    const [rows] = await db.query("SELECT * FROM usuarios WHERE id = ?", [id]);
    return rows[0];
  },

  findAll: async () => {
    const [rows] = await db.query("SELECT * FROM usuarios");
    return rows;
  },

  create: async (data) => {
    const {
      nombre,
      email,
      password,
      telefono,
      direccion,
      foto_perfil,
      rol_id,
      estado = "activo",
    } = data;

    const [result] = await db.query(
      `INSERT INTO usuarios 
        (nombre, email, password, telefono, direccion, foto_perfil, rol_id, estado)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nombre,
        email,
        password,
        telefono,
        direccion,
        foto_perfil,
        rol_id,
        estado,
      ]
    );

    return result.insertId;
  },

  updateById: async (id, data) => {
    const {
      nombre,
      telefono,
      direccion,
      foto_perfil,
      rol_id,
      estado,
      ultima_sesion,
    } = data;
    const [result] = await db.query(
      `UPDATE usuarios 
       SET nombre = ?, telefono = ?, direccion = ?, foto_perfil = ?, rol_id = ?, estado = ?, ultima_sesion = ? 
       WHERE id = ?`,
      [
        nombre,
        telefono,
        direccion,
        foto_perfil,
        rol_id,
        estado,
        ultima_sesion,
        id,
      ]
    );
    return result.affectedRows;
  },

  updatePassword: async (id, newPasswordHash) => {
    return await db.query("UPDATE usuarios SET password = ? WHERE id = ?", [
      newPasswordHash,
      id,
    ]);
  },

  deleteById: async (id) => {
    return await db.query("DELETE FROM usuarios WHERE id = ?", [id]);
  },

  setUltimaSesion: async (id) => {
    const [result] = await db.query(
      "UPDATE usuarios SET ultima_sesion = NOW() WHERE id = ?",
      [id]
    );
    return result.affectedRows === 1;
  },

  // **Aquí va bien declarada la función para filtrar Profesor por rol**
  getUsuariosPorRolProfesor: async () => {
  const [rows] = await db.query(`
    SELECT u.id, u.nombre, u.email
    FROM usuarios u
    JOIN roles r ON u.rol_id = r.id
    WHERE r.nombre IN ('Profesor')
  `);
  return rows;
},

  // **Aquí va bien declarada la función para filtrar Estudiante por rol**
  getUsuariosPorRolEstudiante: async () => {
  const [rows] = await db.query(`
    SELECT u.id, u.nombre, u.email
    FROM usuarios u
    JOIN roles r ON u.rol_id = r.id
    WHERE r.nombre = 'Estudiante'
  `);
  return rows;
},
};

module.exports = Usuario;
