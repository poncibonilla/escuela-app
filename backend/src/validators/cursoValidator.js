const { body } = require('express-validator');

const validarCurso = [
  body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
  body('descripcion').optional().isString().withMessage('La descripción debe ser texto'),

  // Nuevos campos
  body('nivel')
    .notEmpty().withMessage('El nivel es obligatorio')
    .isIn(['Inicial', 'Primario', 'Secundario']).withMessage('Nivel inválido'),

  body('paralelo')
    .notEmpty().withMessage('El paralelo es obligatorio')
    .isIn(['A', 'B', 'C', 'D', 'E']).withMessage('Paralelo inválido'),

  body('turno')
    .notEmpty().withMessage('El turno es obligatorio')
    .isIn(['Mañana', 'Tarde', 'Noche']).withMessage('Turno inválido'),
];

module.exports = { validarCurso };
