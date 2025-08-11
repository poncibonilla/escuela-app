const express = require('express');
const router = express.Router();

const gestionAcademicaController = require('../controllers/gestion_academica.controller');
const gestionAcademicaValidator = require('../validators/gestion_academicaValidator');
const { verifyAuth } = require('../middlewares/authMiddleware');

// Aplicar autenticación a todas las rutas
router.use(verifyAuth);

// Endpoints CRUD para gestion_academica
router.get('/', gestionAcademicaController.getAllGestion);
router.get('/:id', gestionAcademicaValidator.getGestionByIdValidator, gestionAcademicaController.getGestionById);
router.post('/', gestionAcademicaValidator.createGestionValidators, gestionAcademicaController.createGestion);
router.put('/:id', gestionAcademicaValidator.updateGestionValidators, gestionAcademicaController.updateGestion);
router.delete('/:id', gestionAcademicaValidator.deleteGestionValidator, gestionAcademicaController.deleteGestion);

module.exports = router;
