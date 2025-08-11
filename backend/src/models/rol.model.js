const db = require("../config/db");

const Rol = {
  findAll: async () => {
    const [rows] = await db.query("SELECT * FROM roles");
    return rows;
  },

  findById: async (id) => {
    const [rows] = await db.query("SELECT * FROM roles WHERE id = ?", [id]);
    return rows[0];
  },

  create: async (nombre, descripcion) => {
    const [result] = await db.query(
      "INSERT INTO roles (nombre, descripcion) VALUES (?, ?)",
      [nombre, descripcion]
    );
    return result.insertId;
  },

  update: async (id, nombre, descripcion) => {
    const [result] = await db.query(
      "UPDATE roles SET nombre = ?, descripcion = ? WHERE id = ?",
      [nombre, descripcion, id]
    );
    return result.affectedRows;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM roles WHERE id = ?", [id]);
    return result.affectedRows;
  },
};

module.exports = Rol;
