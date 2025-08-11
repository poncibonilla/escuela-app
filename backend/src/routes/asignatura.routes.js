//routes/asignatura.routes.js
const express = require('express');
const router = express.Router();
const asignaturaController = require('../controllers/asignatura.controller');
const { validateAsignatura } = require('../validators/asignaturaValidator');
const { validationResult } = require('express-validator');

// Middleware para validar errores
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errores: errors.array() });
  }
  next();
};

// CRUD Routes
router.get('/', asignaturaController.getAllAsignaturas);
router.get('/:id', asignaturaController.getAsignaturaById);
router.post('/', validateAsignatura, validate, asignaturaController.createAsignatura);
router.put('/:id', validateAsignatura, validate, asignaturaController.updateAsignatura);
router.delete('/:id', asignaturaController.deleteAsignatura);

module.exports = router;
