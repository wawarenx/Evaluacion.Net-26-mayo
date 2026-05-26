const express = require('express');
const router = express.Router();

const {
  obtenerTareas,
  crearTarea,
  completarTarea,
  eliminarTarea
} = require('../controllers/tareasController');

const { verificarApiKey } = require('../middlewares/authMiddleware');

router.get('/', obtenerTareas);

router.post('/', verificarApiKey, crearTarea);

router.put('/:id', verificarApiKey, completarTarea);

router.delete('/:id', verificarApiKey, eliminarTarea);

module.exports = router;
