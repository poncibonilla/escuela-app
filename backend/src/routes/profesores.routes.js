const express = require('express');
const router = express.Router();
const profesorController = require('../controllers/profesores.controller');
const { validarProfesor } = require('../validators/profesorValidator');
const { verifyAuth } = require('../middlewares/authMiddleware');
const { permitirRol } = require('../middlewares/roleMiddleware');

router.use(verifyAuth);

router.get('/', profesorController.getProfesores);
router.get('/:id', profesorController.getProfesor);
router.post('/', permitirRol(1), validarProfesor, profesorController.createProfesor);
router.put('/:id', permitirRol(1), validarProfesor, profesorController.updateProfesor);
router.delete('/:id', permitirRol(1), profesorController.deleteProfesor);

module.exports = router;
