const express = require('express');
const cors = require('cors');
const app = express();

const dotenv = require("dotenv");
dotenv.config();

// Importar las rutas
const authRoutes = require("./routes/auth.routes");
const adminUsuarioRoutes = require("./routes/adminUsuarioRoutes");
const perfilRoutes = require("./routes/perfilRoutes");
const rolesRoutes = require("./routes/roles.routes");
const estadosRoutes = require("./routes/estadosUsuarios");
const permisoRoutes = require('./routes/permisoRoutes');
const rolPermisoRoutes = require('./routes/rolPermisoRoutes');
const usuarioPermisoRoutes = require('./routes/usuarioPermisos.routes');
const dashboardRoutes = require("./routes/dashboard");
const estudianteRoutes = require('./routes/estudiantes.routes');
const cursoRoutes = require('./routes/cursos.routes');
const modalidadRoutes = require('./routes/modalidad.routes');
const profesorRoutes = require('./routes/profesores.routes');
const asignaturaRoutes = require('./routes/asignatura.routes');
const profesorAsignaturaRoutes = require('./routes/profesor_asignatura.routes');
const gestionRoutes = require('./routes/gestion_academica.routes');
const periodoRoutes = require('./routes/periodo_academico.routes');
const tipoEvaluacionRoutes = require('./routes/tipo_evaluacion.routes');



app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/usuarios", adminUsuarioRoutes);   
app.use("/api/perfil", perfilRoutes);
app.use("/api/roles", rolesRoutes);
app.use("/api/estados", estadosRoutes); 
app.use('/api/permisos', permisoRoutes);
app.use('/api/rol-permisos', rolPermisoRoutes);
app.use('/api/usuario-permisos', usuarioPermisoRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use('/api/estudiantes', estudianteRoutes);
app.use('/api/cursos', cursoRoutes);
app.use('/api/profesores', profesorRoutes);
app.use('/api/asignaturas', asignaturaRoutes);
app.use('/api/profesor-asignaturas', profesorAsignaturaRoutes);
app.use('/api/modalidades', modalidadRoutes);
app.use('/api/gestion-academica', gestionRoutes);
app.use('/api/periodo-academico', periodoRoutes);
app.use('/api/tipo-evaluacion', tipoEvaluacionRoutes);

// Ruta no encontrada
app.use((req, res, next) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// Middleware para manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Error interno del servidor" });
});

// Usa el puerto desde .env o por defecto 3001
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});