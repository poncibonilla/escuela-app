const modalidadValidator = (req, res, next) => {
  const { nombre } = req.body;
  if (!nombre || nombre.trim() === "") {
    return res.status(400).json({ error: "El campo nombre es obligatorio" });
  }
  // Si pasa la validación
  next();
};

module.exports = { modalidadValidator };
