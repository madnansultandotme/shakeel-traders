# Installation Guide - Shakeel Traders ERP v1.2

## Quick Start (5 Minutes)

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Install Dependencies
```bash
npm install
```

This will install:
- express (web server)
- express-session (session management)
- ejs (templating engine)
- body-parser (request parsing)
- bcryptjs (password hashing)
- mysql2 (database driver - for future use)
- multer (file uploads - for future use)
- dotenv (environment variables)

### Step 2: Start the Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

### Step 3: Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

### Step 4: Login
Use these credentials:
- **Username**: admin
- **Password**: admin123

## Current Implementation

### Data Storage
The system currently uses **in-memory data storage** for immediate functionality. This means:
- ✅ All features work immediately without database setup
- ✅ Perfect for development and testing
- ⚠️ Data resets when server restarts
- ⚠️ Not suitable for production

### Available Features
All UI screens and functionality are complete:
- ✅ Authentication & Session Management
- ✅ Dashboard with real-time KPIs
- ✅ Company Profile Management
- ✅ User Management (Order Bookers, Salesmen)
- ✅ Route Management & Assignment
- ✅ Shop Management with Ledger
- ✅ Product Management
- ✅ Stock Management
- ✅ Order Management & Conversion
- ✅ Direct Shop Sales
- ✅ Cash Recovery System
- ✅ Supplier Management
- ✅ Centralized Cash Tracking
- ✅ Staff Salary Management
- ✅ Expenses Management
- ✅ Reports Hub
- ✅ Database Backup UI

## Upgrading to MySQL Database

### Step 1: Install MySQL
Download and install MySQL from: https://dev.mysql.com/downloads/

### Step 2: Create Database
```sql
CREATE DATABASE shakeel_traders_erp;
```

### Step 3: Run Schema
```bash
mysql -u root -p shakeel_traders_erp < database/schema.sql
```

### Step 4: Load Sample Data (Optional)
```bash
mysql -u root -p shakeel_traders_erp < database/seed-data.sql
```

### Step 5: Configure Environment
Copy `.env.example` to `.env` and update:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=shakeel_traders_erp
```

### Step 6: Switch to MySQL Server
Rename `server-complete.js` to `server.js` (backup the old one first)

## Testing the System

### 1. Login
- Navigate to http://localhost:3000
- Login with admin/admin123

### 2. Explore Dashboard
- View sales KPIs
- Check performance metrics
- Review alerts

### 3. Create Test Data
- Add a new route
- Add a shop to the route
- Add a product
- Create an order
- Convert order to bill

### 4. Test User Management
- Add an order booker
- Add a salesman
- Edit user details
- Deactivate a user

### 5. Test Stock Operations
- Add stock manually
- View stock levels
- Check low stock alerts

## Default Test Data

### Users
| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | Admin |
| ahmed.ali | pass123 | Order Booker |
| hassan.khan | pass123 | Order Booker |
| imran.saleem | pass123 | Salesman |

### Routes
- Gulberg Route (25 shops)
- Model Town Route (32 shops)
- Johar Town Route (28 shops)

### Shops
- Al-Madina Store (Gulberg)
- Bismillah Traders (Model Town)
- Rehman Store (Johar Town)

### Products
- Coca Cola 1.5L (SKU001)
- Pepsi 1.5L (SKU002)
- Sprite 1.5L (SKU003) - Low Stock
- Fanta 1.5L (SKU004)
- 7UP 1.5L (SKU005)

### Suppliers
- CBL (Coca Cola Beverages) - Rs. 125,000 advance
- PepsiCo Pakistan - Rs. 100,000 advance

## Troubleshooting

### Port Already in Use
If port 3000 is busy, change it in server-complete.js:
```javascript
const PORT = process.env.PORT || 3001;
```

### Cannot Find Module
Run:
```bash
npm install
```

### Session Not Working
Clear browser cookies and restart server

### Data Not Persisting
This is expected with in-memory storage. Upgrade to MySQL for persistence.

## Development Tips

### Auto-Reload on Changes
```bash
npm run dev
```

### View Console Logs
Check terminal for server logs and browser console for client logs

### Test API Endpoints
Use browser DevTools Network tab or Postman

### Modify Sample Data
Edit `data/store.js` to change initial data

## Production Deployment

### 1. Set Environment to Production
```env
NODE_ENV=production
```

### 2. Use MySQL Database
Follow MySQL upgrade steps above

### 3. Secure Session Secret
Generate a strong random secret:
```env
SESSION_SECRET=your_very_long_random_secret_here
```

### 4. Enable HTTPS
Use a reverse proxy like Nginx

### 5. Set Up Backup Automation
Configure cron job for daily backups

### 6. Monitor Logs
Set up log rotation and monitoring

## Support

### Documentation
- README.md - System overview
- FEATURES_DOCUMENTATION.md - Complete feature list
- IMPLEMENTATION_TRACKER.md - Development status
- QUICKSTART.md - Quick reference guide

### Common Issues
1. **Login fails**: Check username/password
2. **Page not found**: Verify route exists
3. **Data not saving**: Check console for errors
4. **Slow performance**: Upgrade to MySQL

### Getting Help
1. Check documentation files
2. Review console logs
3. Check browser DevTools
4. Contact development team

## Next Steps

1. ✅ Test all features
2. ✅ Add your company data
3. ✅ Create users for your team
4. ✅ Configure routes and shops
5. ✅ Import products
6. ⏳ Upgrade to MySQL (when ready)
7. ⏳ Deploy to production server
8. ⏳ Train your team
9. ⏳ Go live!

---

**System Status**: ✅ Fully Functional  
**Version**: 1.2  
**Last Updated**: April 1, 2026
