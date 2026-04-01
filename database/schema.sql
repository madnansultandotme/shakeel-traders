-- Shakeel Traders ERP Database Schema
-- Version 1.2 | April 2026
-- MySQL Database

-- ============================================
-- CORE TABLES
-- ============================================

-- Company Profile
CREATE TABLE company_profile (
    id INT PRIMARY KEY AUTO_INCREMENT,
    company_name VARCHAR(255) NOT NULL,
    owner_name VARCHAR(255) NOT NULL,
    address TEXT,
    phone1 VARCHAR(20) NOT NULL,
    phone2 VARCHAR(20),
    email VARCHAR(255),
    gst_ntn VARCHAR(50),
    logo_path VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Users (Admin, Order Bookers, Salesmen)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(255) NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'order_booker', 'salesman') NOT NULL,
    contact VARCHAR(20),
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_by INT,
    INDEX idx_username (username),
    INDEX idx_role (role),
    INDEX idx_status (status)
);

-- Delivery Men (No login, managed by admin)
CREATE TABLE delivery_men (
    id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(255) NOT NULL,
    contact VARCHAR(20),
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
-- ROUTE & SHOP MANAGEMENT
-- ============================================

-- Routes
CREATE TABLE routes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    route_name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status)
);

-- Shops
CREATE TABLE shops (
    id INT PRIMARY KEY AUTO_INCREMENT,
    shop_name VARCHAR(255) NOT NULL,
    owner_name VARCHAR(255) NOT NULL,
    contact VARCHAR(20) NOT NULL,
    address TEXT,
    route_id INT NOT NULL,
    shop_type ENUM('retail', 'wholesale') NOT NULL,
    price_edit_enabled BOOLEAN DEFAULT FALSE,
    price_edit_min_percent DECIMAL(5,2) DEFAULT 0,
    price_edit_max_percent DECIMAL(5,2) DEFAULT 0,
    current_balance DECIMAL(15,2) DEFAULT 0,
    advance_balance DECIMAL(15,2) DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (route_id) REFERENCES routes(id),
    INDEX idx_route (route_id),
    INDEX idx_type (shop_type),
    INDEX idx_status (status)
);


-- Route Assignments (Daily assignments to order bookers)
CREATE TABLE route_assignments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    assignment_date DATE NOT NULL,
    order_booker_id INT NOT NULL,
    route_id INT NOT NULL,
    status ENUM('active', 'completed', 'cancelled') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (order_booker_id) REFERENCES users(id),
    FOREIGN KEY (route_id) REFERENCES routes(id),
    UNIQUE KEY unique_route_date (route_id, assignment_date),
    INDEX idx_date (assignment_date),
    INDEX idx_booker (order_booker_id)
);

-- ============================================
-- PRODUCT & STOCK MANAGEMENT
-- ============================================

-- Products
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    sku_code VARCHAR(50) UNIQUE NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    brand VARCHAR(255),
    units_per_carton INT NOT NULL DEFAULT 24,
    retail_price DECIMAL(10,2) NOT NULL,
    wholesale_price DECIMAL(10,2) NOT NULL,
    low_stock_threshold INT DEFAULT 10,
    current_stock_cartons INT DEFAULT 0,
    current_stock_loose INT DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_sku (sku_code),
    INDEX idx_status (status)
);

-- Stock Movements (Audit trail)
CREATE TABLE stock_movements (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    movement_type ENUM('manual_add', 'supplier_receipt', 'issuance', 'return', 
                       'order_conversion', 'direct_sale', 'adjustment') NOT NULL,
    cartons_in INT DEFAULT 0,
    loose_in INT DEFAULT 0,
    cartons_out INT DEFAULT 0,
    loose_out INT DEFAULT 0,
    balance_cartons INT NOT NULL,
    balance_loose INT NOT NULL,
    reference_type VARCHAR(50),
    reference_id INT,
    note TEXT,
    movement_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (product_id) REFERENCES products(id),
    INDEX idx_product (product_id),
    INDEX idx_type (movement_type),
    INDEX idx_date (movement_date)
);

-- ============================================
-- SALESMAN OPERATIONS
-- ============================================

-- Salesman Stock Issuance Requests
CREATE TABLE salesman_issuances (
    id INT PRIMARY KEY AUTO_INCREMENT,
    salesman_id INT NOT NULL,
    request_date DATE NOT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    total_cartons INT DEFAULT 0,
    approved_at TIMESTAMP NULL,
    approved_by INT NULL,
    rejection_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (salesman_id) REFERENCES users(id),
    INDEX idx_salesman (salesman_id),
    INDEX idx_status (status),
    INDEX idx_date (request_date)
);

-- Issuance Line Items
CREATE TABLE issuance_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    issuance_id INT NOT NULL,
    product_id INT NOT NULL,
    requested_cartons INT NOT NULL,
    requested_loose INT DEFAULT 0,
    FOREIGN KEY (issuance_id) REFERENCES salesman_issuances(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);


-- Salesman Stock Returns
CREATE TABLE salesman_returns (
    id INT PRIMARY KEY AUTO_INCREMENT,
    salesman_id INT NOT NULL,
    issuance_id INT NOT NULL,
    return_date DATE NOT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    system_sale_value DECIMAL(15,2) DEFAULT 0,
    final_sale_value DECIMAL(15,2) DEFAULT 0,
    cash_collected DECIMAL(15,2) DEFAULT 0,
    approved_at TIMESTAMP NULL,
    approved_by INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (salesman_id) REFERENCES users(id),
    FOREIGN KEY (issuance_id) REFERENCES salesman_issuances(id),
    INDEX idx_salesman (salesman_id),
    INDEX idx_status (status),
    INDEX idx_date (return_date)
);

-- Return Line Items
CREATE TABLE return_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    return_id INT NOT NULL,
    product_id INT NOT NULL,
    issued_cartons INT NOT NULL,
    issued_loose INT DEFAULT 0,
    returned_cartons INT NOT NULL,
    returned_loose INT DEFAULT 0,
    sold_cartons INT GENERATED ALWAYS AS (issued_cartons - returned_cartons) STORED,
    sold_loose INT GENERATED ALWAYS AS (issued_loose - returned_loose) STORED,
    retail_price DECIMAL(10,2) NOT NULL,
    line_sale_value DECIMAL(15,2) GENERATED ALWAYS AS 
        ((sold_cartons * 24 + sold_loose) * retail_price) STORED,
    FOREIGN KEY (return_id) REFERENCES salesman_returns(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- ============================================
-- ORDER & BILL MANAGEMENT
-- ============================================

-- Orders (From order bookers)
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    order_booker_id INT NOT NULL,
    shop_id INT NOT NULL,
    route_id INT NOT NULL,
    order_date DATE NOT NULL,
    total_value DECIMAL(15,2) DEFAULT 0,
    status ENUM('pending', 'approved', 'converted', 'rejected', 'adjusted') DEFAULT 'pending',
    stock_adjustment_note TEXT,
    converted_bill_id INT NULL,
    converted_at TIMESTAMP NULL,
    converted_by INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    synced_at TIMESTAMP NULL,
    FOREIGN KEY (order_booker_id) REFERENCES users(id),
    FOREIGN KEY (shop_id) REFERENCES shops(id),
    FOREIGN KEY (route_id) REFERENCES routes(id),
    INDEX idx_booker (order_booker_id),
    INDEX idx_shop (shop_id),
    INDEX idx_status (status),
    INDEX idx_date (order_date)
);

-- Order Line Items
CREATE TABLE order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    ordered_cartons INT NOT NULL,
    ordered_loose INT DEFAULT 0,
    final_cartons INT,
    final_loose INT,
    unit_price DECIMAL(10,2) NOT NULL,
    line_total DECIMAL(15,2) NOT NULL,
    adjustment_note VARCHAR(255),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);


-- Bills (From orders, direct sales, salesman sales)
CREATE TABLE bills (
    id INT PRIMARY KEY AUTO_INCREMENT,
    bill_number VARCHAR(50) UNIQUE NOT NULL,
    bill_type ENUM('order_booker', 'direct_shop', 'salesman') NOT NULL,
    shop_id INT NULL,
    salesman_id INT NULL,
    order_id INT NULL,
    bill_date DATE NOT NULL,
    gross_amount DECIMAL(15,2) NOT NULL,
    advance_deducted DECIMAL(15,2) DEFAULT 0,
    net_amount DECIMAL(15,2) NOT NULL,
    paid_amount DECIMAL(15,2) DEFAULT 0,
    outstanding_amount DECIMAL(15,2) NOT NULL,
    payment_status ENUM('unpaid', 'partial', 'paid') DEFAULT 'unpaid',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (shop_id) REFERENCES shops(id),
    FOREIGN KEY (salesman_id) REFERENCES users(id),
    FOREIGN KEY (order_id) REFERENCES orders(id),
    INDEX idx_shop (shop_id),
    INDEX idx_type (bill_type),
    INDEX idx_status (payment_status),
    INDEX idx_date (bill_date)
);

-- Bill Line Items
CREATE TABLE bill_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    bill_id INT NOT NULL,
    product_id INT NOT NULL,
    cartons INT NOT NULL,
    loose_units INT DEFAULT 0,
    unit_price DECIMAL(10,2) NOT NULL,
    line_total DECIMAL(15,2) NOT NULL,
    FOREIGN KEY (bill_id) REFERENCES bills(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- ============================================
-- CASH RECOVERY & PAYMENTS
-- ============================================

-- Recovery Assignments (Bills assigned to order bookers)
CREATE TABLE recovery_assignments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    bill_id INT NOT NULL,
    order_booker_id INT NOT NULL,
    assignment_date DATE NOT NULL,
    status ENUM('assigned', 'collected', 'verified', 'rejected', 'returned') DEFAULT 'assigned',
    collected_amount DECIMAL(15,2) DEFAULT 0,
    payment_method ENUM('cash', 'bank_transfer', 'cheque') NULL,
    collection_date DATE NULL,
    verified_at TIMESTAMP NULL,
    verified_by INT NULL,
    rejection_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    synced_at TIMESTAMP NULL,
    FOREIGN KEY (bill_id) REFERENCES bills(id),
    FOREIGN KEY (order_booker_id) REFERENCES users(id),
    INDEX idx_bill (bill_id),
    INDEX idx_booker (order_booker_id),
    INDEX idx_status (status),
    INDEX idx_date (assignment_date)
);

-- Delivery Man Collections
CREATE TABLE delivery_collections (
    id INT PRIMARY KEY AUTO_INCREMENT,
    bill_id INT NOT NULL,
    delivery_man_id INT NOT NULL,
    collection_date DATE NOT NULL,
    amount_collected DECIMAL(15,2) NOT NULL,
    payment_method ENUM('cash', 'bank_transfer', 'cheque') DEFAULT 'cash',
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (bill_id) REFERENCES bills(id),
    FOREIGN KEY (delivery_man_id) REFERENCES delivery_men(id),
    INDEX idx_bill (bill_id),
    INDEX idx_delivery_man (delivery_man_id),
    INDEX idx_date (collection_date)
);


-- Shop Ledger Entries
CREATE TABLE shop_ledger (
    id INT PRIMARY KEY AUTO_INCREMENT,
    shop_id INT NOT NULL,
    entry_date DATE NOT NULL,
    entry_type ENUM('bill', 'payment', 'recovery', 'advance', 'adjustment') NOT NULL,
    reference_type VARCHAR(50),
    reference_id INT,
    debit_amount DECIMAL(15,2) DEFAULT 0,
    credit_amount DECIMAL(15,2) DEFAULT 0,
    balance_after DECIMAL(15,2) NOT NULL,
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (shop_id) REFERENCES shops(id),
    INDEX idx_shop (shop_id),
    INDEX idx_date (entry_date),
    INDEX idx_type (entry_type)
);

-- Shop Advances
CREATE TABLE shop_advances (
    id INT PRIMARY KEY AUTO_INCREMENT,
    shop_id INT NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    payment_date DATE NOT NULL,
    payment_method ENUM('cash', 'bank_transfer', 'cheque') NOT NULL,
    remaining_amount DECIMAL(15,2) NOT NULL,
    status ENUM('active', 'exhausted') DEFAULT 'active',
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (shop_id) REFERENCES shops(id),
    INDEX idx_shop (shop_id),
    INDEX idx_status (status)
);

-- ============================================
-- SUPPLIER MANAGEMENT
-- ============================================

-- Suppliers
CREATE TABLE suppliers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    supplier_name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    address TEXT,
    current_advance_balance DECIMAL(15,2) DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status)
);

-- Supplier Advances
CREATE TABLE supplier_advances (
    id INT PRIMARY KEY AUTO_INCREMENT,
    supplier_id INT NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    payment_date DATE NOT NULL,
    payment_method ENUM('cash', 'bank_transfer', 'cheque') NOT NULL,
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
    INDEX idx_supplier (supplier_id),
    INDEX idx_date (payment_date)
);

-- Stock Receipts from Suppliers
CREATE TABLE stock_receipts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    supplier_id INT NOT NULL,
    receipt_date DATE NOT NULL,
    total_value DECIMAL(15,2) NOT NULL,
    advance_deducted DECIMAL(15,2) DEFAULT 0,
    status ENUM('pending', 'completed') DEFAULT 'completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
    INDEX idx_supplier (supplier_id),
    INDEX idx_date (receipt_date)
);

-- Stock Receipt Items
CREATE TABLE stock_receipt_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    receipt_id INT NOT NULL,
    product_id INT NOT NULL,
    cartons INT NOT NULL,
    loose_units INT DEFAULT 0,
    unit_cost DECIMAL(10,2) NOT NULL,
    line_total DECIMAL(15,2) NOT NULL,
    FOREIGN KEY (receipt_id) REFERENCES stock_receipts(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);


-- Supplier Claims
CREATE TABLE supplier_claims (
    id INT PRIMARY KEY AUTO_INCREMENT,
    supplier_id INT NOT NULL,
    claim_date DATE NOT NULL,
    reason ENUM('damaged', 'expired', 'wrong_delivery', 'other') NOT NULL,
    claim_value DECIMAL(15,2) NOT NULL,
    description TEXT,
    status ENUM('pending', 'cleared') DEFAULT 'pending',
    cleared_at TIMESTAMP NULL,
    cleared_by INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
    INDEX idx_supplier (supplier_id),
    INDEX idx_status (status),
    INDEX idx_date (claim_date)
);

-- Supplier Ledger
CREATE TABLE supplier_ledger (
    id INT PRIMARY KEY AUTO_INCREMENT,
    supplier_id INT NOT NULL,
    entry_date DATE NOT NULL,
    entry_type ENUM('advance', 'stock_receipt', 'claim_cleared', 'adjustment') NOT NULL,
    reference_type VARCHAR(50),
    reference_id INT,
    debit_amount DECIMAL(15,2) DEFAULT 0,
    credit_amount DECIMAL(15,2) DEFAULT 0,
    balance_after DECIMAL(15,2) NOT NULL,
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
    INDEX idx_supplier (supplier_id),
    INDEX idx_date (entry_date),
    INDEX idx_type (entry_type)
);

-- ============================================
-- STAFF SALARY & EXPENSES
-- ============================================

-- Salary Records
CREATE TABLE salary_records (
    id INT PRIMARY KEY AUTO_INCREMENT,
    staff_type ENUM('salesman', 'order_booker', 'delivery_man') NOT NULL,
    staff_id INT NOT NULL,
    month INT NOT NULL,
    year INT NOT NULL,
    basic_salary DECIMAL(15,2) NOT NULL,
    advances_paid DECIMAL(15,2) DEFAULT 0,
    remaining_amount DECIMAL(15,2) NOT NULL,
    status ENUM('pending', 'cleared') DEFAULT 'pending',
    cleared_at TIMESTAMP NULL,
    cleared_by INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    UNIQUE KEY unique_staff_month (staff_type, staff_id, month, year),
    INDEX idx_staff (staff_type, staff_id),
    INDEX idx_period (year, month),
    INDEX idx_status (status)
);

-- Salary Advances
CREATE TABLE salary_advances (
    id INT PRIMARY KEY AUTO_INCREMENT,
    salary_record_id INT NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    advance_date DATE NOT NULL,
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (salary_record_id) REFERENCES salary_records(id),
    INDEX idx_salary_record (salary_record_id),
    INDEX idx_date (advance_date)
);

-- Expenses
CREATE TABLE expenses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    expense_type ENUM('fuel', 'maintenance', 'utilities', 'office_supplies', 'other') NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    expense_date DATE NOT NULL,
    related_user_type ENUM('salesman', 'order_booker', 'delivery_man') NULL,
    related_user_id INT NULL,
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    INDEX idx_type (expense_type),
    INDEX idx_date (expense_date),
    INDEX idx_user (related_user_type, related_user_id)
);


-- ============================================
-- CENTRALIZED CASH TRACKING
-- ============================================

-- Cash Entries (Consolidated view of all cash)
CREATE TABLE cash_entries (
    id INT PRIMARY KEY AUTO_INCREMENT,
    entry_date DATE NOT NULL,
    entry_type ENUM('salesman_sales', 'recovery', 'delivery_collection', 'shop_advance', 'other') NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    source_reference VARCHAR(255),
    reference_type VARCHAR(50),
    reference_id INT,
    payment_method ENUM('cash', 'bank_transfer', 'cheque') DEFAULT 'cash',
    recorded_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_date (entry_date),
    INDEX idx_type (entry_type)
);

-- ============================================
-- SYSTEM & AUDIT
-- ============================================

-- Audit Log
CREATE TABLE audit_log (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    action VARCHAR(100) NOT NULL,
    table_name VARCHAR(100),
    record_id INT,
    old_values JSON,
    new_values JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user (user_id),
    INDEX idx_table (table_name),
    INDEX idx_date (created_at)
);

-- Database Backups
CREATE TABLE database_backups (
    id INT PRIMARY KEY AUTO_INCREMENT,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size BIGINT,
    backup_type ENUM('automatic', 'manual') NOT NULL,
    status ENUM('completed', 'failed') DEFAULT 'completed',
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    INDEX idx_type (backup_type),
    INDEX idx_date (created_at)
);

-- System Settings
CREATE TABLE system_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    updated_by INT
);

-- ============================================
-- INITIAL DATA
-- ============================================

-- Insert default admin user (password: admin123)
INSERT INTO users (full_name, username, password_hash, role, contact, status) VALUES
('Admin User', 'admin', '$2a$10$rKZLvXZnN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8qN8q', 'admin', '+92 300 0000000', 'active');

-- Insert default system settings
INSERT INTO system_settings (setting_key, setting_value, description) VALUES
('backup_time', '06:00', 'Daily automatic backup time (HH:MM format)'),
('company_initialized', 'false', 'Whether company profile has been set up'),
('last_bill_number', '0', 'Last generated bill number'),
('last_order_number', '0', 'Last generated order number');

-- Insert default company profile
INSERT INTO company_profile (company_name, owner_name, address, phone1, phone2, email, gst_ntn) VALUES
('Shakeel Traders', 'Muhammad Shakeel', '123 Main Street, Lahore, Pakistan', 
 '+92 300 1234567', '+92 321 7654321', 'info@shakeeltraders.com', '1234567-8');

-- ============================================
-- VIEWS FOR REPORTING
-- ============================================

-- Daily Sales Summary View
CREATE VIEW v_daily_sales_summary AS
SELECT 
    bill_date,
    bill_type,
    COUNT(*) as bill_count,
    SUM(gross_amount) as total_gross,
    SUM(net_amount) as total_net,
    SUM(paid_amount) as total_paid,
    SUM(outstanding_amount) as total_outstanding
FROM bills
GROUP BY bill_date, bill_type;

-- Outstanding Bills View
CREATE VIEW v_outstanding_bills AS
SELECT 
    b.id,
    b.bill_number,
    b.bill_type,
    b.bill_date,
    s.shop_name,
    s.owner_name,
    b.net_amount,
    b.paid_amount,
    b.outstanding_amount,
    b.payment_status
FROM bills b
LEFT JOIN shops s ON b.shop_id = s.id
WHERE b.payment_status IN ('unpaid', 'partial')
ORDER BY b.bill_date DESC;

-- Low Stock Products View
CREATE VIEW v_low_stock_products AS
SELECT 
    p.id,
    p.sku_code,
    p.product_name,
    p.brand,
    p.current_stock_cartons,
    p.current_stock_loose,
    p.low_stock_threshold,
    (p.current_stock_cartons * p.units_per_carton + p.current_stock_loose) as total_units
FROM products p
WHERE p.current_stock_cartons <= p.low_stock_threshold
AND p.status = 'active';

-- ============================================
-- END OF SCHEMA
-- ============================================
