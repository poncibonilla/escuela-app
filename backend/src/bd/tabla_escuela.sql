
-- ==========================================================
-- BASE DE DATOS: escuela (Versión InnoDB)
-- Descripción: Sistema escolar con usuarios, estudiantes,
-- profesores, evaluaciones por trimestres, cursos, asignaturas,
-- roles, permisos, comunicados y auditorías.
-- ==========================================================

CREATE DATABASE IF NOT EXISTS escuela
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;
USE escuela;

-- ==========================================================
-- TABLA: roles
-- Roles de usuarios del sistema (Admin, Profesor, Estudiante, etc.)
-- ==========================================================
CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: permisos
-- Permisos específicos para controlar acciones del sistema.
-- ==========================================================
CREATE TABLE permisos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: rol_permisos
-- Relación muchos a muchos entre roles y permisos.
-- ==========================================================
CREATE TABLE rol_permisos (
    rol_id INT NOT NULL,
    permiso_id INT NOT NULL,
    PRIMARY KEY (rol_id, permiso_id),
    FOREIGN KEY (rol_id) REFERENCES roles(id),
    FOREIGN KEY (permiso_id) REFERENCES permisos(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: usuario
-- Información de los usuarios que acceden al sistema.
-- ==========================================================
CREATE TABLE usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    telefono VARCHAR(20),
    direccion TEXT,
    foto_perfil VARCHAR(255),
    rol_id INT NOT NULL,
    estado ENUM('activo', 'inactivo') DEFAULT 'activo',
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultima_sesion DATETIME NULL,
    FOREIGN KEY (rol_id) REFERENCES roles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: usuario_permisos
-- Permisos individuales asignados a usuarios específicos.
-- ==========================================================
CREATE TABLE usuario_permisos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    permiso_id INT NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuario(id) ON DELETE CASCADE,
    FOREIGN KEY (permiso_id) REFERENCES permisos(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: modalidad_estudiante
-- Modalidades de estudio (Regular, CEA, Distancia).
-- ==========================================================
CREATE TABLE modalidad_estudiante (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    descripcion VARCHAR(255) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: curso
-- Cursos disponibles en la institución.
-- ==========================================================
CREATE TABLE curso (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    nivel ENUM('Inicial', 'Primario', 'Secundario') NOT NULL,
    paralelo ENUN('A', 'B', 'C', 'D', 'E') NOT NULL,
    turno ENUM('Mañana', 'Tarde', 'Noche') NOT NULL, 
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==========================================================
-- TABLA: estudiante
-- Información personal y académica de los estudiantes.
-- ==========================================================
CREATE TABLE estudiante (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    CI VARCHAR(20) UNIQUE NOT NULL,
    fecha_nacimiento DATE NOT NULL,
    genero ENUM('Masculino', 'Femenino', 'Otro') NOT NULL,
    email VARCHAR(100) UNIQUE NULL,
    curso_id INT NOT NULL,
    usuario_id INT NULL,
    modalidad_id INT NULL,
    direccion VARCHAR(255),
    telefono VARCHAR(20),
    photo VARCHAR(255),
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    estado ENUM('activo', 'inactivo') DEFAULT 'activo',
    FOREIGN KEY (curso_id) REFERENCES curso(id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (modalidad_id) REFERENCES modalidad_estudiante(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: profesor
-- Información de profesores vinculados a un usuario del sistema.
-- ==========================================================
CREATE TABLE profesor (
    id INT AUTO_INCREMENT PRIMARY KEY,
    CI VARCHAR(20) UNIQUE,
    usuario_id INT NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: asignatura
-- Asignaturas que forman parte de los cursos.
-- ==========================================================
CREATE TABLE asignatura (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====================
-- TABLA: profesor_asignatura
-- Relaciona profesores con asignaturas y cursos.
-- ====================
CREATE TABLE profesor_asignatura (
    id INT AUTO_INCREMENT PRIMARY KEY,
    profesor_id INT NOT NULL,
    asignatura_id INT NOT NULL,
    curso_id INT NOT NULL,
    FOREIGN KEY (profesor_id) REFERENCES profesor(id),
    FOREIGN KEY (asignatura_id) REFERENCES asignatura(id),
    FOREIGN KEY (curso_id) REFERENCES curso(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==========================================================
-- TABLA: curso_asignaturas
-- Relación muchos a muchos entre cursos y asignaturas.
-- ==========================================================
CREATE TABLE curso_asignaturas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    curso_id INT NOT NULL,
    asignatura_id INT NOT NULL,
    UNIQUE (curso_id, asignatura_id),
    FOREIGN KEY (curso_id) REFERENCES curso(id) ON DELETE CASCADE,
    FOREIGN KEY (asignatura_id) REFERENCES asignatura(id) ON DELETE CASCADE
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: estudiante_curso
-- Historial de inscripción de estudiantes en cursos.
-- ==========================================================
CREATE TABLE estudiante_curso (
    id INT AUTO_INCREMENT PRIMARY KEY,
    estudiante_id INT NOT NULL,
    curso_id INT NOT NULL,
    fecha_inscripcion DATETIME DEFAULT CURRENT_TIMESTAMP,
    estado ENUM('activo', 'finalizado', 'retirado') DEFAULT 'activo',
    FOREIGN KEY (estudiante_id) REFERENCES estudiante(id),
    FOREIGN KEY (curso_id) REFERENCES curso(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: gestion_academica
-- Registra cada gestión (año académico).
-- ==========================================================
CREATE TABLE gestion_academica (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(20) NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: periodo_academico
-- Periodos académicos dentro de una gestión (trimestres).
-- ==========================================================
CREATE TABLE periodo_academico (
    id INT AUTO_INCREMENT PRIMARY KEY,
    gestion_id INT NOT NULL,
    nombre VARCHAR(50) NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    FOREIGN KEY (gestion_id) REFERENCES gestion_academica(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: evaluaciones
-- Registro de evaluaciones con notas por asignatura y periodo.
-- ==========================================================
CREATE TABLE evaluaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    asignatura_id INT NOT NULL,
    periodo_id INT NOT NULL,
    tipo_evaluacion_id INT NOT NULL,
    descripcion VARCHAR(255),
    fecha_evaluacion DATE NOT NULL,
    FOREIGN KEY (asignatura_id) REFERENCES asignatura(id),
    FOREIGN KEY (periodo_id) REFERENCES periodo_academico(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==========================================================
-- TABLA: tipo_evaluacion
-- Registro de tipo de evaluacion.
-- ==========================================================
CREATE TABLE tipo_evaluacion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT NULL,
    nota_examen DECIMAL(5,2) NOT NULL,
    fecha_examen DATE NOT NULL,  
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP       
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci; 

-- ==========================================================
-- TABLA: notas
-- Registro de notas de los estudiantes.
-- ==========================================================

CREATE TABLE notas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    evaluacion_id INT NOT NULL,
    estudiante_id INT NOT NULL,
    nota DECIMAL(5,2) CHECK (nota >= 0 AND nota <= 100),
    FOREIGN KEY (evaluacion_id) REFERENCES evaluaciones(id),
    FOREIGN KEY (estudiante_id) REFERENCES estudiante(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: asistencias
-- Registro de asistencia de los estudiantes.
-- ==========================================================
CREATE TABLE asistencias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    estudiante_id INT NOT NULL,
    fecha DATE NOT NULL,
    estado ENUM('presente', 'ausente', 'licencia') DEFAULT 'presente',
    FOREIGN KEY (estudiante_id) REFERENCES estudiante(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: comunicado
-- Avisos y comunicados oficiales.
-- ==========================================================
CREATE TABLE comunicado (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descripcion TEXT NULL,
    archivo_url VARCHAR(255) NULL,
    imagen_url VARCHAR(255) NULL,
    fecha_publicacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    publicado_por INT NULL,
    FOREIGN KEY (publicado_por) REFERENCES usuario(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: comunicado_destinatario
-- Destinatarios de los comunicados (cursos o estudiantes).
-- ==========================================================
CREATE TABLE comunicado_destinatario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    comunicado_id INT NOT NULL,
    curso_id INT NULL,
    estudiante_id INT NULL,
    FOREIGN KEY (comunicado_id) REFERENCES comunicado(id) ON DELETE CASCADE,
    FOREIGN KEY (curso_id) REFERENCES curso(id) ON DELETE CASCADE,
    FOREIGN KEY (estudiante_id) REFERENCES estudiante(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================================
-- TABLA: auditoria
-- Registra las acciones importantes realizadas por usuarios.
-- ==========================================================
CREATE TABLE auditoria (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    accion VARCHAR(100) NOT NULL,
    tabla_afectada VARCHAR(50),
    registro_id INT,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuario(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
