/* ============================================
   FOOD ORDERING APP - CART MANAGEMENT
   ============================================ */

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
  displayCartItems();
  updateCartSummary();
});

// Display cart items
function displayCartItems() {
  const cartContainer = document.querySelector('.cart-items-container');
  if (!cartContainer) return;

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some delicious food items to get started</p>
        <a href="menu.html" class="btn btn-primary" style="display: inline-block; margin-top: 1rem;">Continue Shopping</a>
      </div>
    `;
    return;
  }

  const cartHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/100?text=Food'">
      <div class="cart-item-details">
        <h3>${item.name}</h3>
        <p class="cart-item-description">${item.description || 'Delicious food item'}</p>
        <p class="cart-item-price">₹${item.price}</p>
      </div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 1rem;">
        <div class="quantity-control">
          <button onclick="decreaseQuantity(${item.id})">−</button>
          <span>${item.quantity}</span>
          <button onclick="increaseQuantity(${item.id})">+</button>
        </div>
        <button class="btn btn-danger" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');

  cartContainer.innerHTML = cartHTML;
}

// Increase quantity
function increaseQuantity(foodId) {
  const item = cart.find(item => item.id === foodId);
  if (item) {
    item.quantity += 1;
    saveCartToLocalStorage();
    updateNavbar();
    displayCartItems();
    updateCartSummary();
  }
}

// Decrease quantity
function decreaseQuantity(foodId) {
  const item = cart.find(item => item.id === foodId);
  if (item) {
    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      removeFromCart(foodId);
      displayCartItems();
    }
    saveCartToLocalStorage();
    updateNavbar();
    displayCartItems();
    updateCartSummary();
  }
}

// Update cart summary
function updateCartSummary() {
  const totalItems = cart.length;
  const subtotal = getCartTotal();
  const tax = Math.round(subtotal * 0.05);
  const delivery = subtotal > 500 ? 0 : 40;
  const total = subtotal + tax + delivery;

  const summaryDiv = document.querySelector('.cart-summary');
  if (!summaryDiv) return;

  summaryDiv.innerHTML = `
    <h2 class="summary-title">Order Summary</h2>
    <div class="summary-row">
      <span>Subtotal ${totalItems} item${totalItems !== 1 ? 's' : ''}</span>
      <span>₹${subtotal}</span>
    </div>
    <div class="summary-row">
      <span>Tax (5%)</span>
      <span>₹${tax}</span>
    </div>
    <div class="summary-row">
      <span>Delivery Fee</span>
      <span>${delivery === 0 ? 'FREE' : '₹' + delivery}</span>
    </div>
    <div class="summary-row total">
      <span>Total</span>
      <span>₹${total}</span>
    </div>
    ${cart.length > 0 ? `
      <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;" onclick="proceedToCheckout()">
        Proceed to Checkout
      </button>
    ` : ''}
  `;
}

// Proceed to checkout
function proceedToCheckout() {
  if (!checkLoginBeforeCheckout()) {
    return;
  }
  window.location.href = 'checkout.html';
}

// Save cart to localStorage
function saveCartToLocalStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Get cart total
function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Export functions
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
window.proceedToCheckout = proceedToCheckout;
