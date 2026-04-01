const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Render helper
const renderPage = (res, title, page, data = {}) => {
  res.render('layout', {
    pageTitle: title,
    body: `pages/${page}`,
    ...data
  });
};

// Auth
app.get('/', (req, res) => res.render('login'));
app.post('/login', (req, res) => res.redirect('/dashboard'));

// Dashboard
app.get('/dashboard', (req, res) => renderPage(res, 'Dashboard', 'dashboard'));

// Company Profile
app.get('/company-profile', (req, res) => renderPage(res, 'Company Profile', 'company-profile'));

// User Management
app.get('/users', (req, res) => renderPage(res, 'User Management', 'users'));
app.get('/users/order-bookers', (req, res) => renderPage(res, 'Order Bookers', 'users-order-bookers'));
app.get('/users/salesmen', (req, res) => renderPage(res, 'Salesmen', 'users-salesmen'));

// Route Management
app.get('/routes', (req, res) => renderPage(res, 'Route Management', 'routes'));
app.get('/routes/:id', (req, res) => renderPage(res, 'Route Details', 'route-detail'));
app.get('/route-assignment', (req, res) => renderPage(res, 'Route Assignment', 'route-assignment'));

// Shop Management
app.get('/shops', (req, res) => renderPage(res, 'Shop Management', 'shops'));
app.get('/shops/:id', (req, res) => renderPage(res, 'Shop Details', 'shop-detail'));
app.get('/shops/:id/ledger', (req, res) => renderPage(res, 'Shop Ledger', 'shop-ledger'));

// Product Management
app.get('/products', (req, res) => renderPage(res, 'Product Management', 'products'));

// Stock Management
app.get('/stock', (req, res) => renderPage(res, 'Stock Overview', 'stock'));
app.get('/stock/add-manual', (req, res) => renderPage(res, 'Add Stock Manually', 'stock-add-manual'));
app.get('/stock/add-supplier', (req, res) => renderPage(res, 'Add Stock from Supplier', 'stock-add-supplier'));
app.get('/stock/pending-issuance', (req, res) => renderPage(res, 'Pending Issuance Requests', 'stock-pending-issuance'));
app.get('/stock/pending-returns', (req, res) => renderPage(res, 'Pending Return Requests', 'stock-pending-returns'));
app.get('/stock/requirement-report', (req, res) => renderPage(res, 'Stock Requirement Report', 'stock-requirement'));

// Order Management
app.get('/orders', (req, res) => renderPage(res, 'Order Management', 'orders'));
app.get('/orders/pending', (req, res) => renderPage(res, 'Pending Orders', 'orders-pending'));
app.get('/orders/:id', (req, res) => renderPage(res, 'Order Details', 'order-detail'));
app.get('/orders/converted-bills', (req, res) => renderPage(res, 'Converted Bills', 'orders-converted-bills'));

// Direct Shop Sales
app.get('/direct-sales', (req, res) => renderPage(res, 'Direct Shop Sales', 'direct-sales'));
app.get('/direct-sales/new', (req, res) => renderPage(res, 'New Direct Bill', 'direct-sales-new'));

// Cash Recovery & Bill Settlement
app.get('/recovery', (req, res) => renderPage(res, 'Cash Recovery', 'recovery'));
app.get('/recovery/outstanding-bills', (req, res) => renderPage(res, 'Outstanding Bills', 'recovery-outstanding'));
app.get('/recovery/delivery-settlement', (req, res) => renderPage(res, 'Delivery Man Settlement', 'recovery-delivery'));
app.get('/recovery/pending-verifications', (req, res) => renderPage(res, 'Pending Recovery Verifications', 'recovery-pending'));
app.get('/recovery/history', (req, res) => renderPage(res, 'Recovery History', 'recovery-history'));

// Supplier & Claims Management
app.get('/suppliers', (req, res) => renderPage(res, 'Supplier Management', 'suppliers'));
app.get('/suppliers/:id', (req, res) => renderPage(res, 'Supplier Details', 'supplier-detail'));
app.get('/suppliers/:id/claims', (req, res) => renderPage(res, 'Supplier Claims', 'supplier-claims'));

// Centralized Cash Screen
app.get('/cash', (req, res) => renderPage(res, 'Centralized Cash', 'cash'));

// Staff Salary Management
app.get('/salary', (req, res) => renderPage(res, 'Staff Salary Management', 'salary'));

// Expenses Management
app.get('/expenses', (req, res) => renderPage(res, 'Expenses Management', 'expenses'));

// Reports
app.get('/reports', (req, res) => renderPage(res, 'Reports Hub', 'reports'));

// Backup & Settings
app.get('/backup', (req, res) => renderPage(res, 'Database Backup', 'backup'));

app.listen(PORT, () => {
  console.log(`Shakeel Traders ERP running at http://localhost:${PORT}`);
});
