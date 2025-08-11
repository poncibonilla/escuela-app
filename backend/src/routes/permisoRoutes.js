// backend/src/routes/permisoRoutes.js
const express = require('express');
const router = express.Router();

const permisoController = require('../controllers/permisoController');
const permisoValidator = require('../validators/permisoValidator');
const validateResult = require('../middlewares/validationResult');
const verifyToken = require('../middlewares/verifyToken');
const checkRole = require('../middlewares/checkRole');

// Rutas de permisos protegidas para rol Admin y permisos específicos

// Obtener todos los permisos
router.get(
  '/',
  verifyToken,
  checkRole(['Admin'], ['ver_permisos']),
  permisoController.getAll
);

// Obtener un permiso por ID
router.get(
  '/:id',
  verifyToken,
  checkRole(['Admin'], ['ver_permisos']),
  permisoValidator.idParam,
  validateResult,
  permisoController.getById
);

// Crear un permiso
router.post(
  '/',
  verifyToken,
  checkRole(['Admin'], ['crear_permisos']),
  permisoValidator.create,
  validateResult,
  permisoController.create
);

// Actualizar un permiso
router.put(
  '/:id',
  verifyToken,
  checkRole(['Admin'], ['editar_permisos']),
  permisoValidator.update,
  validateResult,
  permisoController.update
);

// Eliminar un permiso
router.delete(
  '/:id',
  verifyToken,
  checkRole(['Admin'], ['eliminar_permisos']),
  permisoValidator.idParam,
  validateResult,
  permisoController.remove
);

module.exports = router;
