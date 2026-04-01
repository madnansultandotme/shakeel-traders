/**
 * In-Memory Data Store
 * Simulates database for immediate functionality
 * Replace with actual MySQL queries later
 */

// Sample data store
const store = {
  // Company Profile
  companyProfile: {
    id: 1,
    company_name: 'Shakeel Traders',
    owner_name: 'Muhammad Shakeel',
    address: '123 Main Street, Lahore, Pakistan',
    phone1: '+92 300 1234567',
    phone2: '+92 321 7654321',
    email: 'info@shakeeltraders.com',
    gst_ntn: '1234567-8',
    logo_path: null
  },

  // Users
  users: [
    { id: 1, full_name: 'Admin User', username: 'admin', password: 'admin123', role: 'admin', contact: '+92 300 0000000', status: 'active' },
    { id: 2, full_name: 'Ahmed Ali', username: 'ahmed.ali', password: 'pass123', role: 'order_booker', contact: '+92 300 1111111', status: 'active' },
    { id: 3, full_name: 'Hassan Khan', username: 'hassan.khan', password: 'pass123', role: 'order_booker', contact: '+92 301 2222222', status: 'active' },
    { id: 4, full_name: 'Bilal Raza', username: 'bilal.raza', password: 'pass123', role: 'order_booker', contact: '+92 302 3333333', status: 'active' },
    { id: 5, full_name: 'Usman Tariq', username: 'usman.tariq', password: 'pass123', role: 'order_booker', contact: '+92 303 4444444', status: 'active' },
    { id: 6, full_name: 'Imran Saleem', username: 'imran.saleem', password: 'pass123', role: 'salesman', contact: '+92 304 5555555', status: 'active' },
    { id: 7, full_name: 'Kamran Iqbal', username: 'kamran.iqbal', password: 'pass123', role: 'salesman', contact: '+92 305 6666666', status: 'active' },
    { id: 8, full_name: 'Nadeem Abbas', username: 'nadeem.abbas', password: 'pass123', role: 'salesman', contact: '+92 306 7777777', status: 'active' }
  ],

  // Routes
  routes: [
    { id: 1, route_name: 'Gulberg Route', description: 'Covers Gulberg I, II, III areas', status: 'active', shop_count: 25 },
    { id: 2, route_name: 'Model Town Route', description: 'Model Town and surrounding areas', status: 'active', shop_count: 32 },
    { id: 3, route_name: 'Johar Town Route', description: 'Johar Town Phase 1 and 2', status: 'active', shop_count: 28 },
    { id: 4, route_name: 'DHA Route', description: 'DHA Phase 1 to 5', status: 'active', shop_count: 35 },
    { id: 5, route_name: 'Cantt Route', description: 'Cantonment area', status: 'active', shop_count: 20 }
  ],

  // Shops
  shops: [
    { id: 1, shop_name: 'Al-Madina Store', owner_name: 'Tariq Mahmood', contact: '+92 300 1111111', address: '123 Main Street, Gulberg', route_id: 1, route_name: 'Gulberg Route', shop_type: 'retail', price_edit_enabled: true, price_edit_min_percent: 0, price_edit_max_percent: 10, current_balance: 15500, advance_balance: 0, status: 'active' },
    { id: 2, shop_name: 'Bismillah Traders', owner_name: 'Asif Ali', contact: '+92 301 2222222', address: '456 Market Road, Model Town', route_id: 2, route_name: 'Model Town Route', shop_type: 'wholesale', price_edit_enabled: true, price_edit_min_percent: 0, price_edit_max_percent: 15, current_balance: 28300, advance_balance: 5000, status: 'active' },
    { id: 3, shop_name: 'Rehman Store', owner_name: 'Abdul Rehman', contact: '+92 302 3333333', address: '789 Plaza, Johar Town', route_id: 3, route_name: 'Johar Town Route', shop_type: 'retail', price_edit_enabled: false, price_edit_min_percent: 0, price_edit_max_percent: 0, current_balance: 8500, advance_balance: 0, status: 'active' },
    { id: 4, shop_name: 'Pak Mart', owner_name: 'Shahid Malik', contact: '+92 303 4444444', address: '321 Center, DHA Phase 2', route_id: 4, route_name: 'DHA Route', shop_type: 'wholesale', price_edit_enabled: true, price_edit_min_percent: 0, price_edit_max_percent: 12, current_balance: 45000, advance_balance: 10000, status: 'active' }
  ],

  // Products
  products: [
    { id: 1, sku_code: 'SKU001', product_name: 'Coca Cola 1.5L', brand: 'Coca Cola', units_per_carton: 24, retail_price: 120, wholesale_price: 110, low_stock_threshold: 10, current_stock_cartons: 150, current_stock_loose: 3600, status: 'active' },
    { id: 2, sku_code: 'SKU002', product_name: 'Pepsi 1.5L', brand: 'PepsiCo', units_per_carton: 24, retail_price: 120, wholesale_price: 110, low_stock_threshold: 10, current_stock_cartons: 120, current_stock_loose: 2880, status: 'active' },
    { id: 3, sku_code: 'SKU003', product_name: 'Sprite 1.5L', brand: 'Coca Cola', units_per_carton: 24, retail_price: 120, wholesale_price: 110, low_stock_threshold: 10, current_stock_cartons: 8, current_stock_loose: 192, status: 'active' },
    { id: 4, sku_code: 'SKU004', product_name: 'Fanta 1.5L', brand: 'Coca Cola', units_per_carton: 24, retail_price: 120, wholesale_price: 110, low_stock_threshold: 10, current_stock_cartons: 95, current_stock_loose: 2280, status: 'active' },
    { id: 5, sku_code: 'SKU005', product_name: '7UP 1.5L', brand: 'PepsiCo', units_per_carton: 24, retail_price: 120, wholesale_price: 110, low_stock_threshold: 10, current_stock_cartons: 110, current_stock_loose: 2640, status: 'active' }
  ],

  // Suppliers
  suppliers: [
    { id: 1, supplier_name: 'CBL (Coca Cola Beverages)', contact_person: 'Salman Ahmed', phone: '+92 300 5555555', email: 'salman@cbl.com', address: 'Industrial Area, Lahore', current_advance_balance: 125000, status: 'active' },
    { id: 2, supplier_name: 'PepsiCo Pakistan', contact_person: 'Imran Malik', phone: '+92 301 6666666', email: 'imran@pepsico.pk', address: 'Factory Area, Lahore', current_advance_balance: 100000, status: 'active' }
  ],

  // Orders
  orders: [
    { id: 1, order_number: 'ORD-1001', order_booker_id: 2, order_booker_name: 'Ahmed Ali', shop_id: 1, shop_name: 'Al-Madina Store', route_id: 1, route_name: 'Gulberg Route', order_date: new Date().toISOString().split('T')[0], total_value: 23040, status: 'pending', items: 8 },
    { id: 2, order_number: 'ORD-1002', order_booker_id: 3, order_booker_name: 'Hassan Khan', shop_id: 2, shop_name: 'Bismillah Traders', route_id: 2, route_name: 'Model Town Route', order_date: new Date().toISOString().split('T')[0], total_value: 37440, status: 'pending', items: 12 }
  ],

  // Bills
  bills: [
    { id: 1, bill_number: 'BILL-2501', bill_type: 'order_booker', shop_id: 1, shop_name: 'Al-Madina Store', bill_date: '2026-03-25', gross_amount: 15500, advance_deducted: 0, net_amount: 15500, paid_amount: 5000, outstanding_amount: 10500, payment_status: 'partial' },
    { id: 2, bill_number: 'BILL-2502', bill_type: 'order_booker', shop_id: 2, shop_name: 'Bismillah Traders', bill_date: '2026-03-28', gross_amount: 33300, advance_deducted: 5000, net_amount: 28300, paid_amount: 10000, outstanding_amount: 18300, payment_status: 'partial' }
  ],

  // Expenses
  expenses: [
    { id: 1, expense_type: 'fuel', amount: 5000, expense_date: new Date().toISOString().split('T')[0], related_user_type: 'salesman', related_user_id: 6, related_user_name: 'Imran Saleem', note: 'Monthly fuel allowance', recorded_by: 'Admin' },
    { id: 2, expense_type: 'maintenance', amount: 8500, expense_date: '2026-03-31', related_user_type: null, related_user_id: null, related_user_name: null, note: 'Vehicle repair', recorded_by: 'Admin' }
  ],

  // Counters
  counters: {
    user: 8,
    route: 5,
    shop: 4,
    product: 5,
    supplier: 2,
    order: 2,
    bill: 2,
    expense: 2
  }
};

// Helper functions
const helpers = {
  getNextId: (entity) => {
    store.counters[entity]++;
    return store.counters[entity];
  },

  findById: (collection, id) => {
    return store[collection].find(item => item.id === parseInt(id));
  },

  findByUsername: (username) => {
    return store.users.find(user => user.username === username);
  },

  create: (collection, data) => {
    const id = helpers.getNextId(collection.replace(/s$/, ''));
    const newItem = { id, ...data };
    store[collection].push(newItem);
    return newItem;
  },

  update: (collection, id, data) => {
    const index = store[collection].findIndex(item => item.id === parseInt(id));
    if (index !== -1) {
      store[collection][index] = { ...store[collection][index], ...data };
      return store[collection][index];
    }
    return null;
  },

  delete: (collection, id) => {
    const index = store[collection].findIndex(item => item.id === parseInt(id));
    if (index !== -1) {
      store[collection].splice(index, 1);
      return true;
    }
    return false;
  }
};

module.exports = { store, helpers };
