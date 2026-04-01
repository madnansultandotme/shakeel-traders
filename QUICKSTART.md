# Quick Start Guide - Shakeel Traders ERP

## Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Server
```bash
npm start
```

### Step 3: Open Your Browser
Navigate to: `http://localhost:3000`

### Step 4: Login
- **Username**: admin
- **Password**: admin123

## What You'll See

### Dashboard
The main dashboard shows:
- Today's sales across all three channels (Order Booker, Salesman, Direct Shop)
- Outstanding receivables
- Performance metrics
- Alerts and notifications

### Navigation
Use the left sidebar to access all modules:
- 📊 Dashboard - Overview and KPIs
- 🏢 Company Profile - Business information
- 👥 User Management - Order bookers and salesmen
- 🗺️ Route Management - Geographic organization
- 📋 Route Assignment - Daily assignments
- 🏪 Shop Management - Customer database
- 📦 Product Management - Inventory items
- 📊 Stock Management - Warehouse operations
- 📝 Order Management - Order processing
- 💰 Direct Shop Sales - Instant billing
- 💵 Cash Recovery - Payment collection
- 🚚 Supplier Management - Vendor relations
- 💸 Centralized Cash - All cash flows
- 💼 Staff Salary - Payroll management
- 🧾 Expenses - Cost tracking
- 📈 Reports - Analytics and exports
- 💾 Backup & Settings - Data protection

## Key Features to Try

### 1. Create a New Shop
1. Go to Shop Management
2. Click "Add Shop"
3. Fill in shop details
4. Save

### 2. Add a Product
1. Go to Product Management
2. Click "Add Product"
3. Enter SKU, name, and prices
4. Save

### 3. View Stock
1. Go to Stock Management
2. See current warehouse inventory
3. Check low stock alerts

### 4. Process an Order
1. Go to Order Management
2. View pending orders
3. Click "Convert to Bill"
4. Order becomes a bill

### 5. Manage Cash Recovery
1. Go to Cash Recovery
2. View outstanding bills
3. Assign bills to order bookers
4. Track recoveries

### 6. Generate Reports
1. Go to Reports Hub
2. Select report type
3. Click "Generate"
4. Export to Excel

## Sample Data

The system comes with sample data for demonstration:
- 3 Order Bookers (Ahmed Ali, Hassan Khan, Bilal Raza)
- 3 Salesmen (Imran Saleem, Kamran Iqbal, Nadeem Abbas)
- 3 Routes (Gulberg, Model Town, Johar Town)
- 2 Shops (Al-Madina Store, Bismillah Traders)
- 3 Products (Coca Cola, Pepsi, Sprite)
- 2 Suppliers (CBL, PepsiCo)

## Common Tasks

### Morning Routine
1. Approve salesman stock issuance requests
2. Assign routes to order bookers
3. Check stock levels

### During the Day
1. Create direct shop sales as needed
2. Assign recovery bills to order bookers
3. Monitor alerts

### Evening Routine
1. Review and convert pending orders to bills
2. Approve salesman return requests
3. Verify cash recoveries
4. Record delivery man settlements

### End of Day
1. Review centralized cash screen
2. Check dashboard summary
3. System auto-backup at configured time

## Tips for Best Experience

### Navigation
- Use the sidebar for main navigation
- Breadcrumbs show your current location
- Back buttons return to previous screens

### Data Entry
- Required fields marked with *
- Forms validate before submission
- Toast notifications confirm actions

### Tables
- Click column headers to sort
- Use search boxes to filter
- Hover for row highlighting

### Modals
- Click outside or X to close
- Cancel button discards changes
- Save button commits changes

### Filters
- Use date ranges for reports
- Filter by user, route, or shop
- Clear filters to see all data

## Keyboard Shortcuts

- `Ctrl + /` - Focus search (when available)
- `Esc` - Close modal
- `Enter` - Submit form

## Mobile App (Coming Soon)

The mobile app for Order Bookers and Salesmen will:
- Sync with this server
- Work offline after morning sync
- Upload data in evening sync

## Need Help?

### Check the Documentation
- Full documentation in `/docs` folder
- Business rules in `02-business-rules-and-user-stories.md`
- UI screens in `06-module-wise-ui-screens.md`

### Common Issues

**Can't login?**
- Check username and password
- Ensure server is running
- Check console for errors

**Page not loading?**
- Refresh the browser
- Check server console
- Verify route exists

**Data not saving?**
- Check required fields
- Look for validation errors
- Check browser console

## Next Steps

1. **Customize Company Profile**
   - Add your logo
   - Update contact information
   - Configure bill header

2. **Add Your Data**
   - Create routes
   - Add shops
   - Import products
   - Add users

3. **Configure Backup**
   - Set backup time
   - Test manual backup
   - Verify backup location

4. **Train Your Team**
   - Show them the dashboard
   - Walk through daily tasks
   - Practice common workflows

## Development Mode

For development with auto-reload:
```bash
npm run dev
```

This requires nodemon:
```bash
npm install --save-dev nodemon
```

## Port Configuration

Default port is 3000. To change:
1. Open `server.js`
2. Modify `const PORT = 3000;`
3. Restart server

## Browser Compatibility

Tested on:
- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+

## System Requirements

- Node.js 14 or higher
- 2GB RAM minimum
- 500MB disk space
- Modern web browser

## Support

For questions or issues:
1. Check documentation
2. Review error messages
3. Contact development team

---

**Happy Managing! 🚀**
