# Shakeel Traders Distribution ERP System

## Overview
A comprehensive, offline-first distribution management system built for Shakeel Traders. This system manages three sales channels: Order Booker Sales, Salesman (Van) Sales, and Direct Shop Sales.

## Version
1.2 | April 2026

## Technology Stack
- **Backend**: Node.js + Express
- **View Engine**: EJS
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Icons**: Font Awesome 6.4.0
- **Database**: MySQL (to be integrated)
- **Architecture**: MVC Pattern

## Features

### User Roles
1. **Admin** (Web Panel Only)
   - Full system access
   - Stock management
   - Order approval and bill generation
   - Cash management
   - Reports and analytics

2. **Order Booker** (Mobile App)
   - Book orders in the field
   - Record cash recoveries
   - Offline-capable operations

3. **Salesman** (Mobile App)
   - Stock issuance and returns
   - Van sales management
   - Offline-capable operations

4. **Delivery Man** (No Login)
   - Managed by admin
   - Cash collection tracking

### Core Modules

#### 1. Dashboard
- Real-time KPIs for all three sales channels
- Performance metrics for order bookers and salesmen
- Alerts and notifications
- Outstanding receivables tracking

#### 2. Company Profile
- Company information management
- Logo and branding
- Bill header configuration

#### 3. User Management
- Order bookers management
- Salesmen management
- User activation/deactivation

#### 4. Route Management
- Create and manage routes
- Assign shops to routes
- Route-based organization

#### 5. Route Assignment
- Daily route assignments to order bookers
- Assignment history and tracking
- Conflict prevention

#### 6. Shop Management
- Shop database with full details
- Shop ledger tracking
- Price edit permissions
- Shop advance management
- CSV import capability

#### 7. Product Management
- SKU-based product tracking
- Carton and loose unit management
- Retail and wholesale pricing
- Low stock alerts

#### 8. Stock Management
- Warehouse stock overview
- Manual stock addition
- Supplier stock receipts
- Salesman issuance approvals
- Salesman return approvals
- Stock requirement reports

#### 9. Order Management
- Pending orders review
- Order to bill conversion
- Stock adjustment handling
- Consolidated stock view

#### 10. Direct Shop Sales
- Instant bill creation
- Immediate stock deduction
- Shop advance auto-deduction

#### 11. Cash Recovery & Bill Settlement
- Outstanding bills management
- Bill assignment to order bookers
- Delivery man settlement
- Recovery verification
- Recovery history

#### 12. Supplier Management
- Supplier database
- Advance payment tracking
- Stock receipt management
- Claims tracking and clearance

#### 13. Centralized Cash Screen
- All cash sources in one view
- Salesman sales cash
- Recovery cash
- Delivery man collections

#### 14. Staff Salary Management
- Salary tracking for all staff types
- Advance payments
- Month-end clearance

#### 15. Expenses Management
- Expense categorization
- Staff-related expenses
- Expense history

#### 16. Reports Hub
- Daily/Monthly sales reports
- Performance reports
- Stock reports
- Financial reports
- Excel export capability

#### 17. Database Backup
- Automated daily backups
- Manual backup option
- Backup history
- Restore functionality

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MySQL database

### Setup Steps

1. Clone or extract the project
```bash
cd shakeel-traders-erp
```

2. Install dependencies
```bash
npm install
```

3. Configure database (to be added)
- Update database credentials in config file
- Run database migrations

4. Start the server
```bash
npm start
```

5. Access the application
```
http://localhost:3000
```

## Default Login Credentials
- **Username**: admin
- **Password**: admin123
(Change after first login)

## Project Structure
```
shakeel-traders-erp/
├── docs/                          # Documentation files
├── node_modules/                  # Dependencies
├── public/                        # Static assets
│   ├── css/
│   │   └── style.css             # Main stylesheet
│   └── js/
│       └── main.js               # Client-side JavaScript
├── views/                         # EJS templates
│   ├── pages/                    # Page templates
│   │   ├── dashboard.ejs
│   │   ├── company-profile.ejs
│   │   ├── users.ejs
│   │   ├── routes.ejs
│   │   ├── shops.ejs
│   │   ├── products.ejs
│   │   ├── stock.ejs
│   │   ├── orders.ejs
│   │   ├── direct-sales.ejs
│   │   ├── recovery.ejs
│   │   ├── suppliers.ejs
│   │   ├── cash.ejs
│   │   ├── salary.ejs
│   │   ├── expenses.ejs
│   │   ├── reports.ejs
│   │   ├── backup.ejs
│   │   └── ... (additional pages)
│   ├── partials/                 # Reusable components
│   │   ├── sidebar.ejs
│   │   └── topbar.ejs
│   ├── layout.ejs                # Main layout
│   └── login.ejs                 # Login page
├── server.js                      # Express server
├── package.json                   # Dependencies
└── README.md                      # This file
```

## Design Principles

### Color Scheme
- **Primary Navy**: #1B2A47
- **Secondary Blue**: #2A4365
- **Accent Gold**: #C0A062
- **Success Green**: #10B981
- **Warning Orange**: #F59E0B
- **Danger Red**: #EF4444
- **Info Blue**: #3B82F6

### UI Components
- Professional gradient cards
- Interactive tables with hover effects
- Modal dialogs for forms
- Toast notifications
- Responsive design
- Icon-based navigation

## Business Rules

### Key Rules
- System operates 100% offline after morning sync
- Every product must have unique SKU
- Warehouse stock can never go negative
- Three sales channels tracked separately
- Order booking and cash recovery are independent tasks
- Shop advances auto-deduct from bills
- Supplier advances auto-deduct from stock receipts

### Daily Workflow
1. **Morning**: Salesman stock issuance, order booker sync
2. **During Day**: Order booking, direct sales, route assignments
3. **Evening**: Salesman returns, order booker sync, order conversion
4. **Night**: Automated backup

## API Endpoints (Current)

### Authentication
- `GET /` - Login page
- `POST /login` - Login handler

### Dashboard
- `GET /dashboard` - Main dashboard

### Company
- `GET /company-profile` - Company profile management

### Users
- `GET /users` - User management hub
- `GET /users/order-bookers` - Order bookers list
- `GET /users/salesmen` - Salesmen list

### Routes
- `GET /routes` - Routes list
- `GET /routes/:id` - Route details
- `GET /route-assignment` - Route assignment

### Shops
- `GET /shops` - Shops list
- `GET /shops/:id` - Shop details
- `GET /shops/:id/ledger` - Shop ledger

### Products
- `GET /products` - Products list

### Stock
- `GET /stock` - Stock overview
- `GET /stock/add-manual` - Manual stock addition
- `GET /stock/add-supplier` - Supplier stock receipt
- `GET /stock/pending-issuance` - Pending issuances
- `GET /stock/pending-returns` - Pending returns
- `GET /stock/requirement-report` - Stock requirements

### Orders
- `GET /orders` - Orders hub
- `GET /orders/pending` - Pending orders
- `GET /orders/:id` - Order details
- `GET /orders/converted-bills` - Converted bills

### Direct Sales
- `GET /direct-sales` - Direct sales list
- `GET /direct-sales/new` - New direct bill

### Recovery
- `GET /recovery` - Recovery hub
- `GET /recovery/outstanding-bills` - Outstanding bills
- `GET /recovery/delivery-settlement` - Delivery settlement
- `GET /recovery/pending-verifications` - Pending verifications
- `GET /recovery/history` - Recovery history

### Suppliers
- `GET /suppliers` - Suppliers list
- `GET /suppliers/:id` - Supplier details
- `GET /suppliers/:id/claims` - Supplier claims

### Cash & Finance
- `GET /cash` - Centralized cash screen
- `GET /salary` - Staff salary management
- `GET /expenses` - Expenses management

### Reports & Backup
- `GET /reports` - Reports hub
- `GET /backup` - Backup management

## Future Enhancements
- MySQL database integration
- REST API for mobile app
- Real-time sync mechanism
- Advanced reporting with charts
- Multi-language support
- SMS/Email notifications
- Barcode scanning
- Print templates customization

## Support
For technical support or questions, contact the development team.

## License
Proprietary - Shakeel Traders Internal Use Only

---

**Built with ❤️ for Shakeel Traders**
