
USE evc_ward;

INSERT INTO users (name, email, password_hash, role)
VALUES
('Demo User', 'user@evcward.com', '$2a$10$demoHash', 'USER'),
('Admin User', 'admin@evcward.com', '$2a$10$adminHash', 'ADMIN');

INSERT INTO stations (name, latitude, longitude, address, city, available_ports, connector_type, price_per_kwh, open_24_7)
VALUES
('EVC Ward Central Hub', 28.6139, 77.2090, 'Connaught Place', 'New Delhi', 6, 'CCS2', 12.50, TRUE),
('GreenCharge Mall Station', 19.0760, 72.8777, 'Bandra West', 'Mumbai', 4, 'Type2', 10.00, TRUE),
('Highway FastCharge NH-44', 13.0827, 80.2707, 'Near Toll Plaza', 'Chennai', 8, 'GB/T', 14.00, TRUE);
