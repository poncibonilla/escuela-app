// Este código crea un pool de conexiones a la base de datos MySQL utilizando las variables de entorno definidas en el archivo .env.
const mysql = require('mysql2/promise');
// Esto es clave, debe ir antes de usar process.env
require('dotenv').config(); 
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

module.exports = pool;



