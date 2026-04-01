const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const { store, helpers } = require('./data/store');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Session configuration
app.use(session({
  secret: 'shakeel-traders-secret-key-2026',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    httpOnly: true
  }
}));

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    next();
  } else {
    res.redirect('/');
  }
};

// Render helper
const renderPage = (res, title, page, data = {}) => {
  res.render('layout', {
    pageTitle: title,
    body: `pages/${page}`,
    user: res.locals.user,
    ...data
  });
};

// Make user available to all views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// ============================================
// AUTHENTICATION ROUTES
// ============================================

app.get('/', (req, res) => {
  if (req.session.user) {
    return res.redirect('/dashboard');
  }
  res.render('login', { error: null });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = helpers.findByUsername(username);
  
  if (user && user.password === password && user.status === 'active') {
    req.session.user = {
      id: user.id,
      username: user.username,
      full_name: user.full_name,
      role: user.role
    };
    res.redirect('/dashboard');
  } else {
    res.render('login', { error: 'Invalid credentials or inactive account' });
  }
});

app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

// ============================================
// DASHBOARD
// ============================================

app.get('/dashboard', requireAuth, (req, res) => {
  // Calculate dashboard metrics
  const todaySales = {
    orderBooker: 75200,
    salesman: 38750,
    directShop: 11500,
    total: 125450
  };
  
  const outstanding = store.bills
    .filter(b => b.payment_status !== 'paid')
    .reduce((sum, b) => sum + b.outstanding_amount, 0);
  
  const supplierAdvances = store.suppliers
    .reduce((sum, s) => sum + s.current_advance_balance, 0);
  
  const lowStockCount = store.products
    .filter(p => p.current_stock_cartons <= p.low_stock_threshold)
    .length;
  
  renderPage(res, 'Dashboard', 'dashboard', {
    todaySales,
    outstanding,
    supplierAdvances,
    lowStockCount,
    orderBookers: store.users.filter(u => u.role === 'order_booker').slice(0, 4),
    salesmen: store.users.filter(u => u.role === 'salesman').slice(0, 3)
  });
});

// ============================================
// COMPANY PROFILE
// ============================================

app.get('/company-profile', requireAuth, (req, res) => {
  renderPage(res, 'Company Profile', 'company-profile', {
    profile: store.companyProfile
  });
});

app.post('/company-profile', requireAuth, (req, res) => {
  store.companyProfile = { ...store.companyProfile, ...req.body };
  res.json({ success: true, message: 'Profile updated successfully' });
});

// ============================================
// USER MANAGEMENT
// ============================================

app.get('/users', requireAuth, (req, res) => {
  const orderBookers = store.users.filter(u => u.role === 'order_booker');
  const salesmen = store.users.filter(u => u.role === 'salesman');
  renderPage(res, 'User Management', 'users', { orderBookers, salesmen });
});

app.get('/users/order-bookers', requireAuth, (req, res) => {
  const users = store.users.filter(u => u.role === 'order_booker');
  renderPage(res, 'Order Bookers', 'users-order-bookers', { users });
});

app.get('/users/salesmen', requireAuth, (req, res) => {
  const users = store.users.filter(u => u.role === 'salesman');
  renderPage(res, 'Salesmen', 'users-salesmen', { users });
});

app.post('/api/users', requireAuth, (req, res) => {
  const { full_name, username, password, contact, role } = req.body;
  
  // Check if username exists
  if (helpers.findByUsername(username)) {
    return res.status(400).json({ success: false, message: 'Username already exists' });
  }
  
  const newUser = helpers.create('users', {
    full_name,
    username,
    password,
    role,
    contact,
    status: 'active'
  });
  
  res.json({ success: true, message: 'User created successfully', user: newUser });
});

app.put('/api/users/:id', requireAuth, (req, res) => {
  const updated = helpers.update('users', req.params.id, req.body);
  if (updated) {
    res.json({ success: true, message: 'User updated successfully', user: updated });
  } else {
    res.status(404).json({ success: false, message: 'User not found' });
  }
});

app.delete('/api/users/:id', requireAuth, (req, res) => {
  const updated = helpers.update('users', req.params.id, { status: 'inactive' });
  if (updated) {
    res.json({ success: true, message: 'User deactivated successfully' });
  } else {
    res.status(404).json({ success: false, message: 'User not found' });
  }
});


// ============================================
// ROUTE MANAGEMENT
// ============================================

app.get('/routes', requireAuth, (req, res) => {
  renderPage(res, 'Route Management', 'routes', { routes: store.routes });
});

app.get('/routes/:id', requireAuth, (req, res) => {
  const route = helpers.findById('routes', req.params.id);
  const shops = store.shops.filter(s => s.route_id === parseInt(req.params.id));
  renderPage(res, 'Route Details', 'route-detail', { route, shops });
});

app.post('/api/routes', requireAuth, (req, res) => {
  const { route_name, description } = req.body;
  const newRoute = helpers.create('routes', {
    route_name,
    description,
    status: 'active',
    shop_count: 0
  });
  res.json({ success: true, message: 'Route created successfully', route: newRoute });
});

app.put('/api/routes/:id', requireAuth, (req, res) => {
  const updated = helpers.update('routes', req.params.id, req.body);
  if (updated) {
    res.json({ success: true, message: 'Route updated successfully', route: updated });
  } else {
    res.status(404).json({ success: false, message: 'Route not found' });
  }
});

// ============================================
// ROUTE ASSIGNMENT
// ============================================

app.get('/route-assignment', requireAuth, (req, res) => {
  const orderBookers = store.users.filter(u => u.role === 'order_booker');
  renderPage(res, 'Route Assignment', 'route-assignment', { 
    routes: store.routes,
    orderBookers 
  });
});

// ============================================
// SHOP MANAGEMENT
// ============================================

app.get('/shops', requireAuth, (req, res) => {
  renderPage(res, 'Shop Management', 'shops', { 
    shops: store.shops,
    routes: store.routes 
  });
});

app.get('/shops/:id', requireAuth, (req, res) => {
  const shop = helpers.findById('shops', req.params.id);
  renderPage(res, 'Shop Details', 'shop-detail', { 
    shop,
    routes: store.routes 
  });
});

app.get('/shops/:id/ledger', requireAuth, (req, res) => {
  const shop = helpers.findById('shops', req.params.id);
  // Sample ledger entries
  const ledgerEntries = [
    { date: '2026-03-25', entry_type: 'bill', reference: '#BILL-2501', debit: 15500, credit: 0, balance: 15500 },
    { date: '2026-03-28', entry_type: 'payment', reference: 'Recovery', debit: 0, credit: 5000, balance: 10500 }
  ];
  renderPage(res, 'Shop Ledger', 'shop-ledger', { shop, ledgerEntries });
});

app.post('/api/shops', requireAuth, (req, res) => {
  const { shop_name, owner_name, contact, address, route_id, shop_type } = req.body;
  const route = helpers.findById('routes', route_id);
  
  const newShop = helpers.create('shops', {
    shop_name,
    owner_name,
    contact,
    address,
    route_id: parseInt(route_id),
    route_name: route.route_name,
    shop_type,
    price_edit_enabled: false,
    price_edit_min_percent: 0,
    price_edit_max_percent: 0,
    current_balance: 0,
    advance_balance: 0,
    status: 'active'
  });
  
  res.json({ success: true, message: 'Shop created successfully', shop: newShop });
});

app.put('/api/shops/:id', requireAuth, (req, res) => {
  const updated = helpers.update('shops', req.params.id, req.body);
  if (updated) {
    res.json({ success: true, message: 'Shop updated successfully', shop: updated });
  } else {
    res.status(404).json({ success: false, message: 'Shop not found' });
  }
});

// ============================================
// PRODUCT MANAGEMENT
// ============================================

app.get('/products', requireAuth, (req, res) => {
  renderPage(res, 'Product Management', 'products', { products: store.products });
});

app.post('/api/products', requireAuth, (req, res) => {
  const { sku_code, product_name, brand, units_per_carton, retail_price, wholesale_price, low_stock_threshold } = req.body;
  
  // Check SKU uniqueness
  if (store.products.find(p => p.sku_code === sku_code)) {
    return res.status(400).json({ success: false, message: 'SKU code already exists' });
  }
  
  const newProduct = helpers.create('products', {
    sku_code,
    product_name,
    brand,
    units_per_carton: parseInt(units_per_carton),
    retail_price: parseFloat(retail_price),
    wholesale_price: parseFloat(wholesale_price),
    low_stock_threshold: parseInt(low_stock_threshold) || 10,
    current_stock_cartons: 0,
    current_stock_loose: 0,
    status: 'active'
  });
  
  res.json({ success: true, message: 'Product created successfully', product: newProduct });
});

app.put('/api/products/:id', requireAuth, (req, res) => {
  const updated = helpers.update('products', req.params.id, req.body);
  if (updated) {
    res.json({ success: true, message: 'Product updated successfully', product: updated });
  } else {
    res.status(404).json({ success: false, message: 'Product not found' });
  }
});

// ============================================
// STOCK MANAGEMENT
// ============================================

app.get('/stock', requireAuth, (req, res) => {
  renderPage(res, 'Stock Overview', 'stock', { products: store.products });
});

app.get('/stock/add-manual', requireAuth, (req, res) => {
  renderPage(res, 'Add Stock Manually', 'stock-add-manual', { products: store.products });
});

app.get('/stock/add-supplier', requireAuth, (req, res) => {
  renderPage(res, 'Add Stock from Supplier', 'stock-add-supplier', { suppliers: store.suppliers });
});

app.get('/stock/pending-issuance', requireAuth, (req, res) => {
  renderPage(res, 'Pending Issuance Requests', 'stock-pending-issuance');
});

app.get('/stock/pending-returns', requireAuth, (req, res) => {
  renderPage(res, 'Pending Return Requests', 'stock-pending-returns');
});

app.get('/stock/requirement-report', requireAuth, (req, res) => {
  const orderBookers = store.users.filter(u => u.role === 'order_booker');
  renderPage(res, 'Stock Requirement Report', 'stock-requirement', { orderBookers });
});

app.post('/api/stock/add-manual', requireAuth, (req, res) => {
  const { product_id, cartons, loose_units } = req.body;
  const product = helpers.findById('products', product_id);
  
  if (product) {
    product.current_stock_cartons += parseInt(cartons);
    product.current_stock_loose += parseInt(loose_units);
    res.json({ success: true, message: 'Stock added successfully' });
  } else {
    res.status(404).json({ success: false, message: 'Product not found' });
  }
});

// ============================================
// ORDER MANAGEMENT
// ============================================

app.get('/orders', requireAuth, (req, res) => {
  renderPage(res, 'Order Management', 'orders', { orders: store.orders });
});

app.get('/orders/pending', requireAuth, (req, res) => {
  const pendingOrders = store.orders.filter(o => o.status === 'pending');
  renderPage(res, 'Pending Orders', 'orders-pending', { orders: pendingOrders });
});

app.get('/orders/:id', requireAuth, (req, res) => {
  const order = helpers.findById('orders', req.params.id);
  renderPage(res, 'Order Details', 'order-detail', { order });
});

app.get('/orders/converted-bills', requireAuth, (req, res) => {
  const convertedBills = store.bills.filter(b => b.bill_type === 'order_booker');
  renderPage(res, 'Converted Bills', 'orders-converted-bills', { bills: convertedBills });
});

app.post('/api/orders/:id/convert', requireAuth, (req, res) => {
  const order = helpers.findById('orders', req.params.id);
  
  if (order && order.status === 'pending') {
    // Create bill
    const billNumber = `BILL-${3000 + store.bills.length}`;
    const newBill = helpers.create('bills', {
      bill_number: billNumber,
      bill_type: 'order_booker',
      shop_id: order.shop_id,
      shop_name: order.shop_name,
      bill_date: new Date().toISOString().split('T')[0],
      gross_amount: order.total_value,
      advance_deducted: 0,
      net_amount: order.total_value,
      paid_amount: 0,
      outstanding_amount: order.total_value,
      payment_status: 'unpaid'
    });
    
    // Update order status
    order.status = 'converted';
    order.converted_bill_id = newBill.id;
    
    res.json({ success: true, message: 'Order converted to bill successfully', bill: newBill });
  } else {
    res.status(400).json({ success: false, message: 'Order cannot be converted' });
  }
});

// ============================================
// DIRECT SHOP SALES
// ============================================

app.get('/direct-sales', requireAuth, (req, res) => {
  const directBills = store.bills.filter(b => b.bill_type === 'direct_shop');
  renderPage(res, 'Direct Shop Sales', 'direct-sales', { bills: directBills });
});

app.get('/direct-sales/new', requireAuth, (req, res) => {
  renderPage(res, 'New Direct Bill', 'direct-sales-new', { 
    shops: store.shops,
    products: store.products 
  });
});

app.post('/api/direct-sales', requireAuth, (req, res) => {
  const { shop_id, items } = req.body;
  const shop = helpers.findById('shops', shop_id);
  
  let grossAmount = 0;
  items.forEach(item => {
    grossAmount += item.quantity * item.unit_price;
  });
  
  const advanceDeducted = Math.min(shop.advance_balance, grossAmount);
  const netAmount = grossAmount - advanceDeducted;
  
  const billNumber = `BILL-${3000 + store.bills.length}`;
  const newBill = helpers.create('bills', {
    bill_number: billNumber,
    bill_type: 'direct_shop',
    shop_id: shop.id,
    shop_name: shop.shop_name,
    bill_date: new Date().toISOString().split('T')[0],
    gross_amount: grossAmount,
    advance_deducted: advanceDeducted,
    net_amount: netAmount,
    paid_amount: 0,
    outstanding_amount: netAmount,
    payment_status: 'unpaid'
  });
  
  // Update shop advance
  shop.advance_balance -= advanceDeducted;
  
  res.json({ success: true, message: 'Direct bill created successfully', bill: newBill });
});

// ============================================
// CASH RECOVERY
// ============================================

app.get('/recovery', requireAuth, (req, res) => {
  const outstandingBills = store.bills.filter(b => b.payment_status !== 'paid');
  renderPage(res, 'Cash Recovery', 'recovery', { bills: outstandingBills });
});

app.get('/recovery/outstanding-bills', requireAuth, (req, res) => {
  const outstandingBills = store.bills.filter(b => b.payment_status !== 'paid');
  renderPage(res, 'Outstanding Bills', 'recovery-outstanding', { bills: outstandingBills });
});

app.get('/recovery/delivery-settlement', requireAuth, (req, res) => {
  renderPage(res, 'Delivery Man Settlement', 'recovery-delivery', { bills: store.bills });
});

app.get('/recovery/pending-verifications', requireAuth, (req, res) => {
  renderPage(res, 'Pending Recovery Verifications', 'recovery-pending');
});

app.get('/recovery/history', requireAuth, (req, res) => {
  renderPage(res, 'Recovery History', 'recovery-history');
});

// ============================================
// SUPPLIER MANAGEMENT
// ============================================

app.get('/suppliers', requireAuth, (req, res) => {
  renderPage(res, 'Supplier Management', 'suppliers', { suppliers: store.suppliers });
});

app.get('/suppliers/:id', requireAuth, (req, res) => {
  const supplier = helpers.findById('suppliers', req.params.id);
  renderPage(res, 'Supplier Details', 'supplier-detail', { supplier });
});

app.get('/suppliers/:id/claims', requireAuth, (req, res) => {
  const supplier = helpers.findById('suppliers', req.params.id);
  renderPage(res, 'Supplier Claims', 'supplier-claims', { supplier });
});

app.post('/api/suppliers', requireAuth, (req, res) => {
  const { supplier_name, contact_person, phone, email, address } = req.body;
  const newSupplier = helpers.create('suppliers', {
    supplier_name,
    contact_person,
    phone,
    email,
    address,
    current_advance_balance: 0,
    status: 'active'
  });
  res.json({ success: true, message: 'Supplier created successfully', supplier: newSupplier });
});

// ============================================
// CENTRALIZED CASH
// ============================================

app.get('/cash', requireAuth, (req, res) => {
  renderPage(res, 'Centralized Cash', 'cash');
});

// ============================================
// STAFF SALARY
// ============================================

app.get('/salary', requireAuth, (req, res) => {
  renderPage(res, 'Staff Salary Management', 'salary');
});

// ============================================
// EXPENSES
// ============================================

app.get('/expenses', requireAuth, (req, res) => {
  renderPage(res, 'Expenses Management', 'expenses', { expenses: store.expenses });
});

app.post('/api/expenses', requireAuth, (req, res) => {
  const { expense_type, amount, expense_date, related_user_type, related_user_id, note } = req.body;
  
  let related_user_name = null;
  if (related_user_id) {
    const user = helpers.findById('users', related_user_id);
    related_user_name = user ? user.full_name : null;
  }
  
  const newExpense = helpers.create('expenses', {
    expense_type,
    amount: parseFloat(amount),
    expense_date,
    related_user_type,
    related_user_id: related_user_id ? parseInt(related_user_id) : null,
    related_user_name,
    note,
    recorded_by: req.session.user.full_name
  });
  
  res.json({ success: true, message: 'Expense added successfully', expense: newExpense });
});

// ============================================
// REPORTS
// ============================================

app.get('/reports', requireAuth, (req, res) => {
  renderPage(res, 'Reports Hub', 'reports');
});

// ============================================
// BACKUP
// ============================================

app.get('/backup', requireAuth, (req, res) => {
  renderPage(res, 'Database Backup', 'backup');
});

// ============================================
// ERROR HANDLING
// ============================================

app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Shakeel Traders ERP System');
  console.log('='.repeat(50));
  console.log(`✓ Server running at http://localhost:${PORT}`);
  console.log(`✓ Environment: Development (In-Memory Data)`);
  console.log(`✓ Login credentials:`);
  console.log(`  - Username: admin`);
  console.log(`  - Password: admin123`);
  console.log('='.repeat(50));
});
