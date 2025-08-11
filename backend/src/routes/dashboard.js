
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Ruta de estadísticas resumen
router.get('/', async (req, res) => {
  try {
    const [estudiantes] = await db.query("SELECT COUNT(*) AS total FROM estudiante");
    const [cursos] = await db.query("SELECT COUNT(*) AS total FROM curso");
    const [profesores] = await db.query("SELECT COUNT(*) AS total FROM profesor");

    res.json({
      estudiantes: estudiantes[0].total,
      cursos: cursos[0].total,
      profesores: profesores[0].total,
    });
  } catch (err) {
    res.status(500).json({ error: "Error al obtener datos del resumen" });
  }
});

module.exports = router;
