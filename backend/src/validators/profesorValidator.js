const { body } = require('express-validator');
const db = require('../config/db');

const validarProfesor = [
  body('usuario_id')
    .notEmpty().withMessage('El usuario_id es obligatorio')
    .bail()
    .custom(async (usuario_id) => {
      // Verificar que el usuario exista y tenga rol "Profesor"
      const [rows] = await db.query(`
        SELECT u.id
        FROM usuarios u
        JOIN roles r ON u.rol_id = r.id
        WHERE u.id = ? AND r.nombre = 'Profesor'
      `, [usuario_id]);

      if (rows.length === 0) {
        throw new Error('El usuario seleccionado no tiene rol Profesor o no existe');
      }
    }),
  
  body('CI')
    .notEmpty().withMessage('El CI es obligatorio')
];

module.exports = { validarProfesor };
