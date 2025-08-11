const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { registerValidation, loginValidation } = require("../validators/authValidator");
const { verifyAuth } = require("../middlewares/authMiddleware");

router.post("/register", registerValidation, authController.registrar);
router.post("/login", loginValidation, authController.login);

// Logout
router.post("/logout", verifyAuth, (req, res) => {
  // En JWT, el frontend elimina el token, o se gestiona en una blacklist si deseas.
  res.json({ message: "Sesión cerrada con éxito (token eliminado en el cliente)" });
});

module.exports = router;
