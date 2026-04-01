# 02. Business Rules and Day Walkthrough User Stories

## 5. Business Rules (Master List)

| Rule ID | Rule Description |
|---|---|
| BR-01 | System operates on one local office computer. No internet required for daily operations. |
| BR-02 | Mobile app must show a "Connect to Server" screen before login. Requires IP address and port. Test Connection button must succeed before login is accessible. |
| BR-03 | Every product must have a unique SKU Code. SKU is the primary product identifier. |
| BR-04 | Stock is organized as Routes. A route contains one or more shops. Route assignment is for ORDER BOOKING ONLY and is separate from cash recovery assignment. |
| BR-05 | Warehouse stock can never go negative under any circumstance. |
| BR-06 | Salesman stock issuance must be verified by admin before warehouse stock is deducted. |
| BR-07 | Salesman stock return must be verified by admin before: (a) return stock is added back to warehouse, and (b) net sale value is finalized. |
| BR-08 | Salesman sales value is calculated by the system at retail price per product sold. Admin can review and edit before final approval. |
| BR-09 | Salesman has no assigned shops. Sales value is calculated from (issued minus returned) quantities x retail price. |
| BR-10 | On evening sync, if a product is completely out of stock it is removed from the order. If partial stock is available, the quantity is reduced to available amount. Order booker receives an itemized notification of all changes. |
| BR-11 | Orders are converted to bills one-to-one (one bill per order). Multiple orders from the same shop create multiple bills. |
| BR-12 | When admin converts an order to a bill, ordered stock is deducted from warehouse at that moment. |
| BR-13 | Direct Shop Sales deduct stock immediately upon bill creation. |
| BR-14 | Shop advance payments can only be recorded by admin. Order bookers cannot record shop advances. |
| BR-15 | When any bill is created for a shop with an advance balance, the system automatically deducts the bill amount from the shop's advance balance. Remaining outstanding or remaining advance is clearly shown. |
| BR-16 | Bills paid in full on the same day by the delivery man are cleared directly by admin. These do not go through the cash recovery tab. |
| BR-17 | Bills with outstanding amounts are placed in the outstanding pool. Admin assigns individual bills to order bookers for cash recovery independently of route assignment. |
| BR-18 | ORDER BOOKING vs CASH RECOVERY are two completely independent tasks. Admin can assign routes (for order booking) and recovery bills (for cash recovery) to the same or different order bookers. |
| BR-19 | Cash recovery assignment is not tied to any route or geography. Admin selects specific bills and assigns them to any order booker regardless of which routes that booker has been assigned. |
| BR-20 | If recovery bills are assigned after morning sync, they download on next sync (mid-day/evening). If assigned before morning sync, they download in morning sync. |
| BR-21 | Recovery bills are same-day action items. Midnight server-side job auto-returns unrecovered bills to outstanding pool. |
| BR-22 | Each shop has one chronological ledger of bills, payments, recoveries, advances, and adjustments. |
| BR-23 | Supplier payment flow: advance paid first -> stock received later -> stock value deducted from advance balance. |
| BR-24 | Supplier claims are recorded but not added to warehouse stock. Cleared claims add value back to supplier advance. |
| BR-25 | Salary tracking with partial payments applies to Salesmen, Order Bookers, and Delivery Men. |
| BR-26 | Daily automatic MySQL backup is mandatory. |
| BR-27 | Every critical action is logged with date, time, and user. |
| BR-28 | All three sales categories are tracked and displayed separately in dashboards and reports. |

## 6. Business Rules - Day Walkthrough (User Stories)

### 6.1 Morning - Stock Addition from Supplier

- US-01: Admin receives stock from supplier and records stock receipt; warehouse stock increases and supplier advance decreases.

### 6.2 Morning - Order Booker Starts His Day

- US-02: Order Booker morning sync downloads assigned routes, shops, products, prices, stock levels, and recovery assignments made before sync.
- US-03: Order Booker books order by SKU/name with quantity in cartons/loose units, optional price edits (if allowed), and saves offline.

### 6.3 Morning - Salesman Starts His Day

- US-04: Salesman submits one daily issuance request (pending admin approval).
- US-05: Admin approves issuance, then and only then warehouse stock is deducted.

### 6.4 During the Day - Independent Tasks

- US-06: Admin assigns outstanding bills for recovery to any order booker at flexible time, independent of route assignment.

### 6.5 Evening - Salesman Returns

- US-07: Salesman submits return quantities against issued stock; sold quantity auto-calculated.
- US-08: Admin verifies return, may edit sale value, approves; returned stock added back and approved sale value posted to Centralized Cash Screen.

### 6.6 Evening - Order Booker Returns

- US-09: Evening sync uploads orders and recovery entries; server adjusts unavailable stock and sends itemized notices.
- US-10: Admin converts one order to one bill; stock deducted at conversion; bill printable and ledger-posted.
- US-11: Admin records delivery man cash per bill; full clears directly, partial/no payment goes to outstanding pool.
- US-12: Order Booker collects partial/full recoveries and syncs with payment method.
- US-13: Admin verifies recovery entries and updates bill outstanding + ledger + Centralized Cash Screen.

### 6.7 Other Workflows

- US-14: Direct shop sale bill created by admin; stock deducted immediately.
- US-15: Shop advance recorded by admin and auto-deducted from future bills.
- US-16: Supplier advances tracked and auto-adjusted when stock receipts are entered.
- US-17: Supplier claims tracked; not added to warehouse; cleared claims credit supplier advance.
- US-18: Salary and advances managed for salesmen, order bookers, and delivery men with month-end clearance.

Note: For full narrative and acceptance criteria text, refer to distribution-order-system-srs-v1.2.md.
