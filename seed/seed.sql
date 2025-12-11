-- DROP DATABASE IF EXISTS dish_search_db;
-- CREATE DATABASE dish_search_db;
-- USE dish_search_db;

DROP DATABASE IF EXISTS sql12811408;
CREATE DATABASE sql12811408;
USE sql12811408;

CREATE TABLE restaurants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL
);

CREATE TABLE menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  restaurant_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  menu_item_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE CASCADE
);

INSERT INTO restaurants (name, city) VALUES
('Hyderabadi Spice House', 'Hyderabad'),
('Paradise Biryani', 'Hyderabad'),
('Behrouz', 'Bangalore'),
('Biryani By Kilo', 'Mumbai'),
('The Royal Biryani', 'Delhi'),
('Masala Express', 'Chennai'),
('Bombay Biryani Co', 'Mumbai'),
('Spice Junction', 'Pune'),
('Kolkata Biryani Corner', 'Kolkata'),
('Biryani Point', 'Lucknow');

INSERT INTO menu_items (restaurant_id, name, price) VALUES
(1, 'Chicken Biryani', 220.00),
(1, 'Veg Biryani', 150.00),
(1, 'Mutton Biryani', 300.00),
(2, 'Chicken Biryani', 270.00),
(2, 'Egg Biryani', 180.00),
(3, 'Chicken Dum Biryani', 250.00),
(3, 'Paneer Biryani', 200.00),
(4, 'Chicken Biryani', 240.00),
(4, 'Hyderabadi Mutton Biryani', 320.00),
(5, 'Royal Chicken Biryani', 260.00),
(5, 'Veg Biryani', 160.00),
(6, 'Chicken Biryani', 210.00),
(6, 'Seafood Biryani', 350.00),
(7, 'Bombay Chicken Biryani', 230.00),
(7, 'Bombay Veg Biryani', 155.00),
(8, 'Spicy Chicken Biryani', 225.00),
(8, 'Spicy Mutton Biryani', 305.00),
(9, 'Kolkata Biryani', 200.00),
(9, 'Kolkata Veg Biryani', 140.00),
(10, 'Lucknowi Biryani', 245.00),
(10, 'Lucknowi Veg Biryani', 150.00);

-- Now insert orders for menu_item ids 1..21 (we have 21 items)
-- We'll replicate many rows using multiple VALUES lists.

-- menu_item_id 1 (40 orders)
INSERT INTO orders (menu_item_id) VALUES
(1),(1),(1),(1),(1),(1),(1),(1),(1),(1),
(1),(1),(1),(1),(1),(1),(1),(1),(1),(1),
(1),(1),(1),(1),(1),(1),(1),(1),(1),(1),
(1),(1),(1),(1),(1),(1),(1),(1),(1),(1);

-- id 2 (10 orders)
INSERT INTO orders (menu_item_id) VALUES
(2),(2),(2),(2),(2),(2),(2),(2),(2),(2);

-- id 3 (5 orders)
INSERT INTO orders (menu_item_id) VALUES
(3),(3),(3),(3),(3);

-- id 4 (30 orders)
INSERT INTO orders (menu_item_id) VALUES
(4),(4),(4),(4),(4),(4),(4),(4),(4),(4),
(4),(4),(4),(4),(4),(4),(4),(4),(4),(4),
(4),(4),(4),(4),(4),(4),(4),(4),(4),(4);

-- id 5 (8 orders)
INSERT INTO orders (menu_item_id) VALUES
(5),(5),(5),(5),(5),(5),(5),(5);

-- id 6 (18 orders)
INSERT INTO orders (menu_item_id) VALUES
(6),(6),(6),(6),(6),(6),(6),(6),(6),(6),
(6),(6),(6),(6),(6),(6),(6),(6);

-- id 7 (6 orders)
INSERT INTO orders (menu_item_id) VALUES
(7),(7),(7),(7),(7),(7);

-- id 8 (15)
INSERT INTO orders (menu_item_id) VALUES
(8),(8),(8),(8),(8),(8),(8),(8),(8),(8),
(8),(8),(8),(8),(8);

-- id 9 (3)
INSERT INTO orders (menu_item_id) VALUES
(9),(9),(9);

-- id 10 (12)
INSERT INTO orders (menu_item_id) VALUES
(10),(10),(10),(10),(10),(10),(10),(10),(10),(10),(10),(10);

-- id 11 (7)
INSERT INTO orders (menu_item_id) VALUES
(11),(11),(11),(11),(11),(11),(11);

-- id 12 (9)
INSERT INTO orders (menu_item_id) VALUES
(12),(12),(12),(12),(12),(12),(12),(12),(12);

-- id 13 (2)
INSERT INTO orders (menu_item_id) VALUES
(13),(13);

-- id 14 (5)
INSERT INTO orders (menu_item_id) VALUES
(14),(14),(14),(14),(14);

-- id 15 (4)
INSERT INTO orders (menu_item_id) VALUES
(15),(15),(15),(15);

-- id 16 (6)
INSERT INTO orders (menu_item_id) VALUES
(16),(16),(16),(16),(16),(16);

-- id 17 (3)
INSERT INTO orders (menu_item_id) VALUES
(17),(17),(17);

-- id 18 (8)
INSERT INTO orders (menu_item_id) VALUES
(18),(18),(18),(18),(18),(18),(18),(18);

-- id 19 (2)
INSERT INTO orders (menu_item_id) VALUES
(19),(19);

-- id 20 (5)
INSERT INTO orders (menu_item_id) VALUES
(20),(20),(20),(20),(20);

-- done
