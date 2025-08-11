const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursos.controller');
const { validarCurso } = require('../validators/cursoValidator');

// Rutas
router.get('/', cursoController.getCursos);
router.post('/', validarCurso, cursoController.createCurso);
router.put('/:id', validarCurso, cursoController.updateCurso);
router.delete('/:id', cursoController.deleteCurso);

// Nueva ruta para asignar asignaturas
router.post('/:cursoId/asignaturas', cursoController.asignarAsignaturas);

module.exports = router;
