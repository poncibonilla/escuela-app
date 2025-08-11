const { body, param } = require('express-validator');

const validarAsignar = [
  body('usuario_id').isInt().withMessage('Usuario ID debe ser entero'),
  body('asignaturas_cursos')
    .isArray({ min: 1 })
    .withMessage('Debe enviar al menos una asignatura-curso'),
  body('asignaturas_cursos.*.asignatura_id')
    .isInt()
    .withMessage('Asignatura ID debe ser entero'),
  body('asignaturas_cursos.*.curso_id').isInt().withMessage('Curso ID debe ser entero'),
];

const validarUsuarioIdParam = [
  param('usuarioId').isInt().withMessage('Usuario ID debe ser entero'),
];

module.exports = {
  validarAsignar,
  validarUsuarioIdParam,
};
