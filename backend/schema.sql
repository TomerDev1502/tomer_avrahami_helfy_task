CREATE DATABASE IF NOT EXISTS helfy_task;
USE helfy_task;

CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  priority ENUM('low', 'medium', 'high') DEFAULT 'medium'
);
