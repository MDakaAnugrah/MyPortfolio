CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  thumbnail_url VARCHAR(500),
  link_url VARCHAR(500),
  tech_tags VARCHAR(255),
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (title, description, thumbnail_url, link_url, tech_tags, sort_order) VALUES
('e-Depot', 'Container depot management system with JWT auth, reusable component library, and optimized MySQL reporting.', '/thumbnails/edepot.jpg', 'https://example.com', 'React, Express, MySQL, Tailwind', 1),
('e-Purchasing', 'Internal purchasing system with Purchase Invoice module and vendor bank management.', '/thumbnails/epurchasing.jpg', 'https://example.com', 'PHP, jQuery, MySQL', 2),
('OneBox ERP', 'Enterprise resource planning module with rigorous testing pipeline.', '/thumbnails/onebox.jpg', 'https://example.com', 'JavaScript, ERP', 3),
('E-Learning Bakrie', 'Moodle-based e-learning platform for employee onboarding and knowledge testing.', '/thumbnails/elearning.jpg', 'https://example.com', 'Moodle, PHP', 4);
