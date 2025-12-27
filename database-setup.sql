-- Create database
CREATE DATABASE IF NOT EXISTS opd_db;
USE opd_db;

-- Insert sample doctors for testing
INSERT INTO doctors (name, specialization) VALUES 
('Dr. Rajesh Kumar', 'General Physician'),
('Dr. Priya Sharma', 'Cardiologist'),
('Dr. Amit Patel', 'Pediatrician'),
('Dr. Sneha Reddy', 'Dermatologist');

-- Note: Tables will be auto-created by JPA with hibernate.ddl-auto=update

-- To reset database (for development)
-- DROP DATABASE opd_db;
