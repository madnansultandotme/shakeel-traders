# 03. Web Admin Panel Detailed Requirements

## 7. Web Admin Panel - Detailed Requirements

All web admin pages require authenticated admin session.

### 7.1 Dashboard

- Sales Summary: daily/monthly split for Order Booker Sales, Salesman Sales, Direct Shop Sales
- Order Booker Performance: orders booked, bills converted, recoveries collected, recovery bills assigned
- Salesman Performance: issued, returned, sold, sale value
- Alerts Panel: low stock, pending issuance/return/recovery verification
- Financials Summary: outstanding receivables and supplier advances

### 7.2 Company Profile

- Company name, owner, address, phone, email, GST/NTN, logo
- Auto-prints on bills and reports

### 7.3 User Management

- Order Bookers: add/edit/deactivate (no hard delete)
- Salesmen: add/edit/deactivate (no hard delete)

### 7.4 Route Management

- Create/edit/deactivate routes
- Assign/remove shops within selected route

### 7.5 Route Assignment

- Per-day assignment of one or more routes to one order booker
- Each route can only be assigned once per day
- Views by date and by order booker

### 7.6 Shop Management

- All Shops: filter/search + add single or CSV import
- Shop Details: metadata and price-edit permissions (enable/disable, min %, max %)
- Shop Ledger: full chronological ledger with current balance and export option

### 7.7 Product Management

- Unique mandatory SKU
- Add/edit/activate/deactivate
- Track stock and prices

### 7.8 Stock Management

- Stock Overview: current stock and movement history
- Manual stock add
- Add stock from supplier with advance deduction and ledger logging
- Pending issuance approvals
- Pending return approvals with editable final sale value
- Stock requirement report per order booker

### 7.9 Order Management

- Pending orders with filters and optional quantity edits
- Convert to bill one order at a time
- Converted bills list with print support (CBL Salesflo format)
- Consolidated stock view for preparation

### 7.10 Direct Shop Sales

- New bill from shop + products + quantities
- Immediate stock deduction
- Bill tagged as Direct Shop Sale and posted to shop ledger

### 7.11 Cash Recovery and Bill Settlement

- Outstanding bills pool with independent assignment to any order booker
- Delivery man bill settlement flow
- Pending recovery verifications by admin
- Full recovery history

### 7.12 Supplier / Company Management

- Supplier list and balances
- Supplier ledger details
- Record advance payments
- Claims with clear status and advance credit on clearance

### 7.13 Centralized Cash Screen

- Daily and monthly breakdown of Salesman Sales Cash, Recovery Cash, Delivery Man Cash

### 7.14 Staff Salary Management

- Salesmen, Order Bookers, Delivery Men salary workflows
- Monthly salary, advances, running balance, month-end clearance
- Delivery men managed here only (no login)

### 7.15 Expenses Management

- Expense list and filters
- Add expense (type, amount, date, related user optional, note)

### 7.16 Reports

- Daily/monthly sales
- Order booker performance
- Salesman performance
- Stock movement and stock requirement
- Shop ledger
- Cash recovery
- Supplier advance and stock
- Staff salary
- Claims
- Centralized cash flow
- Excel export for reports

### 7.17 Database Backup

- Configure daily auto-backup time
- Backup history with download
- Restore from selected backup

Note: This is a structured split of Section 7. Refer to distribution-order-system-srs-v1.2.md for full table text.
