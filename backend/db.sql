-- Database schema for College Bus Route Management System
DROP DATABASE IF EXISTS college_bus_management;
CREATE DATABASE college_bus_management;
USE college_bus_management;

CREATE TABLE admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE routes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  route_name VARCHAR(100) NOT NULL,
  start_point VARCHAR(100) NOT NULL,
  end_point VARCHAR(100) NOT NULL,
  estimated_time VARCHAR(50) NOT NULL,
  fare DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE buses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bus_number VARCHAR(50) NOT NULL UNIQUE,
  capacity INT NOT NULL DEFAULT 40,
  route_id INT,
  driver_id INT,
  registration_number VARCHAR(100),
  bus_model VARCHAR(100),
  manufacturer VARCHAR(100),
  manufactured_year INT,
  insurance_company VARCHAR(100),
  insurance_policy_number VARCHAR(100),
  insurance_expiry DATE,
  status VARCHAR(30) NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE SET NULL
);

CREATE TABLE bus_stops (
  id INT AUTO_INCREMENT PRIMARY KEY,
  stop_name VARCHAR(120) NOT NULL,
  route_id INT NOT NULL,
  stop_time VARCHAR(50) NOT NULL,
  sequence_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE
);

CREATE TABLE drivers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  license_number VARCHAR(80),
  assigned_bus_id INT,
  role VARCHAR(20) NOT NULL DEFAULT 'driver',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (assigned_bus_id) REFERENCES buses(id) ON DELETE SET NULL
);

CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  class VARCHAR(50),
  contact VARCHAR(50),
  assigned_bus_id INT,
  assigned_stop_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (assigned_bus_id) REFERENCES buses(id) ON DELETE SET NULL,
  FOREIGN KEY (assigned_stop_id) REFERENCES bus_stops(id) ON DELETE SET NULL
);

CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  bus_id INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  status VARCHAR(30) NOT NULL DEFAULT 'pending',
  payment_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE
);

CREATE TABLE assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  bus_id INT NOT NULL,
  driver_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE,
  FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE CASCADE
);

CREATE TABLE trip_status (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bus_id INT NOT NULL,
  driver_id INT NOT NULL,
  route_id INT NOT NULL,
  status VARCHAR(120) NOT NULL,
  trip_date DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE,
  FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE CASCADE,
  FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE
);

-- sample data
INSERT INTO admins (name, email, password, role) VALUES
('System Admin', 'admin@example.com', '$2b$10$HkItAJsQSK.phWmR7M3SQO0VIdddI2.14tld2DwYfQOq0hKIrgw3K', 'admin');

INSERT INTO routes (route_name, start_point, end_point, estimated_time, fare) VALUES
('North Campus Route', 'College Gate', 'North Hostel', '30 mins', 25.00),
('East Campus Route', 'College Gate', 'East Block', '35 mins', 30.00);

INSERT INTO buses (bus_number, capacity, route_id, driver_id, registration_number, bus_model, manufacturer, manufactured_year, insurance_company, insurance_policy_number, insurance_expiry, status) VALUES
('BUS101', 45, 1, NULL, 'KA01-AB1234', 'Volvo 9700', 'Volvo', 2020, 'ABC Insurance', 'POL1234', '2025-12-31', 'active'),
('BUS202', 40, 2, NULL, 'KA02-CD5678', 'Mercedes-Benz Intouro', 'Mercedes-Benz', 2019, 'XYZ Insurance', 'POL5678', '2025-11-30', 'active');

INSERT INTO drivers (name, email, password, phone, license_number, assigned_bus_id) VALUES
('Rahul Kumar', 'driver1@example.com', '$2b$10$5E5Jj0pF8Og1rhpFkbOr7OsnssV2oJ333E4DBjWe6DaaB78nHge2C', '9876543210', 'DL123456', 1);

INSERT INTO students (name, email, password, class, contact, assigned_bus_id) VALUES
('Priya Sharma', 'student1@example.com', '$2b$10$wz33MIF1uhIuZz1aGHo6N.ONj8HfMxYNYAzKEa12hQkGqNZ/BPqPy', 'CS-2A', '9123456780', 1);

INSERT INTO bus_stops (stop_name, route_id, stop_time, sequence_order) VALUES
('College Gate', 1, '08:00 AM', 1),
('North Hostel', 1, '08:30 AM', 2),
('East Block', 2, '08:05 AM', 2);

INSERT INTO payments (student_id, bus_id, amount, status, payment_date) VALUES
(1, 1, 250.00, 'paid', '2025-08-01');

INSERT INTO assignments (student_id, bus_id, driver_id) VALUES
(1, 1, 1);

INSERT INTO trip_status (bus_id, driver_id, route_id, status, trip_date, notes) VALUES
(1, 1, 1, 'on time', '2025-08-01', 'Morning run completed');
