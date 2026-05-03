-- ============================================================
--  Base de datos: usuarios_db  |  Motor: MySQL 8.x
--
--  Cómo ejecutar:
--    mysql -u root -p < database.sql
--  O pegar este contenido directamente en MySQL Workbench.
-- ============================================================

CREATE DATABASE IF NOT EXISTS usuarios_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE usuarios_db;

CREATE TABLE IF NOT EXISTS users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)             NOT NULL,
  email      VARCHAR(150)             NOT NULL UNIQUE,
  password   VARCHAR(255)             NOT NULL,
  role       ENUM('ADMIN','CLIENTE')  NOT NULL DEFAULT 'CLIENTE',
  created_at TIMESTAMP                DEFAULT CURRENT_TIMESTAMP
);

-- ─── Usuario ADMIN de prueba ──────────────────────────────────────────────────
-- Credenciales: admin@correo.com / admin123
INSERT INTO users (name, email, password, role) VALUES (
  'Administrador',
  'admin@correo.com',
  '$2a$10$TROZCT1pomz6V1eFNNuLg.ULGup/moTmRtO0vMPbqvFRS903OLJ2i',
  'ADMIN'
);

-- ─── Si ya ejecutaste el script antes, corre solo este UPDATE ─────────────────
-- UPDATE users
-- SET password = '$2a$10$TROZCT1pomz6V1eFNNuLg.ULGup/moTmRtO0vMPbqvFRS903OLJ2i'
-- WHERE email = 'admin@correo.com';
