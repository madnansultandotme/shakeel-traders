/**
 * Shakeel Traders ERP - Client-Side JavaScript
 * Version 1.2 | April 2026
 */

// ============================================
// MODAL FUNCTIONS
// ============================================

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
  }
}

// Close modal on outside click
window.onclick = function(event) {
  if (event.target.classList.contains('modal')) {
    event.target.classList.remove('show');
    document.body.style.overflow = 'auto';
  }
}

// Close modal on ESC key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    const modals = document.querySelectorAll('.modal.show');
    modals.forEach(modal => {
      modal.classList.remove('show');
      document.body.style.overflow = 'auto';
    });
  }
});

// ============================================
// CONFIRMATION DIALOG
// ============================================

function confirmAction(message, callback) {
  if (confirm(message)) {
    callback();
  }
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'times-circle' : 'exclamation-circle'}"></i>
    <span>${message}</span>
  `;
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 25px;
    background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#F59E0B'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    display: flex;
    align-items: center;
    gap: 10px;
    animation: slideInRight 0.3s ease;
  `;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================
// FORM VALIDATION
// ============================================

function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;
  
  const inputs = form.querySelectorAll('[required]');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#EF4444';
      isValid = false;
    } else {
      input.style.borderColor = '#E2E8F0';
    }
  });
  
  if (!isValid) {
    showToast('Please fill in all required fields', 'error');
  }
  
  return isValid;
}

// ============================================
// TABLE SEARCH
// ============================================

function searchTable(inputId, tableId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  
  const filter = input.value.toUpperCase();
  const table = document.getElementById(tableId);
  if (!table) return;
  
  const tr = table.getElementsByTagName('tr');
  
  for (let i = 1; i < tr.length; i++) {
    let txtValue = tr[i].textContent || tr[i].innerText;
    if (txtValue.toUpperCase().indexOf(filter) > -1) {
      tr[i].style.display = '';
    } else {
      tr[i].style.display = 'none';
    }
  }
}

// ============================================
// API HELPERS
// ============================================

async function apiRequest(url, method = 'GET', data = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json'
    }
  };
  
  if (data && method !== 'GET') {
    options.body = JSON.stringify(data);
  }
  
  try {
    const response = await fetch(url, options);
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('API Error:', error);
    showToast('An error occurred. Please try again.', 'error');
    return { success: false, message: error.message };
  }
}

// ============================================
// FORM SUBMISSION HANDLERS
// ============================================

function handleFormSubmit(formId, apiUrl, method = 'POST', successMessage = 'Operation successful', redirectUrl = null) {
  const form = document.getElementById(formId);
  if (!form) return;
  
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    if (!validateForm(formId)) return;
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    const result = await apiRequest(apiUrl, method, data);
    
    if (result.success) {
      showToast(successMessage, 'success');
      form.reset();
      
      if (redirectUrl) {
        setTimeout(() => {
          window.location.href = redirectUrl;
        }, 1000);
      }
    } else {
      showToast(result.message || 'Operation failed', 'error');
    }
  });
}

// ============================================
// DELETE/DEACTIVATE HANDLERS
// ============================================

function handleDelete(id, apiUrl, entityName, callback) {
  confirmAction(`Are you sure you want to deactivate this ${entityName}?`, async () => {
    const result = await apiRequest(`${apiUrl}/${id}`, 'DELETE');
    
    if (result.success) {
      showToast(`${entityName} deactivated successfully`, 'success');
      if (callback) callback();
      setTimeout(() => window.location.reload(), 1000);
    } else {
      showToast(result.message || 'Operation failed', 'error');
    }
  });
}

// ============================================
// DYNAMIC PRODUCT ADDITION (Direct Sales)
// ============================================

let directSaleItems = [];

function addProductToDirectSale() {
  const productSelect = document.getElementById('productSelect');
  const cartonsInput = document.getElementById('cartonsInput');
  const looseInput = document.getElementById('looseInput');
  const priceInput = document.getElementById('priceInput');
  
  if (!productSelect || !productSelect.value) {
    showToast('Please select a product', 'error');
    return;
  }
  
  const product = JSON.parse(productSelect.options[productSelect.selectedIndex].dataset.product);
  const cartons = parseInt(cartonsInput.value) || 0;
  const loose = parseInt(looseInput.value) || 0;
  const price = parseFloat(priceInput.value) || 0;
  
  if (cartons === 0 && loose === 0) {
    showToast('Please enter quantity', 'error');
    return;
  }
  
  const totalQty = cartons * product.units_per_carton + loose;
  const lineTotal = totalQty * price;
  
  directSaleItems.push({
    product_id: product.id,
    product_name: product.product_name,
    cartons,
    loose,
    price,
    total: lineTotal
  });
  
  updateDirectSaleTable();
  
  // Reset inputs
  cartonsInput.value = '0';
  looseInput.value = '0';
  productSelect.selectedIndex = 0;
}

function updateDirectSaleTable() {
  const tbody = document.getElementById('directSaleItemsBody');
  if (!tbody) return;
  
  if (directSaleItems.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">No products added yet</td></tr>';
    updateDirectSaleSummary(0, 0, 0);
    return;
  }
  
  tbody.innerHTML = directSaleItems.map((item, index) => `
    <tr>
      <td>${item.product_name}</td>
      <td>${item.cartons} cartons + ${item.loose} loose</td>
      <td>Rs. ${item.price.toFixed(2)}</td>
      <td><strong>Rs. ${item.total.toFixed(2)}</strong></td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="removeDirectSaleItem(${index})">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>
  `).join('');
  
  const grossAmount = directSaleItems.reduce((sum, item) => sum + item.total, 0);
  const shopAdvance = parseFloat(document.getElementById('shopAdvanceBalance')?.textContent || '0');
  const advanceDeducted = Math.min(shopAdvance, grossAmount);
  const netAmount = grossAmount - advanceDeducted;
  
  updateDirectSaleSummary(grossAmount, advanceDeducted, netAmount);
}

function removeDirectSaleItem(index) {
  directSaleItems.splice(index, 1);
  updateDirectSaleTable();
}

function updateDirectSaleSummary(gross, advance, net) {
  const grossEl = document.getElementById('grossAmount');
  const advanceEl = document.getElementById('advanceDeducted');
  const netEl = document.getElementById('netAmount');
  
  if (grossEl) grossEl.textContent = `Rs. ${gross.toFixed(2)}`;
  if (advanceEl) advanceEl.textContent = `Rs. ${advance.toFixed(2)}`;
  if (netEl) netEl.textContent = `Rs. ${net.toFixed(2)}`;
}

// ============================================
// ANIMATIONS
// ============================================

const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  console.log('✓ Shakeel Traders ERP Loaded');
  console.log('✓ Version 1.2 | April 2026');
  
  // Auto-hide alerts after 5 seconds
  const alerts = document.querySelectorAll('.alert');
  alerts.forEach(alert => {
    setTimeout(() => {
      alert.style.opacity = '0';
      setTimeout(() => alert.remove(), 300);
    }, 5000);
  });
});
