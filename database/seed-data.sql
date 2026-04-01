-- Sample Data for Development and Testing
-- Shakeel Traders ERP - Version 1.2

-- ============================================
-- USERS
-- ============================================

-- Order Bookers
INSERT INTO users (full_name, username, password_hash, role, contact, status) VALUES
('Ahmed Ali', 'ahmed.ali', '$2a$10$rKZLvXZnN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8q', 'order_booker', '+92 300 1111111', 'active'),
('Hassan Khan', 'hassan.khan', '$2a$10$rKZLvXZnN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8q', 'order_booker', '+92 301 2222222', 'active'),
('Bilal Raza', 'bilal.raza', '$2a$10$rKZLvXZnN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8q', 'order_booker', '+92 302 3333333', 'active'),
('Usman Tariq', 'usman.tariq', '$2a$10$rKZLvXZnN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8q', 'order_booker', '+92 303 4444444', 'active');

-- Salesmen
INSERT INTO users (full_name, username, password_hash, role, contact, status) VALUES
('Imran Saleem', 'imran.saleem', '$2a$10$rKZLvXZnN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8q', 'salesman', '+92 304 5555555', 'active'),
('Kamran Iqbal', 'kamran.iqbal', '$2a$10$rKZLvXZnN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8q', 'salesman', '+92 305 6666666', 'active'),
('Nadeem Abbas', 'nadeem.abbas', '$2a$10$rKZLvXZnN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8q', 'salesman', '+92 306 7777777', 'active');

-- Delivery Men
INSERT INTO delivery_men (full_name, contact, status) VALUES
('Rashid Ali', '+92 307 8888888', 'active'),
('Zahid Khan', '+92 308 9999999', 'active');

-- ============================================
-- ROUTES
-- ============================================

INSERT INTO routes (route_name, description, status) VALUES
('Gulberg Route', 'Covers Gulberg I, II, III areas', 'active'),
('Model Town Route', 'Model Town and surrounding areas', 'active'),
('Johar Town Route', 'Johar Town Phase 1 and 2', 'active'),
('DHA Route', 'DHA Phase 1 to 5', 'active'),
('Cantt Route', 'Cantonment area', 'active');

-- ============================================
-- SHOPS
-- ============================================

INSERT INTO shops (shop_name, owner_name, contact, address, route_id, shop_type, 
                   price_edit_enabled, price_edit_min_percent, price_edit_max_percent, 
                   current_balance, advance_balance, status) VALUES
('Al-Madina Store', 'Tariq Mahmood', '+92 300 1111111', '123 Main Street, Gulberg', 1, 'retail', TRUE, 0, 10, 15500, 0, 'active'),
('Bismillah Traders', 'Asif Ali', '+92 301 2222222', '456 Market Road, Model Town', 2, 'wholesale', TRUE, 0, 15, 28300, 5000, 'active'),
('Rehman Store', 'Abdul Rehman', '+92 302 3333333', '789 Plaza, Johar Town', 3, 'retail', FALSE, 0, 0, 8500, 0, 'active'),
('Pak Mart', 'Shahid Malik', '+92 303 4444444', '321 Center, DHA Phase 2', 4, 'wholesale', TRUE, 0, 12, 45000, 10000, 'active'),
('City Store', 'Faisal Ahmed', '+92 304 5555555', '654 Street, Cantt', 5, 'retail', TRUE, 0, 8, 12000, 0, 'active');

-- ============================================
-- PRODUCTS
-- ============================================

INSERT INTO products (sku_code, product_name, brand, units_per_carton, retail_price, 
                      wholesale_price, low_stock_threshold, current_stock_cartons, 
                      current_stock_loose, status) VALUES
('SKU001', 'Coca Cola 1.5L', 'Coca Cola', 24, 120, 110, 10, 150, 3600, 'active'),
('SKU002', 'Pepsi 1.5L', 'PepsiCo', 24, 120, 110, 10, 120, 2880, 'active'),
('SKU003', 'Sprite 1.5L', 'Coca Cola', 24, 120, 110, 10, 8, 192, 'active'),
('SKU004', 'Fanta 1.5L', 'Coca Cola', 24, 120, 110, 10, 95, 2280, 'active'),
('SKU005', '7UP 1.5L', 'PepsiCo', 24, 120, 110, 10, 110, 2640, 'active'),
('SKU006', 'Coca Cola 500ml', 'Coca Cola', 24, 50, 45, 15, 200, 4800, 'active'),
('SKU007', 'Pepsi 500ml', 'PepsiCo', 24, 50, 45, 15, 180, 4320, 'active'),
('SKU008', 'Mountain Dew 1.5L', 'PepsiCo', 24, 120, 110, 10, 75, 1800, 'active'),
('SKU009', 'Mirinda 1.5L', 'PepsiCo', 24, 120, 110, 10, 85, 2040, 'active'),
('SKU010', 'Sting Energy 250ml', 'PepsiCo', 24, 80, 75, 20, 5, 120, 'active');


-- ============================================
-- SUPPLIERS
-- ============================================

INSERT INTO suppliers (supplier_name, contact_person, phone, email, address, 
                       current_advance_balance, status) VALUES
('CBL (Coca Cola Beverages)', 'Salman Ahmed', '+92 300 5555555', 'salman@cbl.com', 
 'Industrial Area, Lahore', 125000, 'active'),
('PepsiCo Pakistan', 'Imran Malik', '+92 301 6666666', 'imran@pepsico.pk', 
 'Factory Area, Lahore', 100000, 'active'),
('Nestle Pakistan', 'Ali Hassan', '+92 302 7777777', 'ali@nestle.pk', 
 'Main Boulevard, Lahore', 75000, 'active');

-- ============================================
-- ROUTE ASSIGNMENTS (Today's assignments)
-- ============================================

INSERT INTO route_assignments (assignment_date, order_booker_id, route_id, status, created_by) VALUES
(CURDATE(), 2, 1, 'active', 1),  -- Ahmed Ali -> Gulberg
(CURDATE(), 2, 4, 'active', 1),  -- Ahmed Ali -> DHA
(CURDATE(), 3, 2, 'active', 1),  -- Hassan Khan -> Model Town
(CURDATE(), 4, 3, 'active', 1),  -- Bilal Raza -> Johar Town
(CURDATE(), 5, 5, 'active', 1);  -- Usman Tariq -> Cantt

-- ============================================
-- SAMPLE ORDERS (Pending)
-- ============================================

-- Order 1
INSERT INTO orders (order_number, order_booker_id, shop_id, route_id, order_date, 
                    total_value, status, created_at) VALUES
('ORD-1001', 2, 1, 1, CURDATE(), 23040, 'pending', NOW() - INTERVAL 2 HOUR);

INSERT INTO order_items (order_id, product_id, ordered_cartons, ordered_loose, 
                         final_cartons, final_loose, unit_price, line_total) VALUES
(1, 1, 5, 0, 5, 0, 2880, 14400),  -- Coca Cola 1.5L: 5 cartons
(1, 2, 3, 0, 3, 0, 2880, 8640);   -- Pepsi 1.5L: 3 cartons

-- Order 2
INSERT INTO orders (order_number, order_booker_id, shop_id, route_id, order_date, 
                    total_value, status, created_at) VALUES
('ORD-1002', 3, 2, 2, CURDATE(), 37440, 'pending', NOW() - INTERVAL 3 HOUR);

INSERT INTO order_items (order_id, product_id, ordered_cartons, ordered_loose, 
                         final_cartons, final_loose, unit_price, line_total) VALUES
(2, 1, 8, 0, 8, 0, 2640, 21120),  -- Coca Cola 1.5L: 8 cartons (wholesale)
(2, 4, 6, 0, 6, 0, 2640, 15840),  -- Fanta 1.5L: 6 cartons (wholesale)
(2, 6, 1, 12, 1, 12, 45, 540);    -- Coca Cola 500ml: 1 carton + 12 loose

-- ============================================
-- SAMPLE BILLS (Some with outstanding)
-- ============================================

-- Bill 1 - Partial payment
INSERT INTO bills (bill_number, bill_type, shop_id, order_id, bill_date, 
                   gross_amount, advance_deducted, net_amount, paid_amount, 
                   outstanding_amount, payment_status, created_by) VALUES
('BILL-2501', 'order_booker', 1, NULL, DATE_SUB(CURDATE(), INTERVAL 7 DAY), 
 15500, 0, 15500, 5000, 10500, 'partial', 1);

INSERT INTO bill_items (bill_id, product_id, cartons, loose_units, unit_price, line_total) VALUES
(1, 1, 4, 0, 2880, 11520),
(1, 6, 3, 12, 50, 3780);

-- Bill 2 - Unpaid with advance deduction
INSERT INTO bills (bill_number, bill_type, shop_id, order_id, bill_date, 
                   gross_amount, advance_deducted, net_amount, paid_amount, 
                   outstanding_amount, payment_status, created_by) VALUES
('BILL-2502', 'order_booker', 2, NULL, DATE_SUB(CURDATE(), INTERVAL 3 DAY), 
 33300, 5000, 28300, 10000, 18300, 'partial', 1);

INSERT INTO bill_items (bill_id, product_id, cartons, loose_units, unit_price, line_total) VALUES
(2, 1, 10, 0, 2640, 26400),
(2, 5, 3, 0, 2640, 7920);

-- Bill 3 - Paid
INSERT INTO bills (bill_number, bill_type, shop_id, order_id, bill_date, 
                   gross_amount, advance_deducted, net_amount, paid_amount, 
                   outstanding_amount, payment_status, created_by) VALUES
('BILL-2503', 'direct_shop', 3, NULL, DATE_SUB(CURDATE(), INTERVAL 1 DAY), 
 8640, 0, 8640, 8640, 0, 'paid', 1);

INSERT INTO bill_items (bill_id, product_id, cartons, loose_units, unit_price, line_total) VALUES
(3, 2, 3, 0, 2880, 8640);
