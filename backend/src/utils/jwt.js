require('dotenv').config();
const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET;

// Generar token
const generateToken = (payload) => {
  return jwt.sign(payload, secret, { expiresIn: '2h' });
};

// Verificar token
const verifyToken = (token) => {
  return jwt.verify(token, secret);
};

module.exports = { generateToken, verifyToken };
