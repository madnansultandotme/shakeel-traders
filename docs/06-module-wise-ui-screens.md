# 06. Module-Wise UI Screens (SRS-Based)

## Objective

This document defines module-wise UI screens for the Shakeel Traders Distribution Order System, aligned with SRS v1.2 and DRD v1.2.

## Design Principles

- Three sales channels always visible and separated: Order Booker, Salesman, Direct Shop.
- Offline-first mobile behavior: local save, later sync, clear sync status.
- Approval workflows must be explicit: Pending, Approved, Rejected.
- Cash flows must be traceable to source (bill, recovery, salesman return, delivery man collection).
- Every critical action must surface audit context and confirmation.

---

## A. Web Admin Panel Screens

## A1. Auth and Session

### Login Screen

- Fields: Username, Password.
- Actions: Login.
- States: Invalid credentials, user deactivated, server unavailable.

### Session Guard

- Applied to all pages.
- Behavior: Redirect to login on session expiry.

---

## A2. Dashboard

### Dashboard Home

- KPI cards:
  - Today Sales: Order Booker, Salesman, Direct Shop.
  - Outstanding Receivables.
  - Supplier Advance Balances.
- Performance widgets:
  - Order Booker performance.
  - Salesman performance.
- Alerts widget:
  - Low stock.
  - Pending issuance approvals.
  - Pending return approvals.
  - Pending recovery verifications.
- Filters: Today, Month, Custom Date Range.

---

## A3. Company Profile

### Company Profile Form

- Fields: Company Name, Owner Name, Address, Phone 1/2, Email, GST/NTN, Logo.
- Actions: Save profile, Replace logo.
- Preview: Bill header preview.

---

## A4. User Management

### Order Booker List

- Table columns: Name, Username, Contact, Status, Created At.
- Actions: Add, Edit, Deactivate/Activate.

### Salesman List

- Same structure as order bookers.

### Add/Edit User Modal

- Fields: Full Name, Username, Password (required on create), Contact, Role.
- Validation: Unique username.

---

## A5. Route Management and Assignment

### Route List

- Columns: Route Name, Shop Count, Status.
- Actions: Add route, Edit route, Deactivate.

### Route Detail

- Sections: Assigned shops, Available shops.
- Actions: Add shop to route, Remove shop.

### Route Assignment Screen

- Inputs: Date, Order Booker, Multi-select Routes.
- Actions: Assign.
- Validation: One route cannot be assigned to multiple bookers on same date.

### Assignment Reports

- Views: By Date, By Booker.

---

## A6. Shop Management

### Shop List

- Columns: Shop Name, Route, Type, Outstanding, Status.
- Filters: Route, Type, Balance state.
- Actions: Add Shop, CSV Import, Edit.

### Shop Detail

- Fields: Name, Owner, Phone, Address, Route, Type.
- Price edit controls: Enabled, Min %, Max %.

### Shop Ledger Screen

- Running balance header.
- Ledger table: Date, Entry Type, Debit, Credit, Balance After, Reference.
- Actions: Add Advance, Export.

### Add Shop Advance Modal

- Fields: Amount, Date, Payment Method, Note.
- Action: Save advance.

---

## A7. Product Management

### Product List

- Columns: SKU, Name, Brand, Stock (Cartons/Loose), Retail, Wholesale, Active.
- Actions: Add Product, Edit Product, Activate/Deactivate.

### Product Form

- Fields: SKU (required unique), Name, Brand, Units per Carton, Retail Price, Wholesale Price, Low Stock Threshold.
- Validation: SKU uniqueness, non-negative numeric fields.

---

## A8. Stock Management

### Stock Overview

- Table: Product, Current Cartons, Current Loose, Last Movement.
- Actions: View movement history.

### Stock Movement History

- Columns: Date/Time, Product, Movement Type, In/Out, Balance After, Reference, Admin.

### Add Stock Manual

- Fields: Product, Cartons, Loose, Date, Note.
- Action: Add stock.

### Add Stock from Supplier

- Step 1: Select Supplier.
- Step 2: Add multiple product lines.
- Step 3: Review total value and submit.

### Pending Issuance Requests

- Show salesman request with line items.
- Actions: Approve, Reject.

### Pending Return Requests

- Show issued vs returned vs sold.
- Show system sale value + editable final sale value.
- Actions: Approve, Reject.

### Stock Requirement Report

- Inputs: Order Booker, Date.
- Output: Consolidated required quantities for pending orders.

---

## A9. Order Management

### Pending Orders

- Columns: Order ID, Booker, Route, Shop, Items, Status, Created At.
- Filters: Date, Booker, Route, Shop, Status.
- Actions: View, Edit quantities, Convert to Bill, Reject.

### Order Detail

- Shows item lines with ordered and final quantities.
- Shows stock adjustment note.

### Converted Bills

- Columns: Bill Number, Bill Type, Shop, Date, Net, Paid, Outstanding, Status.
- Actions: View, Print.

### Consolidated Stock View

- Product-wise pending order demand.

---

## A10. Direct Shop Sales

### New Direct Bill

- Inputs: Shop, Products (SKU/name search), Quantities, Unit Price.
- Summary: Gross, Advance Deducted, Net.
- Action: Create bill (immediate stock deduction).

### Direct Bills List

- Filters: Date range, Shop.
- Actions: View, Print.

---

## A11. Cash Recovery and Bill Settlement

### Outstanding Bills

- Columns: Bill Number, Shop, Bill Date, Net, Paid, Outstanding, Status.
- Actions: Multi-select bills, Assign to Booker.
- Assignment inputs: Booker, Assigned Date.

### Delivery Man Settlement

- Inputs: Delivery Man, Bill, Amount Collected, Date.
- Actions: Record settlement.
- Outcomes: Full clear or partial remain outstanding.

### Pending Recovery Verifications

- Columns: Assignment, Shop, Bill, Collected Amount, Payment Method, Booker, Sync Time.
- Actions: Verify, Reject.

### Recovery History

- Filters: Date, Booker, Shop, Bill, Status.

---

## A12. Supplier and Claims Management

### Supplier List

- Columns: Supplier Name, Current Advance Balance, Status.
- Actions: Add supplier, Open details.

### Supplier Detail

- Tabs: Ledger, Advances, Stock Receipts, Claims.

### Record Supplier Advance

- Fields: Amount, Date, Payment Method, Note.

### New Claim

- Fields: Date, Reason, Product lines, Quantities, Claim Value.
- Actions: Save claim, Mark cleared.

---

## A13. Centralized Cash Screen

### Cash Daily/Monthly

- Columns: Entry Type, Amount, Date, Source Reference, Recorded By.
- Summary cards:
  - Salesman Sales Cash.
  - Recovery Cash.
  - Delivery Man Collection Cash.
  - Total Cash.

---

## A14. Staff Salary Management

### Salary Tabs

- Tabs: Salesmen, Order Bookers, Delivery Men.
- Columns: Staff, Month, Year, Basic Salary, Advances Paid, Remaining, Cleared.
- Actions: Add salary record, Add advance, Month clearance.

### Add Salary Advance Modal

- Fields: Staff, Amount, Date, Note.

---

## A15. Expenses Management

### Expense List

- Columns: Type, Amount, Date, Related User, Note, Recorded By.
- Filters: Type, Date range, Related User.
- Action: Add expense.

### Expense Form

- Fields: Expense Type, Amount, Date, Related User (optional), Note.

---

## A16. Reports and Backup

### Reports Hub

- Report selector with parameters and export action.
- All reports export to Excel.

### Backup Settings

- Input: Daily backup time.
- Actions: Save schedule, Trigger manual backup.

### Backup History

- Columns: File Name, Timestamp, Size.
- Actions: Download, Restore.

---

## B. Mobile App Screens

## B1. Shared Screens

### Connection Setup

- Fields: Server IP, Port.
- Actions: Test Connection, Save.
- Guard: Login inaccessible until successful test.

### Login

- Fields: Username, Password.
- Actions: Login.
- State: Show role-based home after login.

---

## B2. Order Booker Screens

### Home

- Cards: Routes assigned, Orders recorded, Recovery bills assigned, Pending sync items.
- Actions: Sync Now.
- Footer info: Last sync date/time.

### Routes

- Route list for today.
- Route detail: Shop list with recovery indicator.

### Order Booking

- Product search by SKU/name.
- Item card: SKU, product name, current price, last shop price.
- Inputs: Cartons, Loose Units, Unit Price (if allowed).
- Actions: Save order offline.

### Recovery Tab

- Assigned bills list (independent of routes).
- Bill detail: Enter collected amount and payment method.
- Actions: Save offline.

### Sync Screen

- Modes: Morning download, Mid-day assignment refresh, Evening upload.
- Progress list: Success/Failed per item.
- Post-sync notifications: Stock adjustments and recovery upload summary.

### Today Summary

- Orders list + statuses.
- Recoveries list + statuses.

---

## B3. Salesman Screens

### Home

- Issuance status.
- Return status.
- Cash collected value.
- Action: Sync Now.

### Stock Issuance

- Product search.
- Inputs: Cartons, Loose.
- Status: Pending after submit, read-only thereafter.

### Stock Return

- Pre-filled issued lines.
- Inputs: Returned quantities.
- Auto: Sold quantity and sale value.
- Optional input: Cash collected.
- Status: Pending after submit.

### Sync Screen

- Upload issuance and return.
- Download latest product and stock data.

### Today Summary

- Issuance details.
- Return details.
- Approval states.

---

## C. Common UI Patterns

- Confirmation modal for critical actions: approve, reject, convert, restore backup.
- Sticky filter bars on list-heavy pages.
- Empty states with clear next actions.
- Toast + inline validation messages.
- Print-friendly bill preview screen.
- Audit ribbon on critical detail screens showing created/updated/approved metadata.
