CREATE DATABASE IF NOT EXISTS mama_njeri_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE mama_njeri_db;

DROP TABLE IF EXISTS reservations;

CREATE TABLE reservations (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL,
    phone VARCHAR(25) NOT NULL,
    reservation_date DATE NOT NULL,
    guests TINYINT UNSIGNED NOT NULL,
    preferred_meal VARCHAR(80) NULL,
    special_requests TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);