-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1:3306
-- Tiempo de generación: 11-08-2025 a las 00:40:03
-- Versión del servidor: 9.1.0
-- Versión de PHP: 8.3.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `escuela`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `asignatura`
--

DROP TABLE IF EXISTS `asignatura`;
CREATE TABLE IF NOT EXISTS `asignatura` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `asignatura`
--

INSERT INTO `asignatura` (`id`, `nombre`, `descripcion`) VALUES
(1, 'Matemáticas', 'Estudio de números, álgebra, geometría y cálculo.'),
(2, 'Química', 'Ciencia que estudia la composición y propiedades de la materia.'),
(3, 'Física', 'Ciencia que analiza el comportamiento del universo.'),
(4, 'Literatura', 'Estudio de obras literarias y sus autores.'),
(5, 'Historia', 'Estudio de eventos y procesos históricos.'),
(6, 'Biología', 'Ciencia que estudia los seres vivos y su entorno.'),
(8, 'Lenguaje', 'Asignatura de lenguaje primaria.');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `asistencias`
--

DROP TABLE IF EXISTS `asistencias`;
CREATE TABLE IF NOT EXISTS `asistencias` (
  `id` int NOT NULL AUTO_INCREMENT,
  `estudiante_id` int NOT NULL,
  `fecha` date NOT NULL,
  `estado` enum('presente','ausente','licencia') DEFAULT 'presente',
  PRIMARY KEY (`id`),
  KEY `estudiante_id` (`estudiante_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `auditoria`
--

DROP TABLE IF EXISTS `auditoria`;
CREATE TABLE IF NOT EXISTS `auditoria` (
  `id` int NOT NULL AUTO_INCREMENT,
  `usuario_id` int NOT NULL,
  `accion` varchar(100) NOT NULL,
  `tabla_afectada` varchar(50) DEFAULT NULL,
  `registro_id` int DEFAULT NULL,
  `fecha` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `usuario_id` (`usuario_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `comunicado`
--

DROP TABLE IF EXISTS `comunicado`;
CREATE TABLE IF NOT EXISTS `comunicado` (
  `id` int NOT NULL AUTO_INCREMENT,
  `titulo` varchar(150) NOT NULL,
  `descripcion` text,
  `archivo_url` varchar(255) DEFAULT NULL,
  `imagen_url` varchar(255) DEFAULT NULL,
  `fecha_publicacion` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `publicado_por` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `publicado_por` (`publicado_por`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `comunicado_destinatario`
--

DROP TABLE IF EXISTS `comunicado_destinatario`;
CREATE TABLE IF NOT EXISTS `comunicado_destinatario` (
  `id` int NOT NULL AUTO_INCREMENT,
  `comunicado_id` int NOT NULL,
  `curso_id` int DEFAULT NULL,
  `estudiante_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `comunicado_id` (`comunicado_id`),
  KEY `curso_id` (`curso_id`),
  KEY `estudiante_id` (`estudiante_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `curso`
--

DROP TABLE IF EXISTS `curso`;
CREATE TABLE IF NOT EXISTS `curso` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) DEFAULT NULL,
  `descripcion` text,
  `nivel` enum('Inicial','Primario','Secundario') NOT NULL,
  `paralelo` enum('A','B','C','D','E') NOT NULL,
  `turno` enum('Mañana','Tarde','Noche') CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `curso`
--

INSERT INTO `curso` (`id`, `nombre`, `descripcion`, `nivel`, `paralelo`, `turno`) VALUES
(1, 'Primero', 'Primero de secundaria.', 'Secundario', 'A', 'Noche'),
(2, 'Segundo', 'Segundo de primaria', 'Inicial', 'A', 'Mañana'),
(3, 'Tercero', 'Tercero de primaria', 'Inicial', 'A', 'Mañana'),
(4, 'Cuarto', 'Cuarto de secundaria', 'Inicial', 'A', 'Mañana'),
(5, 'Quinto', 'Quinto de primaria.', 'Inicial', 'A', 'Mañana'),
(6, 'Sexto', 'Sexto de primaria.', 'Inicial', 'A', 'Mañana'),
(7, 'Primero', 'Primero de primaria.', 'Inicial', 'A', 'Mañana'),
(12, 'Segundo', 'Segundo de secundaria.', 'Inicial', 'A', 'Mañana'),
(13, 'Primero', 'Primero de secundaria', 'Inicial', 'A', 'Mañana'),
(14, 'Quinto', 'Quinto de secundaria', 'Inicial', 'A', 'Mañana'),
(16, 'Sexto', 'Sexto de primaria', 'Inicial', 'A', 'Mañana'),
(17, 'Cuarto', 'Cuarto de primaria', 'Primario', 'B', 'Tarde');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `curso_asignaturas`
--

DROP TABLE IF EXISTS `curso_asignaturas`;
CREATE TABLE IF NOT EXISTS `curso_asignaturas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `curso_id` int NOT NULL,
  `asignatura_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `curso_id` (`curso_id`,`asignatura_id`),
  KEY `asignatura_id` (`asignatura_id`)
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `curso_asignaturas`
--

INSERT INTO `curso_asignaturas` (`id`, `curso_id`, `asignatura_id`) VALUES
(32, 1, 3),
(33, 1, 4),
(34, 1, 5),
(35, 1, 6),
(25, 7, 4),
(24, 7, 5),
(23, 7, 6),
(22, 7, 8),
(1, 14, 2),
(2, 14, 3),
(3, 14, 5),
(13, 16, 1),
(14, 16, 2),
(15, 16, 3),
(16, 16, 4),
(17, 16, 5),
(18, 17, 1),
(19, 17, 2),
(20, 17, 3),
(21, 17, 4);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `estudiante`
--

DROP TABLE IF EXISTS `estudiante`;
CREATE TABLE IF NOT EXISTS `estudiante` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `apellido_paterno` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `apellido_materno` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CI` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `fecha_nacimiento` date NOT NULL,
  `genero` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `direccion` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `telefono` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `photo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `curso_id` int NOT NULL,
  `usuario_id` int DEFAULT NULL,
  `modalidad_id` int NOT NULL,
  `estado` enum('activo','inactivo') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'activo',
  `fecha_creacion` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `CI` (`CI`),
  UNIQUE KEY `email` (`email`),
  KEY `curso_id` (`curso_id`),
  KEY `usuario_id` (`usuario_id`),
  KEY `modalidad_id` (`modalidad_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `estudiante`
--

INSERT INTO `estudiante` (`id`, `nombre`, `apellido_paterno`, `apellido_materno`, `CI`, `email`, `fecha_nacimiento`, `genero`, `direccion`, `telefono`, `photo`, `curso_id`, `usuario_id`, `modalidad_id`, `estado`, `fecha_creacion`) VALUES
(3, 'PONCIANO', 'BONILLA', 'CARVAJAL', '356789457', 'alexanderbonillacarvajal1@gmail.com', '2008-11-23', 'Masculino', 'hdsugdssxsaxaaa', '78985689', 'jhjkhjhhknkhhjhjhj', 3, 6, 1, 'activo', '2025-08-01 23:44:16'),
(4, 'PONCIANO', 'BONILLA', 'CATARI', '3567891', 'alexanderbonillacarvajal4@gmail.com', '2008-11-23', 'Masculino', 'hdsugdssxsaxaaagjhkjkk', '78985689', 'jhjkhjhhknk', 4, 6, 1, 'activo', '2025-08-01 23:49:36'),
(6, 'PONCIANO', 'BONILLA', 'BONILLA', '356789454', 'poncibonilla@gmail.com', '1979-11-23', 'Masculino', 'hdsugdssxsaxaaa', '78985689', 'jhjkhjhhknk', 5, 5, 1, 'activo', '2025-08-01 23:53:27'),
(10, 'EDWARD', 'BONILLA', 'CARVAJAL', '35678912', 'alexanderbonillacarvajal22@gmail.com', '2008-11-23', 'Masculino', 'hdsugdssxsaxaaa', '7898563', 'jhjkhjhhknk', 4, 6, 1, 'activo', '2025-08-02 00:01:21');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `estudiante_curso`
--

DROP TABLE IF EXISTS `estudiante_curso`;
CREATE TABLE IF NOT EXISTS `estudiante_curso` (
  `id` int NOT NULL AUTO_INCREMENT,
  `estudiante_id` int NOT NULL,
  `curso_id` int NOT NULL,
  `fecha_inscripcion` date DEFAULT (curdate()),
  `estado` enum('activo','finalizado','retirado') DEFAULT 'activo',
  PRIMARY KEY (`id`),
  KEY `estudiante_id` (`estudiante_id`),
  KEY `curso_id` (`curso_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `evaluaciones`
--

DROP TABLE IF EXISTS `evaluaciones`;
CREATE TABLE IF NOT EXISTS `evaluaciones` (
  `id` int NOT NULL AUTO_INCREMENT,
  `asignatura_id` int NOT NULL,
  `periodo_id` int NOT NULL,
  `tipo_evaluacion_id` int NOT NULL,
  `descripcion` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `fecha_evaluacion` date NOT NULL,
  PRIMARY KEY (`id`),
  KEY `asignatura_id` (`asignatura_id`),
  KEY `periodo_id` (`periodo_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `gestion_academica`
--

DROP TABLE IF EXISTS `gestion_academica`;
CREATE TABLE IF NOT EXISTS `gestion_academica` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(20) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `gestion_academica`
--

INSERT INTO `gestion_academica` (`id`, `nombre`, `fecha_inicio`, `fecha_fin`) VALUES
(1, '2025', '2025-02-02', '2025-12-31'),
(3, '2026', '2026-02-01', '2026-12-31');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `modalidad_estudiante`
--

DROP TABLE IF EXISTS `modalidad_estudiante`;
CREATE TABLE IF NOT EXISTS `modalidad_estudiante` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `modalidad_estudiante`
--

INSERT INTO `modalidad_estudiante` (`id`, `nombre`, `descripcion`) VALUES
(1, 'Primer Trimestre', 'Primer Trimestre');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `notas`
--

DROP TABLE IF EXISTS `notas`;
CREATE TABLE IF NOT EXISTS `notas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `evaluacion_id` int NOT NULL,
  `estudiante_id` int NOT NULL,
  `nota` decimal(5,2) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `evaluacion_id` (`evaluacion_id`),
  KEY `estudiante_id` (`estudiante_id`)
) ;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `periodo_academico`
--

DROP TABLE IF EXISTS `periodo_academico`;
CREATE TABLE IF NOT EXISTS `periodo_academico` (
  `id` int NOT NULL AUTO_INCREMENT,
  `gestion_id` int NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date NOT NULL,
  PRIMARY KEY (`id`),
  KEY `gestion_id` (`gestion_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `periodo_academico`
--

INSERT INTO `periodo_academico` (`id`, `gestion_id`, `nombre`, `fecha_inicio`, `fecha_fin`) VALUES
(1, 1, 'Primer Trimestre', '2025-02-12', '2025-05-20'),
(2, 1, 'Segundo Trimentre', '2025-05-22', '2025-08-09'),
(3, 1, 'Tercer Trimentre', '2025-08-12', '2025-12-31'),
(4, 3, 'Primer Trimestre', '2026-02-02', '2026-05-28'),
(5, 1, 'Cuarto Trimestre', '2025-05-12', '2025-08-25');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `permisos`
--

DROP TABLE IF EXISTS `permisos`;
CREATE TABLE IF NOT EXISTS `permisos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `descripcion` text,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `permisos`
--

INSERT INTO `permisos` (`id`, `nombre`, `descripcion`) VALUES
(1, 'ver_estudiantes', 'Permite visualizar la lista de estudiantes disponibles en el sistema'),
(2, 'crear_estudiantes', 'Permite la creación de estudiantes disponibles en el sistema'),
(3, 'editar_estudiantes', 'Permite la edición de estudiantes disponibles en el sistema'),
(4, 'eliminar_estudiantes', 'jshdjsjkSHJKSNKSNKNSKKSNS'),
(5, 'ver_cursos', NULL),
(6, 'crear_cursos', NULL),
(7, 'editar_cursos', NULL),
(8, 'eliminar_cursos', NULL),
(9, 'ver_profesores', NULL),
(10, 'crear_profesores', NULL),
(11, 'editar_profesores', NULL),
(12, 'eliminar_profesores', NULL),
(13, 'ver_permisos', 'Permite visualizar la lista de permisos disponibles en el sistema'),
(14, 'crear_permisos', 'Permite crear nuevos permisos en el sistema'),
(15, 'editar_permisos', 'Permite modificar los permisos existentes'),
(16, 'eliminar_permisos', 'Permite eliminar permisos del sistema');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `profesor`
--

DROP TABLE IF EXISTS `profesor`;
CREATE TABLE IF NOT EXISTS `profesor` (
  `id` int NOT NULL AUTO_INCREMENT,
  `CI` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `usuario_id` int NOT NULL,
  `fecha_registro` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `CI` (`CI`),
  KEY `usuario_id` (`usuario_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `profesor`
--

INSERT INTO `profesor` (`id`, `CI`, `usuario_id`, `fecha_registro`) VALUES
(1, '3567891', 5, '2025-08-03 18:59:01'),
(2, '35678945', 3, '2025-08-03 19:59:56'),
(4, '356789121', 4, '2025-08-03 20:18:55'),
(7, '3567894', 10, '2025-08-04 11:07:44');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `profesor_asignatura`
--

DROP TABLE IF EXISTS `profesor_asignatura`;
CREATE TABLE IF NOT EXISTS `profesor_asignatura` (
  `id` int NOT NULL AUTO_INCREMENT,
  `usuario_id` int NOT NULL,
  `asignatura_id` int NOT NULL,
  `curso_id` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `profesor_id` (`usuario_id`),
  KEY `asignatura_id` (`asignatura_id`),
  KEY `curso_id` (`curso_id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `profesor_asignatura`
--

INSERT INTO `profesor_asignatura` (`id`, `usuario_id`, `asignatura_id`, `curso_id`) VALUES
(1, 3, 1, 1),
(2, 3, 2, 2),
(3, 3, 3, 6),
(4, 5, 1, 1),
(6, 10, 3, 5);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `roles`
--

DROP TABLE IF EXISTS `roles`;
CREATE TABLE IF NOT EXISTS `roles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `descripcion` text,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `roles`
--

INSERT INTO `roles` (`id`, `nombre`, `descripcion`) VALUES
(1, 'Admin', 'Rol de Administrador'),
(2, 'Profesor', 'Rol de Profesor'),
(3, 'Estudiante', 'Rol de Estudiante'),
(4, 'Secretaria', 'Rol de Secretaria'),
(6, 'Contadora', 'Rol de Contadora');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `rol_permisos`
--

DROP TABLE IF EXISTS `rol_permisos`;
CREATE TABLE IF NOT EXISTS `rol_permisos` (
  `rol_id` int NOT NULL,
  `permiso_id` int NOT NULL,
  PRIMARY KEY (`rol_id`,`permiso_id`),
  KEY `permiso_id` (`permiso_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `rol_permisos`
--

INSERT INTO `rol_permisos` (`rol_id`, `permiso_id`) VALUES
(1, 1),
(1, 2),
(1, 3),
(1, 4),
(1, 5),
(1, 6),
(1, 7),
(1, 8),
(1, 9),
(1, 10),
(1, 11),
(1, 12),
(1, 13),
(1, 14),
(1, 15),
(1, 16);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tipo_evaluacion`
--

DROP TABLE IF EXISTS `tipo_evaluacion`;
CREATE TABLE IF NOT EXISTS `tipo_evaluacion` (
  `id` int NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nombre` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `descripcion` text COLLATE utf8mb4_unicode_ci,
  `nota_examen` decimal(5,2) NOT NULL,
  `fecha_examen` date NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `tipo_evaluacion`
--

INSERT INTO `tipo_evaluacion` (`id`, `codigo`, `nombre`, `descripcion`, `nota_examen`, `fecha_examen`, `created_at`) VALUES
(1, 'Ex1', 'Examen 1', 'Examen 1 primer pacial', 44.00, '2025-02-10', '2025-08-10 22:09:16'),
(2, 'Ex2', 'Examen 2', 'Examen 2 primer pacial', 10.00, '2025-03-10', '2025-08-10 22:45:01');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
CREATE TABLE IF NOT EXISTS `usuarios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `direccion` text,
  `foto_perfil` varchar(255) DEFAULT NULL,
  `rol_id` int NOT NULL,
  `estado` varchar(20) NOT NULL DEFAULT 'activo',
  `fecha_registro` datetime DEFAULT CURRENT_TIMESTAMP,
  `ultima_sesion` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `rol_id` (`rol_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `email`, `password`, `telefono`, `direccion`, `foto_perfil`, `rol_id`, `estado`, `fecha_registro`, `ultima_sesion`) VALUES
(1, 'Maria Lopez', 'maria@example.com', '$2b$10$0/GD.DYEDAzPK/fjhyYIJOy4VHK/4pQp35sz0WiFfhFvSVEqJAV0O', '6549873214', 'Av. Central 456', 'https://example.com/foto.png', 1, 'activo', '2025-07-01 23:32:11', '2025-08-10 20:22:14'),
(2, 'Juan Carlos Mancilla', 'juan@example.com', '$2b$10$t6ehgWyub/iUVfzxTXyzm.J7ydiUzSuW4/jgYIPOAHwlV7tG3hH5K', '789456123', 'Calle Falsa 123', 'perfil1.jpg', 1, 'activo', '2025-07-02 23:11:28', '2025-07-22 22:58:04'),
(3, 'Juan Pérez Cardenas', 'juanperez@example.com', '$2b$10$fBQjNlrjS8TYfYcu.Kb17eJOwU4zhDUJc5vr1gPOZDf6XAFJi3rmK', '12345678', 'Calle Falsa 123', 'url_o_base64', 3, 'activo', '2025-07-03 21:50:44', '2025-07-05 20:01:40'),
(4, 'Juan Pérez Actualizado', 'juanp@example.com', '$2b$10$RmPaFGVkvY27c9U0lpkxHu72M2LcumVb29jYqF7d2VknWV4n0fH0y', '98765432', 'Nueva dirección 456', 'nueva_url_o_base64', 4, 'activo', '2025-07-03 21:54:28', '2025-07-05 12:26:06'),
(5, 'PONCIANO BONILLA', 'ponciano@example.com', '$2b$10$DfU1x5LMaPJ5xxuXWRCE4u7KjQlWTGxJVe9j6VP5b9taH.Vom7.m6', '72890786', 'Tarija esq. Santillan', 'SIN FOTO', 2, 'activo', '2025-07-07 20:47:45', '2025-08-10 19:53:28'),
(6, 'Edward Bonilla', 'edward@example.com', '$2b$10$nsXzWrJ39kaSqDnO.266fulOvPB10eLijsibw2Lr/cGqsLFOiRWVi', '78985689', 'Tarija esq. Santillan', 'SIN FOTO', 3, 'activo', '2025-07-07 22:58:29', NULL),
(9, 'Edward Bonilla Cardenas', 'edwardac@example.com', '$2b$10$WUx2q7fUMUF0OiM/ROa/JehIN46KvKgYqFGr114oBoFp7y/1bVBPW', '78985689', 'Tarija esq. Santillan', 'Sin Foto', 3, 'activo', '2025-07-10 22:06:24', '2025-07-11 20:10:50'),
(10, 'Ademar Solis', 'ademar@example.com', '$2b$10$k1jmP0jcCAogL08akzcWoOpyfwOMSsHrWJKnHcsHDXOzcI6P8nP5e', '75623589', 'Sucre Bolivia', 'sgajgxajgajajsaj', 2, 'inactivo', '2025-08-04 11:04:52', '2025-08-04 11:05:36');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario_permisos`
--

DROP TABLE IF EXISTS `usuario_permisos`;
CREATE TABLE IF NOT EXISTS `usuario_permisos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `usuario_id` int NOT NULL,
  `permiso_id` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `usuario_id` (`usuario_id`),
  KEY `permiso_id` (`permiso_id`)
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `usuario_permisos`
--

INSERT INTO `usuario_permisos` (`id`, `usuario_id`, `permiso_id`) VALUES
(1, 2, 1),
(2, 1, 1),
(3, 2, 2),
(4, 1, 2),
(5, 2, 3),
(6, 1, 3),
(7, 2, 4),
(8, 1, 4),
(9, 2, 5),
(10, 1, 5),
(11, 2, 6),
(12, 1, 6),
(13, 2, 7),
(14, 1, 7),
(15, 2, 8),
(16, 1, 8),
(17, 2, 9),
(18, 1, 9),
(19, 2, 10),
(20, 1, 10),
(21, 2, 11),
(22, 1, 11),
(23, 2, 12),
(24, 1, 12),
(25, 2, 13),
(26, 1, 13),
(27, 2, 14),
(28, 1, 14),
(29, 2, 15),
(30, 1, 15),
(31, 2, 16),
(32, 1, 16),
(33, 3, 1),
(34, 3, 2);

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `curso_asignaturas`
--
ALTER TABLE `curso_asignaturas`
  ADD CONSTRAINT `curso_asignaturas_ibfk_1` FOREIGN KEY (`curso_id`) REFERENCES `curso` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `curso_asignaturas_ibfk_2` FOREIGN KEY (`asignatura_id`) REFERENCES `asignatura` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `estudiante`
--
ALTER TABLE `estudiante`
  ADD CONSTRAINT `estudiante_ibfk_1` FOREIGN KEY (`curso_id`) REFERENCES `curso` (`id`),
  ADD CONSTRAINT `estudiante_ibfk_2` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`),
  ADD CONSTRAINT `estudiante_ibfk_3` FOREIGN KEY (`modalidad_id`) REFERENCES `modalidad_estudiante` (`id`);

--
-- Filtros para la tabla `evaluaciones`
--
ALTER TABLE `evaluaciones`
  ADD CONSTRAINT `evaluaciones_ibfk_1` FOREIGN KEY (`asignatura_id`) REFERENCES `asignatura` (`id`),
  ADD CONSTRAINT `evaluaciones_ibfk_2` FOREIGN KEY (`periodo_id`) REFERENCES `periodo_academico` (`id`);

--
-- Filtros para la tabla `notas`
--
ALTER TABLE `notas`
  ADD CONSTRAINT `notas_ibfk_1` FOREIGN KEY (`evaluacion_id`) REFERENCES `evaluaciones` (`id`),
  ADD CONSTRAINT `notas_ibfk_2` FOREIGN KEY (`estudiante_id`) REFERENCES `estudiante` (`id`);

--
-- Filtros para la tabla `profesor`
--
ALTER TABLE `profesor`
  ADD CONSTRAINT `profesor_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
