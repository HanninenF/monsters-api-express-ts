CREATE DATABASE IF NOT EXISTS monsters_db
DEFAULT CHARACTER SET utf8mb4;
USE monsters_db;

DROP TABLE IF EXISTS monsters;

CREATE TABLE monsters(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    age INT NOT NULL,
    weapon VARCHAR(50)
);

INSERT INTO monsters(name, age, weapon)VALUES
('olof', 18, NULL),
('ken', 98374, NULL),
('perra', 43, 'kastardöd')
('Jolin', 32, 'Jolledöden');