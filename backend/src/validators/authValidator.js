const { check } = require("express-validator");

exports.registerValidation = [
  check("nombre").notEmpty(),
  check("email").isEmail(),
  check("password").isLength({ min: 6 }),
  check("rol_id").notEmpty().isNumeric(),
];

exports.loginValidation = [
  check("email").isEmail(),
  check("password").notEmpty(),
];
