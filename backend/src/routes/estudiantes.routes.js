const express = require('express');
const router = express.Router();
const estudianteController = require('../controllers/estudiantes.controller');
const validarEstudiante = require('../validators/estudianteValidator');
const { verifyAuth } = require('../middlewares/authMiddleware');

// Protege todas las rutas de estudiantes
router.use(verifyAuth);

router.get('/', estudianteController.getEstudiantes);
router.get('/:id', estudianteController.getEstudiante);
router.post('/', validarEstudiante, estudianteController.createEstudiante);
router.put('/:id', validarEstudiante, estudianteController.updateEstudiante);
router.delete('/:id', estudianteController.deleteEstudiante);

module.exports = router;
