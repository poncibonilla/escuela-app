const express = require('express');
const router = express.Router();
const modalidadController = require('../controllers/modalidad.controller');
const { modalidadValidator } = require('../validators/modalidadValidator');
const { verifyAuth } = require('../middlewares/authMiddleware');

// Protege todas las rutas de modalidad
router.use(verifyAuth);

router.get('/', modalidadController.getAllModalidades);
router.get('/:id', modalidadController.getModalidadById);
router.post('/', modalidadValidator, modalidadController.createModalidad);
router.put('/:id', modalidadValidator, modalidadController.updateModalidad);
router.delete('/:id', modalidadController.deleteModalidad);

module.exports = router;
