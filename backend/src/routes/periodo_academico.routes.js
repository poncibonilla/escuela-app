const express = require('express');
const router = express.Router();
const periodoController = require('../controllers/periodo_academico.controller');
const { createPeriodoValidator } = require('../validators/periodo_academicoValidator');
const { verifyAuth } = require('../middlewares/authMiddleware');

// Aplicar autenticación a todas las rutas
router.use(verifyAuth);

// CRUD
router.get('/', periodoController.getPeriodos);
router.get('/:id', periodoController.getPeriodoById);
router.post('/', createPeriodoValidator, periodoController.createPeriodo);
router.put('/:id', createPeriodoValidator, periodoController.updatePeriodo);
router.delete('/:id', periodoController.deletePeriodo);

module.exports = router;
