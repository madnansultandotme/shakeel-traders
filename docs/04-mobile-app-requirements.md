# 04. Mobile App Detailed Requirements

## 8. Mobile App - Detailed Requirements

The app supports two roles: Order Booker and Salesman. It is fully offline-capable after morning sync.

### 8.1 Shared Screens

#### 8.1.1 Connection Screen

- Fields: Server IP, Port (default 3000)
- Test Connection must pass before login is available
- Save connection settings option

#### 8.1.2 Login Screen

- Username/password
- Requires active server connection to login
- Session remains logged in after success

### 8.2 Order Booker Screens

#### 8.2.1 Home Screen

- Date/day
- Routes assigned today
- Orders recorded today
- Recovery bills assigned today
- Pending sync count
- Sync Now action
- Last sync timestamp

#### 8.2.2 Routes Screen

- Today's assigned routes for order booking
- Shops under selected route
- Recovery bill visual indicator at shop level

#### 8.2.3 Order Booking Screen

- Shop and route header
- Product search by SKU/name
- Per product: SKU, name, current price, last shop price
- Quantity in cartons/loose units
- Price editable only if admin enabled with min/max limits
- Order summary and offline save

#### 8.2.4 Recovery Tab

- Shows today's assigned bills independent of route assignments
- Per bill: shop, date, bill no, original amount, outstanding amount
- Enter collected amount and payment method (Cash/Bank Transfer)
- Partial/full collection support
- Offline save
- Unentered bills auto-returned by midnight scheduler
- Mid-day sync can pull assignments created after morning

#### 8.2.5 Sync Screen

- Morning sync download: routes, shops, products, prices, stock, recovery assignments
- Mid-day sync: new recovery assignments
- Evening sync upload: orders + recovery entries
- Per-item sync status and adjustment notifications

#### 8.2.6 Today's Summary Screen

- Read-only list of today's orders and recovery entries
- Sync status per item

### 8.3 Salesman Screens

#### 8.3.1 Home Screen

- Date/day
- Issuance status
- Return status
- Cash collected today
- Sync Now action
- Last sync timestamp

#### 8.3.2 Stock Issuance Screen

- Product search by SKU/name
- Quantity entry in cartons/loose units
- Running totals
- Submit as Pending Admin Approval
- Read-only after submit
- One issuance request per day

#### 8.3.3 Stock Return Screen

- Available only after approved issuance
- Pre-filled issued products
- Return quantity entry
- Auto-calculate sold quantity
- Optional cash collected input
- Submit as Pending Admin Approval
- Read-only after submit

#### 8.3.4 Sync Screen

- Morning sync for stock and product updates
- Upload issuance request
- Upload return request
- Per-item success/failure visibility

#### 8.3.5 Today's Summary Screen

- Read-only issuance and return details with approval statuses

Note: This is a structured split of Section 8. Refer to distribution-order-system-srs-v1.2.md for full detailed text.
