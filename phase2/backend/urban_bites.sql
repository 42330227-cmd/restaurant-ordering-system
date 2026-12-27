-- Urban Bites | Import from the phpMyAdmin SQL or Import tab.
-- Existing tables and data are preserved. Prices and totals are in cents.
CREATE DATABASE IF NOT EXISTS urban_bites CHARACTER SET utf8mb4;
USE urban_bites;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(254) NOT NULL UNIQUE,
    password_hash VARCHAR(100),
    google_id VARCHAR(255) UNIQUE,
    role VARCHAR(12) NOT NULL DEFAULT 'customer'
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS sessions (
    token CHAR(64) PRIMARY KEY,
    user_id INT NOT NULL,
    expires DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS foods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price INT NOT NULL,
    image VARCHAR(1500) NOT NULL
) ENGINE=InnoDB;

-- Items preserve the food names, quantities and prices at checkout.
-- All four order timestamps use UTC.
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    items JSON NOT NULL,
    total INT NOT NULL,
    placed DATETIME(3) NOT NULL,
    preparing DATETIME(3),
    ready DATETIME(3),
    completed DATETIME(3),
    FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(254) NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME NOT NULL,
        next_attempt DATETIME NOT NULL,
        attempts INT NOT NULL DEFAULT 0,
        sent_at DATETIME NULL,
        INDEX pending (sent_at,next_attempt)
      ) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS welcome_emails (
  id INT AUTO_INCREMENT PRIMARY KEY,
  recipient VARCHAR(254) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  returning_user BOOLEAN NOT NULL,
  next_attempt DATETIME NOT NULL,
  INDEX due (next_attempt)
) ENGINE=InnoDB;
