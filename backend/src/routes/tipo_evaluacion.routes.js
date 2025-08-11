const express = require('express');
const router = express.Router();

const {
  getAll,
  getById,
  create,
  update,
  remove,
} = require('../controllers/tipo_evaluacion.controller');

const {
  tipoEvaluacionValidationRules,
  validate,
} = require('../validators/tipo_evaluacionValidator');

const { verifyAuth } = require('../middlewares/authMiddleware');
const { permitirRol } = require('../middlewares/roleMiddleware');

// Ruta de acceso para todos usuarios autenticados
router.use(verifyAuth);
// Ruta de acceso para Admin y Profesor
router.use(permitirRol([1, 2]));

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', tipoEvaluacionValidationRules(), validate, create);
router.put('/:id', tipoEvaluacionValidationRules(), validate, update);
router.delete('/:id', remove);

module.exports = router;
