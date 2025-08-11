const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json([
    { id: "Activo", nombre: "Activo" },
    { id: "Inactivo", nombre: "Inactivo" },
  ]);
});

module.exports = router;
