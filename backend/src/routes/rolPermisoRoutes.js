const express = require('express');
const router = express.Router();
const rolPermisoController = require('../controllers/rolPermisoController');
const rolPermisoValidator = require('../validators/rolPermisoValidator');
const validate = require('../middlewares/validationResult');
const verifyToken = require('../middlewares/verifyToken');
const checkRole = require('../middlewares/checkRole');

// Solo ADMIN puede gestionar rol-permisos
router.get('/', verifyToken, checkRole('Admin'), rolPermisoController.getAll);
router.post('/', verifyToken, checkRole('Admin'), rolPermisoValidator.assign, validate, rolPermisoController.assign);
router.delete('/:id', verifyToken, checkRole('Admin'), rolPermisoValidator.remove, validate, rolPermisoController.remove);

module.exports = router;
