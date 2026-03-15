/* ============================================
   FOOD ORDERING APP - CHECKOUT & SUCCESS ANIMATION
   ============================================ */

let selectedPaymentMethod = 'cod';

// Initialize checkout page
document.addEventListener('DOMContentLoaded', function() {
  const checkoutContainer = document.querySelector('.checkout-container');
  if (!checkoutContainer) return;

  displayOrderSummary();
  setupCheckoutForm();
  setupPaymentMethods();
});

// Display order summary
function displayOrderSummary() {
  const orderItemsContainer = document.querySelector('.order-summary-items');
  if (!orderItemsContainer) return;

  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

  const itemsHTML = cart.map(item => `
    <div class="order-item">
      <div class="order-item-info">
        <div class="order-item-name">${item.name}</div>
        <div class="order-item-qty">Qty: ${item.quantity}</div>
      </div>
      <div class="order-item-price">₹${item.price * item.quantity}</div>
    </div>
  `).join('');

  orderItemsContainer.innerHTML = itemsHTML;
  updateOrderTotal();
}

// Update order total
function updateOrderTotal() {
  const subtotal = getCartTotal();
  const tax = Math.round(subtotal * 0.05);
  const delivery = subtotal > 500 ? 0 : 40;
  const total = subtotal + tax + delivery;

  const totalDiv = document.querySelector('.order-summary-total');
  if (totalDiv) {
    totalDiv.innerHTML = `
      <div>
        <div style="font-size: 0.9rem; margin-bottom: 0.5rem;">Subtotal: ₹${subtotal}</div>
        <div style="font-size: 0.9rem; margin-bottom: 0.5rem;">Tax: ₹${tax}</div>
        <div style="font-size: 0.9rem;">Delivery: ${delivery === 0 ? 'FREE' : '₹' + delivery}</div>
      </div>
      <div>Total: ₹${total}</div>
    `;
  }
}

// Setup payment methods
function setupPaymentMethods() {
  const paymentOptions = document.querySelectorAll('.payment-option');
  
  paymentOptions.forEach(option => {
    option.addEventListener('click', function() {
      paymentOptions.forEach(opt => opt.classList.remove('active'));
      this.classList.add('active');
      
      const radio = this.querySelector('input[type="radio"]');
      selectedPaymentMethod = radio.value;
    });

    // Trigger click for first option
    if (paymentOptions.indexOf(option) === 0) {
      option.click();
    }
  });
}

// Setup checkout form
function setupCheckoutForm() {
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleCheckout);
  }
}

// Handle checkout
function handleCheckout(e) {
  e.preventDefault();

  const name = document.getElementById('fullName')?.value.trim();
  const phone = document.getElementById('phone')?.value.trim();
  const address = document.getElementById('address')?.value.trim();
  const city = document.getElementById('city')?.value.trim();
  const zipcode = document.getElementById('zipcode')?.value.trim();

  // Validation
  if (!name || !phone || !address || !city || !zipcode) {
    showCheckoutNotification('Please fill all address fields', 'error');
    return;
  }

  if (phone.length < 10) {
    showCheckoutNotification('Please enter a valid phone number', 'error');
    return;
  }

  if (zipcode.length < 5) {
    showCheckoutNotification('Please enter a valid zipcode', 'error');
    return;
  }

  // Process payment (simulated)
  processPayment();
}

// Process payment
function processPayment() {
  const subtotal = getCartTotal();
  const tax = Math.round(subtotal * 0.05);
  const delivery = subtotal > 500 ? 0 : 40;
  const total = subtotal + tax + delivery;

  // Simulate payment processing
  showCheckoutNotification('Processing payment...', 'info');

  // Show modal
  const modal = document.querySelector('.modal');
  if (modal) {
    modal.classList.add('active');
  }

  // Simulate payment delay
  setTimeout(() => {
    completeOrder(total);
  }, 2000);
}

// Complete order
function completeOrder(total) {
  const ordersData = localStorage.getItem('orders');
  let orders = [];

  if (ordersData) {
    try {
      orders = JSON.parse(ordersData);
    } catch (e) {
      orders = [];
    }
  }

  // Create order
  const order = {
    id: 'ORD' + Date.now(),
    date: new Date().toLocaleDateString(),
    items: cart,
    total: total,
    paymentMethod: selectedPaymentMethod,
    status: 'Confirmed'
  };

  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));

  // Clear cart
  cart = [];
  localStorage.removeItem('cart');

  // Update navbar
  updateNavbar();

  // Show animated success modal and confetti
  createSuccessModal(order, total);
  createConfetti();
}

// Redirect to home
function redirectHome() {
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1500);
}

// Show checkout notification
function showCheckoutNotification(message, type = 'success') {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type} show`;
  alertDiv.textContent = message;
  alertDiv.style.position = 'fixed';
  alertDiv.style.top = '100px';
  alertDiv.style.right = '20px';
  alertDiv.style.zIndex = '3000';
  alertDiv.style.maxWidth = '300px';

  document.body.appendChild(alertDiv);

  setTimeout(() => {
    alertDiv.remove();
  }, 3000);
}

// Get cart total
function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Create animated success modal
function createSuccessModal(order, total) {
  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    animation: fadeIn 0.3s ease-out;
  `;

  // Create modal
  const modal = document.createElement('div');
  modal.className = 'success-modal';
  modal.style.cssText = `
    background: white;
    border-radius: 16px;
    padding: 2.5rem;
    max-width: 500px;
    width: 90%;
    text-align: center;
    animation: bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    position: relative;
  `;

  // Calculate delivery time
  const deliveryTime = Math.floor(Math.random() * 20) + 25;

  modal.innerHTML = `
    <div style="font-size: 3.5rem; margin-bottom: 1rem; animation: scaleIn 0.8s ease-out 0.2s both;">
      <span style="display: block;">✅</span>
    </div>
    
    <h2 style="font-size: 1.8rem; color: #2d3436; margin-bottom: 0.5rem; font-family: 'Poppins', sans-serif;">
      Order Confirmed!
    </h2>
    
    <p style="font-size: 0.95rem; color: #636e72; margin-bottom: 1.5rem;">
      Your order has been placed successfully
    </p>
    
    <div style="background: #f8f9fa; border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem; border-left: 4px solid #ff6b35;">
      <div style="display: flex; justify-content: space-between; margin-bottom: 0.7rem; font-size: 0.9rem;">
        <span style="color: #636e72;">Order ID:</span>
        <span style="color: #2d3436; font-weight: 600;">${order.id}</span>
      </div>
      <div style="display: flex; justify-content: space-between; margin-bottom: 0.7rem; font-size: 0.9rem;">
        <span style="color: #636e72;">Total Amount:</span>
        <span style="color: #ff6b35; font-weight: 600; font-size: 1.1rem;">₹${total}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
        <span style="color: #636e72;">Estimated Delivery:</span>
        <span style="color: #27ae60; font-weight: 600;">${deliveryTime} mins</span>
      </div>
    </div>
    
    <p style="font-size: 0.85rem; color: #95a5a6; margin-bottom: 1.5rem;">
      🚀 We're preparing your delicious meal!
    </p>
    
    <div style="display: flex; gap: 1rem;">
      <button onclick="goToOrderTracking('${order.id}')" style="
        flex: 1;
        background: linear-gradient(135deg, #ff6b35, #f7931e);
        color: white;
        border: none;
        padding: 0.8rem;
        border-radius: 10px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        font-family: 'Poppins', sans-serif;
      " onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
        📍 Track Order
      </button>
      <button onclick="goToHome()" style="
        flex: 1;
        background: #ecf0f1;
        color: #2d3436;
        border: none;
        padding: 0.8rem;
        border-radius: 10px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        font-family: 'Poppins', sans-serif;
      " onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
        🏠 Back to Home
      </button>
    </div>
    
    <button onclick="this.parentElement.parentElement.remove()" style="
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: #95a5a6;
      transition: color 0.3s;
    " onmouseover="this.style.color='#2d3436'" onmouseout="this.style.color='#95a5a6'">
      ✕
    </button>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Auto redirect after 8 seconds
  setTimeout(() => {
    if (overlay.parentElement) {
      overlay.remove();
    }
    goToHome();
  }, 8000);
}

// Create confetti particles
function createConfetti() {
  const confettiContainer = document.createElement('div');
  confettiContainer.id = 'confetti-container';
  confettiContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 9998;
  `;

  const colors = ['#ff6b35', '#f7931e', '#6c5ce7', '#00b894', '#fdcb6e', '#e17055', '#0984e3', '#fd79a8'];
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 8 + 4;
    const left = Math.random() * 100;
    const delay = Math.random() * 0.2;
    const duration = Math.random() * 1.5 + 2.5;

    particle.style.cssText = `
      position: absolute;
      left: ${left}%;
      top: -10px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: 50%;
      opacity: 1;
      pointer-events: none;
      animation: confetti-fall ${duration}s ease-in forwards;
      animation-delay: ${delay}s;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    `;

    confettiContainer.appendChild(particle);
  }

  document.body.appendChild(confettiContainer);

  // Remove confetti container after animation completes
  setTimeout(() => {
    confettiContainer.remove();
  }, 5000);
}

// Go to order tracking
function goToOrderTracking(orderId) {
  window.location.href = `order-tracking.html?id=${orderId}`;
}

// Go to home
function goToHome() {
  window.location.href = 'index.html';
}

// Export functions
window.redirectHome = redirectHome;
window.selectedPaymentMethod = selectedPaymentMethod;
window.goToOrderTracking = goToOrderTracking;
window.goToHome = goToHome;
