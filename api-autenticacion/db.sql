CREATE DATABASE api_auth;
USE api_auth;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol enum('aprendiz','admin') NOT NULL DEFAULT 'aprendiz',
);
