const { validationResult } = require("express-validator");
const authService = require("../services/authService");

exports.registrar = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const nuevo = await authService.registrar(req.body);
    res.status(201).json({ message: "Usuario registrado", id: nuevo.id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const resultado = await authService.login(req.body);
    res.json(resultado);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};
