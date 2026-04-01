# SHAKEEL TRADERS | Database Schema Specification v1.2 | InnoDB / MySQL 8.x

## SHAKEEL TRADERS

## Distribution Order System

## DATABASE SCHEMA SPECIFICATION

Version 1.2 | April 2026 | 15+ Entity Tables

- Database Engine: MySQL 8.x on local office computer
- Character Set: utf8mb4 (full Unicode support)
- Collation: utf8mb4_unicode_ci
- Storage Engine: InnoDB (for FK enforcement & transactions)
- Auto Backup: Daily mysqldump, admin-configurable time

CONFIDENTIAL - Internal Development Use Only

Key: PK=Primary Key  FK=Foreign Key  NO=NOT NULL  YES=NULLABLE

---

## Database Schema Specification

This document defines the complete logical and physical database schema for the Shakeel Traders Distribution Order System. All tables use InnoDB storage engine for foreign key enforcement and ACID-compliant transactions. Character set: utf8mb4.

## Relationship Map (Foreign Key Reference)

- users -> route_assignments: users.id -> route_assignments.user_id (order booker assignment)
- users -> orders: users.id -> orders.order_booker_id
- users -> salesman_issuances: users.id -> salesman_issuances.salesman_id
- users -> bill_recovery_assignments: users.id -> bill_recovery_assignments.assigned_to_booker_id
- users -> recovery_collections: users.id -> recovery_collections.collected_by_booker_id
- users -> salary_records: users.id -> salary_records.staff_id (for salesman/order_booker role)
- routes -> route_assignments: routes.id -> route_assignments.route_id
- routes -> shops: shops.route_id -> routes.id
- shops -> orders: orders.shop_id -> shops.id
- shops -> bills: bills.shop_id -> shops.id
- shops -> shop_ledger_entries: shop_ledger_entries.shop_id -> shops.id
- shops -> shop_advances: shop_advances.shop_id -> shops.id
- products -> order_items: order_items.product_id -> products.id
- products -> bill_items: bill_items.product_id -> products.id
- products -> stock_receipt_items: stock_receipt_items.product_id -> products.id
- salesman_issuances -> issuance_items: issuance_items.issuance_id -> salesman_issuances.id
- products -> return_items: return_items.product_id -> products.id
- products -> claim_items: claim_items.product_id -> products.id
- supplier_companies -> supplier_advances: supplier_advances.company_id -> supplier_companies.id
- supplier_companies -> stock_receipts: stock_receipts.company_id -> supplier_companies.id
- supplier_companies -> claims: claims.company_id -> supplier_companies.id
- orders -> order_items: order_items.order_id -> orders.id
- orders -> bills: bills.order_id -> orders.id (nullable for direct/salesman bills)
- bills -> bill_items: bill_items.bill_id -> bills.id
- bills -> shop_ledger_entries: shop_ledger_entries.reference_id = bills.id (when entry_type=bill)
- bills -> bill_recovery_assignments: bill_recovery_assignments.bill_id -> bills.id
- bill_recovery_assignments -> recovery_collections: recovery_collections.assignment_id -> bill_recovery_assignments.id
- salesman_issuances -> salesman_returns: salesman_returns.issuance_id -> salesman_issuances.id
- salesman_issuances -> issuance_items: issuance_items.issuance_id -> salesman_issuances.id
- salesman_returns -> return_items: return_items.return_id -> salesman_returns.id
- delivery_men -> salary_records: delivery_men.id -> salary_records.staff_id (staff_type=delivery_man)
- delivery_men -> salary_advances: delivery_men.id -> salary_advances.staff_id (staff_type=delivery_man)

---

## Table Definitions

## Group A - Users & Roles

### users - System login users: admins, order bookers, salesmen

- id INT UNSIGNED PK NO AUTO_INCREMENT
- full_name VARCHAR(100) NO
- username VARCHAR(50) NO (unique across all users)
- password_hash VARCHAR(255) NO (bcrypt hash)
- role ENUM('admin','order_booker','salesman') NO
- contact VARCHAR(20) YES NULL
- is_active TINYINT(1) NO DEFAULT 1
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP
- updated_at DATETIME NO DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

Constraints & Indexes:

- UNIQUE KEY uq_username (username)
- INDEX idx_role (role)
- INDEX idx_is_active (is_active)

### delivery_men - Physical delivery staff (no system login)

- id INT UNSIGNED PK NO AUTO_INCREMENT
- full_name VARCHAR(100) NO
- contact VARCHAR(20) YES NULL
- is_active TINYINT(1) NO DEFAULT 1
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Notes:

- No login credentials
- Referenced in salary_records with staff_type=delivery_man

## Group B - Routes & Shops

### routes - Named groups of shops for order booking

- id INT UNSIGNED PK NO AUTO_INCREMENT
- name VARCHAR(100) NO
- is_active TINYINT(1) NO DEFAULT 1
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- UNIQUE KEY uq_route_name (name)

### route_assignments - Daily route assignment for ORDER BOOKING ONLY

- id INT UNSIGNED PK NO AUTO_INCREMENT
- route_id INT UNSIGNED FK NO -> routes.id
- user_id INT UNSIGNED FK NO -> users.id (role=order_booker)
- assignment_date DATE NO
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- UNIQUE KEY uq_route_date (route_id, assignment_date)
- INDEX idx_user_date (user_id, assignment_date)
- INDEX idx_assignment_date (assignment_date)
- FOREIGN KEY (route_id) REFERENCES routes(id)
- FOREIGN KEY (user_id) REFERENCES users(id)

### shops - Retail/wholesale outlets, one route each

- id INT UNSIGNED PK NO AUTO_INCREMENT
- name VARCHAR(150) NO
- owner_name VARCHAR(100) YES NULL
- phone VARCHAR(20) YES NULL
- address TEXT YES NULL
- route_id INT UNSIGNED FK NO -> routes.id
- shop_type ENUM('retail','wholesale') NO DEFAULT 'retail'
- price_edit_allowed TINYINT(1) NO DEFAULT 0
- price_min_pct DECIMAL(5,2) YES NULL
- price_max_pct DECIMAL(5,2) YES NULL
- is_active TINYINT(1) NO DEFAULT 1
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- INDEX idx_route (route_id)
- INDEX idx_shop_type (shop_type)
- FOREIGN KEY (route_id) REFERENCES routes(id)

## Group C - Products & Warehouse Stock

### products - Master catalog (SKU unique business identifier)

- id INT UNSIGNED PK NO AUTO_INCREMENT
- sku_code VARCHAR(50) NO (UNIQUE, mandatory)
- name VARCHAR(150) NO
- brand VARCHAR(100) YES NULL
- units_per_carton INT UNSIGNED NO
- retail_price DECIMAL(10,2) NO
- wholesale_price DECIMAL(10,2) NO
- current_stock_cartons INT UNSIGNED NO DEFAULT 0
- current_stock_loose INT UNSIGNED NO DEFAULT 0
- low_stock_threshold INT UNSIGNED YES NULL
- is_active TINYINT(1) NO DEFAULT 1
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP
- updated_at DATETIME NO DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

Constraints & Indexes:

- UNIQUE KEY uq_sku (sku_code)
- INDEX idx_is_active (is_active)
- CONSTRAINT chk_stock CHECK (current_stock_cartons >= 0 AND current_stock_loose >= 0)

### stock_movements - Warehouse stock change audit ledger

- id INT UNSIGNED PK NO AUTO_INCREMENT
- product_id INT UNSIGNED FK NO -> products.id
- movement_type ENUM('receipt_supplier','manual_add','bill_deduction','issuance_salesman','return_salesman','direct_sale_deduction') NO
- reference_id INT UNSIGNED YES NULL
- reference_type VARCHAR(50) YES NULL
- cartons_in INT UNSIGNED NO DEFAULT 0
- loose_in INT UNSIGNED NO DEFAULT 0
- cartons_out INT UNSIGNED NO DEFAULT 0
- loose_out INT UNSIGNED NO DEFAULT 0
- stock_after_cartons INT UNSIGNED NO
- stock_after_loose INT UNSIGNED NO
- note TEXT YES NULL
- created_by INT UNSIGNED FK NO -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- INDEX idx_product_date (product_id, created_at)
- INDEX idx_movement_type (movement_type)
- FOREIGN KEY (product_id) REFERENCES products(id)
- FOREIGN KEY (created_by) REFERENCES users(id)

## Group D - Supplier Companies, Advances & Claims

### supplier_companies - Supplier/company master

- id INT UNSIGNED PK NO AUTO_INCREMENT
- name VARCHAR(150) NO (unique)
- contact_person VARCHAR(100) YES NULL
- phone VARCHAR(20) YES NULL
- current_advance_balance DECIMAL(12,2) NO DEFAULT 0.00
- is_active TINYINT(1) NO DEFAULT 1
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- UNIQUE KEY uq_company_name (name)
- current_advance_balance updated transactionally via supplier advances, stock receipts, and claims

### supplier_advances - Supplier prepayments

- id INT UNSIGNED PK NO AUTO_INCREMENT
- company_id INT UNSIGNED FK NO -> supplier_companies.id
- amount DECIMAL(12,2) NO
- payment_date DATE NO
- payment_method ENUM('cash','bank_transfer','cheque','other') NO
- note TEXT YES NULL
- recorded_by INT UNSIGNED FK NO -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- FOREIGN KEY (company_id) REFERENCES supplier_companies(id)
- FOREIGN KEY (recorded_by) REFERENCES users(id)
- INDEX idx_company_date (company_id, payment_date)
- On INSERT: increment supplier_companies.current_advance_balance

### stock_receipts - Supplier stock delivery header

- id INT UNSIGNED PK NO AUTO_INCREMENT
- company_id INT UNSIGNED FK NO -> supplier_companies.id
- receipt_date DATE NO
- total_value DECIMAL(12,2) NO
- note TEXT YES NULL
- recorded_by INT UNSIGNED FK NO -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- FOREIGN KEY (company_id) REFERENCES supplier_companies(id)
- On INSERT: total_value decremented from supplier_companies.current_advance_balance

### stock_receipt_items - Supplier stock delivery lines

- id INT UNSIGNED PK NO AUTO_INCREMENT
- receipt_id INT UNSIGNED FK NO -> stock_receipts.id
- product_id INT UNSIGNED FK NO -> products.id
- cartons INT UNSIGNED NO DEFAULT 0
- loose_units INT UNSIGNED NO DEFAULT 0
- unit_price DECIMAL(10,2) NO
- line_value DECIMAL(12,2) NO

Constraints & Indexes:

- FOREIGN KEY (receipt_id) REFERENCES stock_receipts(id)
- FOREIGN KEY (product_id) REFERENCES products(id)
- On INSERT: increment products stock
- On INSERT: create stock_movements row with movement_type=receipt_supplier

### claims - Supplier complaint/return records

- id INT UNSIGNED PK NO AUTO_INCREMENT
- company_id INT UNSIGNED FK NO -> supplier_companies.id
- claim_date DATE NO
- reason TEXT NO
- claim_value DECIMAL(12,2) NO
- status ENUM('pending','cleared') NO DEFAULT 'pending'
- cleared_at DATETIME YES NULL
- recorded_by INT UNSIGNED FK NO -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- FOREIGN KEY (company_id) REFERENCES supplier_companies(id)
- When status changes to cleared: add claim_value to supplier_companies.current_advance_balance
- Claimed products are never added to warehouse stock

### claim_items - Products in supplier claims (record-only)

- id INT UNSIGNED PK NO AUTO_INCREMENT
- claim_id INT UNSIGNED FK NO -> claims.id
- product_id INT UNSIGNED FK NO -> products.id
- cartons INT UNSIGNED NO DEFAULT 0
- loose_units INT UNSIGNED NO DEFAULT 0

Constraints & Indexes:

- FOREIGN KEY (claim_id) REFERENCES claims(id)
- FOREIGN KEY (product_id) REFERENCES products(id)

## Group E - Orders, Bills & Line Items

### orders - Field orders from order bookers

- id INT UNSIGNED PK NO AUTO_INCREMENT
- order_booker_id INT UNSIGNED FK NO -> users.id
- shop_id INT UNSIGNED FK NO -> shops.id
- route_id INT UNSIGNED FK NO -> routes.id
- created_at_device DATETIME NO
- synced_at DATETIME YES NULL
- status ENUM('pending','stock_adjusted','converted','cancelled') NO DEFAULT 'pending'
- stock_check_note TEXT YES NULL
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- INDEX idx_booker_date (order_booker_id, created_at_device)
- INDEX idx_shop (shop_id)
- INDEX idx_status (status)
- FOREIGN KEY (order_booker_id) REFERENCES users(id)
- FOREIGN KEY (shop_id) REFERENCES shops(id)
- FOREIGN KEY (route_id) REFERENCES routes(id)

### order_items - Order product lines

- id INT UNSIGNED PK NO AUTO_INCREMENT
- order_id INT UNSIGNED FK NO -> orders.id
- product_id INT UNSIGNED FK NO -> products.id
- ordered_cartons INT UNSIGNED NO DEFAULT 0
- ordered_loose INT UNSIGNED NO DEFAULT 0
- final_cartons INT UNSIGNED NO DEFAULT 0
- final_loose INT UNSIGNED NO DEFAULT 0
- unit_price DECIMAL(10,2) NO

Constraints & Indexes:

- FOREIGN KEY (order_id) REFERENCES orders(id)
- FOREIGN KEY (product_id) REFERENCES products(id)
- INDEX idx_order (order_id)

### bills - Financial bills for all sales channels

- id INT UNSIGNED PK NO AUTO_INCREMENT
- order_id INT UNSIGNED FK YES NULL -> orders.id
- shop_id INT UNSIGNED FK NO -> shops.id
- bill_type ENUM('order_booker','direct_shop','salesman') NO
- bill_date DATE NO
- bill_number VARCHAR(30) NO (unique)
- gross_amount DECIMAL(12,2) NO
- advance_deducted DECIMAL(12,2) NO DEFAULT 0.00
- net_amount DECIMAL(12,2) NO
- amount_paid DECIMAL(12,2) NO DEFAULT 0.00
- outstanding_amount DECIMAL(12,2) NO
- status ENUM('open','partially_paid','cleared') NO DEFAULT 'open'
- created_by INT UNSIGNED FK NO -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- UNIQUE KEY uq_bill_number (bill_number)
- INDEX idx_shop_status (shop_id, status)
- INDEX idx_bill_type (bill_type)
- INDEX idx_bill_date (bill_date)
- FOREIGN KEY (order_id) REFERENCES orders(id)
- FOREIGN KEY (shop_id) REFERENCES shops(id)
- FOREIGN KEY (created_by) REFERENCES users(id)
- On INSERT: add shop_ledger_entries row (entry_type=bill)
- On INSERT: auto deduct advance from shop_advances where available

### bill_items - Bill product lines

- id INT UNSIGNED PK NO AUTO_INCREMENT
- bill_id INT UNSIGNED FK NO -> bills.id
- product_id INT UNSIGNED FK NO -> products.id
- cartons INT UNSIGNED NO DEFAULT 0
- loose_units INT UNSIGNED NO DEFAULT 0
- unit_price DECIMAL(10,2) NO
- line_total DECIMAL(12,2) NO

Constraints & Indexes:

- FOREIGN KEY (bill_id) REFERENCES bills(id)
- FOREIGN KEY (product_id) REFERENCES products(id)
- INDEX idx_bill (bill_id)

## Group F - Shop Ledger & Advances

### shop_ledger_entries - Chronological shop financial ledger

- id INT UNSIGNED PK NO AUTO_INCREMENT
- shop_id INT UNSIGNED FK NO -> shops.id
- entry_type ENUM('bill','payment_delivery_man','recovery','advance_payment','advance_adjustment','claim_credit') NO
- reference_id INT UNSIGNED YES NULL
- reference_type VARCHAR(50) YES NULL
- debit DECIMAL(12,2) NO DEFAULT 0.00
- credit DECIMAL(12,2) NO DEFAULT 0.00
- balance_after DECIMAL(12,2) NO
- note TEXT YES NULL
- entry_date DATE NO
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- INDEX idx_shop_date (shop_id, entry_date)
- INDEX idx_entry_type (entry_type)
- FOREIGN KEY (shop_id) REFERENCES shops(id)
- Append-only table; no update/delete allowed

### shop_advances - Shop prepayments

- id INT UNSIGNED PK NO AUTO_INCREMENT
- shop_id INT UNSIGNED FK NO -> shops.id
- amount DECIMAL(12,2) NO
- remaining_balance DECIMAL(12,2) NO
- advance_date DATE NO
- payment_method ENUM('cash','bank_transfer','cheque','other') NO
- note TEXT YES NULL
- recorded_by INT UNSIGNED FK NO -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- FOREIGN KEY (shop_id) REFERENCES shops(id)
- FOREIGN KEY (recorded_by) REFERENCES users(id)
- INDEX idx_shop (shop_id)
- remaining_balance auto-decremented on bill creation

## Group G - Salesman Issuances & Returns

### salesman_issuances - Morning issuance request

- id INT UNSIGNED PK NO AUTO_INCREMENT
- salesman_id INT UNSIGNED FK NO -> users.id
- issuance_date DATE NO
- status ENUM('pending','approved','rejected') NO DEFAULT 'pending'
- approved_by INT UNSIGNED FK YES NULL -> users.id
- approved_at DATETIME YES NULL
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- UNIQUE KEY uq_salesman_date (salesman_id, issuance_date)
- FOREIGN KEY (salesman_id) REFERENCES users(id)
- Warehouse stock deducted only after approved

### issuance_items - Issuance product lines

- id INT UNSIGNED PK NO AUTO_INCREMENT
- issuance_id INT UNSIGNED FK NO -> salesman_issuances.id
- product_id INT UNSIGNED FK NO -> products.id
- cartons INT UNSIGNED NO DEFAULT 0
- loose_units INT UNSIGNED NO DEFAULT 0

Constraints & Indexes:

- FOREIGN KEY (issuance_id) REFERENCES salesman_issuances(id)
- FOREIGN KEY (product_id) REFERENCES products(id)

### salesman_returns - Evening return submission

- id INT UNSIGNED PK NO AUTO_INCREMENT
- issuance_id INT UNSIGNED FK NO -> salesman_issuances.id
- salesman_id INT UNSIGNED FK NO -> users.id
- return_date DATE NO
- status ENUM('pending','approved','rejected') NO DEFAULT 'pending'
- system_sale_value DECIMAL(12,2) YES NULL
- admin_edited_sale_value DECIMAL(12,2) YES NULL
- final_sale_value DECIMAL(12,2) YES NULL
- cash_collected DECIMAL(12,2) NO DEFAULT 0.00
- approved_by INT UNSIGNED FK YES NULL -> users.id
- approved_at DATETIME YES NULL
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- UNIQUE KEY uq_issuance_return (issuance_id)
- FOREIGN KEY (issuance_id) REFERENCES salesman_issuances(id)
- On approval: returned stock added to products
- On approval: final_sale_value posted to centralized_cash_entries

### return_items - Return product lines

- id INT UNSIGNED PK NO AUTO_INCREMENT
- return_id INT UNSIGNED FK NO -> salesman_returns.id
- product_id INT UNSIGNED FK NO -> products.id
- returned_cartons INT UNSIGNED NO DEFAULT 0
- returned_loose INT UNSIGNED NO DEFAULT 0
- sold_cartons INT UNSIGNED NO DEFAULT 0
- sold_loose INT UNSIGNED NO DEFAULT 0
- retail_price DECIMAL(10,2) NO
- line_sale_value DECIMAL(12,2) NO DEFAULT 0.00

Constraints & Indexes:

- FOREIGN KEY (return_id) REFERENCES salesman_returns(id)
- FOREIGN KEY (product_id) REFERENCES products(id)

## Group H - Cash Recovery (Independent from Route Assignment)

Design note: cash recovery assignment is decoupled from route assignment. bill_recovery_assignments has no dependency on route_assignments.

### bill_recovery_assignments - Assigned outstanding bills for same-day recovery

- id INT UNSIGNED PK NO AUTO_INCREMENT
- bill_id INT UNSIGNED FK NO -> bills.id
- assigned_to_booker_id INT UNSIGNED FK NO -> users.id
- assigned_date DATE NO
- assigned_by INT UNSIGNED FK NO -> users.id
- status ENUM('assigned','partially_recovered','fully_recovered','returned_to_pool') NO DEFAULT 'assigned'
- assigned_at DATETIME NO DEFAULT CURRENT_TIMESTAMP
- returned_at DATETIME YES NULL

Constraints & Indexes:

- INDEX idx_bill (bill_id)
- INDEX idx_booker_date (assigned_to_booker_id, assigned_date)
- INDEX idx_status (status)
- INDEX idx_assigned_date (assigned_date)
- FOREIGN KEY (bill_id) REFERENCES bills(id)
- FOREIGN KEY (assigned_to_booker_id) REFERENCES users(id)
- Midnight cron: assignments still assigned/partially_recovered become returned_to_pool with returned_at
- One bill can have only one active assignment at a time

### recovery_collections - Booker collections against assignments

- id INT UNSIGNED PK NO AUTO_INCREMENT
- assignment_id INT UNSIGNED FK NO -> bill_recovery_assignments.id
- bill_id INT UNSIGNED FK NO -> bills.id
- collected_by_booker_id INT UNSIGNED FK NO -> users.id
- amount_collected DECIMAL(12,2) NO
- payment_method ENUM('cash','bank_transfer') NO
- collected_at_device DATETIME NO
- synced_at DATETIME YES NULL
- verified_by_admin_id INT UNSIGNED FK YES NULL -> users.id
- verified_at DATETIME YES NULL
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- FOREIGN KEY (assignment_id) REFERENCES bill_recovery_assignments(id)
- FOREIGN KEY (bill_id) REFERENCES bills(id)
- FOREIGN KEY (collected_by_booker_id) REFERENCES users(id)
- On admin verification: update bills paid/outstanding/status
- On admin verification: add shop_ledger_entries row entry_type=recovery
- On admin verification: add centralized_cash_entries row entry_type=recovery

## Group I - Centralized Cash Screen

### centralized_cash_entries - All received cash across channels

- id INT UNSIGNED PK NO AUTO_INCREMENT
- entry_type ENUM('salesman_sale','recovery','delivery_man_collection') NO
- reference_id INT UNSIGNED YES NULL
- reference_type VARCHAR(50) YES NULL
- amount DECIMAL(12,2) NO
- cash_date DATE NO
- recorded_by INT UNSIGNED FK NO -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- INDEX idx_entry_type_date (entry_type, cash_date)
- FOREIGN KEY (recorded_by) REFERENCES users(id)
- Salesman cash posted on salesman return approval
- Recovery cash posted on recovery verification
- Delivery man cash posted when admin clears bill via settlement

### delivery_man_collections - Bill-wise delivery man collections

- id INT UNSIGNED PK NO AUTO_INCREMENT
- bill_id INT UNSIGNED FK NO -> bills.id
- delivery_man_id INT UNSIGNED FK NO -> delivery_men.id
- amount_collected DECIMAL(12,2) NO
- collection_date DATE NO
- recorded_by INT UNSIGNED FK NO -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- FOREIGN KEY (bill_id) REFERENCES bills(id)
- FOREIGN KEY (delivery_man_id) REFERENCES delivery_men(id)
- On INSERT: increment bills.amount_paid and set status=cleared when fully paid
- On INSERT: add centralized_cash_entries row entry_type=delivery_man_collection

## Group J - Staff Salary Management

### salary_records - Monthly salaries for all staff types

- id INT UNSIGNED PK NO AUTO_INCREMENT
- staff_id INT UNSIGNED FK NO
- staff_type ENUM('salesman','order_booker','delivery_man') NO
- month TINYINT UNSIGNED NO
- year YEAR NO
- basic_salary DECIMAL(10,2) NO
- total_advances_paid DECIMAL(10,2) NO DEFAULT 0.00
- cleared_at DATETIME YES NULL
- cleared_by INT UNSIGNED FK YES NULL -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- UNIQUE KEY uq_staff_month_year (staff_id, staff_type, month, year)
- staff_id is polymorphic based on staff_type

### salary_advances - Partial salary advances

- id INT UNSIGNED PK NO AUTO_INCREMENT
- staff_id INT UNSIGNED FK NO
- staff_type ENUM('salesman','order_booker','delivery_man') NO
- amount DECIMAL(10,2) NO
- advance_date DATE NO
- note TEXT YES NULL
- recorded_by INT UNSIGNED FK NO -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- INDEX idx_staff_date (staff_id, staff_type, advance_date)
- On INSERT: increment salary_records.total_advances_paid for matching month/year

## Group K - Expenses & Audit Log

### expenses - Business expenses

- id INT UNSIGNED PK NO AUTO_INCREMENT
- expense_type ENUM('fuel','daily_allowance','vehicle_maintenance','office','other') NO
- amount DECIMAL(10,2) NO
- expense_date DATE NO
- related_user_id INT UNSIGNED FK YES NULL -> users.id
- note TEXT YES NULL
- recorded_by INT UNSIGNED FK NO -> users.id
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- INDEX idx_type_date (expense_type, expense_date)

### audit_log - Immutable significant actions

- id INT UNSIGNED PK NO AUTO_INCREMENT
- user_id INT UNSIGNED FK NO -> users.id
- action VARCHAR(100) NO
- entity_type VARCHAR(50) NO
- entity_id INT UNSIGNED YES NULL
- old_value JSON YES NULL
- new_value JSON YES NULL
- ip_address VARCHAR(45) YES NULL
- created_at DATETIME NO DEFAULT CURRENT_TIMESTAMP

Constraints & Indexes:

- INDEX idx_user_date (user_id, created_at)
- INDEX idx_entity (entity_type, entity_id)
- Append-only; no UPDATE/DELETE allowed
- FOREIGN KEY (user_id) REFERENCES users(id)

## Group L - Supporting Tables

### shop_last_prices - Latest per-shop per-product price reference

- id INT UNSIGNED PK NO AUTO_INCREMENT
- shop_id INT UNSIGNED FK NO -> shops.id
- product_id INT UNSIGNED FK NO -> products.id
- last_price DECIMAL(10,2) NO
- updated_at DATETIME NO DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

Constraints & Indexes:

- UNIQUE KEY uq_shop_product (shop_id, product_id)
- FOREIGN KEY (shop_id) REFERENCES shops(id)
- FOREIGN KEY (product_id) REFERENCES products(id)
- Updated automatically on bill creation/conversion

### company_profile - Shakeel Traders profile printed on bills

- id INT UNSIGNED PK NO AUTO_INCREMENT
- company_name VARCHAR(200) NO
- owner_name VARCHAR(100) YES NULL
- address TEXT YES NULL
- phone_1 VARCHAR(20) YES NULL
- phone_2 VARCHAR(20) YES NULL
- email VARCHAR(100) YES NULL
- gst_ntn VARCHAR(50) YES NULL
- logo_path VARCHAR(500) YES NULL
- updated_at DATETIME NO DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

Constraints & Indexes:

- Single-row table; always use id=1

---

CONFIDENTIAL - Internal Development Use Only
