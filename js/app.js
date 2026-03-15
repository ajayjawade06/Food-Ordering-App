/* ============================================
   FOOD ORDERING APP - MAIN JS
   Enhanced with Dark Mode, Cart Sidebar & Live Search
   ============================================ */

// Global variables
let allFoods = [];
let cart = [];
let currentUser = null;
let selectedCategory = 'All';
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// Initialize app on page load
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  initializeDarkMode();
  initializeCartSidebar();
});

// Initialize application
function initializeApp() {
  loadFoodsFromJSON();
  loadCartFromLocalStorage();
  loadUserFromLocalStorage();
  updateNavbar();
  setupEventListeners();

  // Initialize page-specific content
  if (document.querySelector('.hero')) {
    displayFeaturedFoods();
  }
  if (document.querySelector('.menu-container')) {
    displayAllFoods();
  }
  if (document.querySelector('.food-grid')) {
    displayAllFoods();
  }
}

// Load foods from JSON data
function loadFoodsFromJSON() {
  // Using inline JSON data for simplicity
  const foodData = {
    "foods": [
      {
        "id": 1,
        "name": "Margherita Pizza",
        "category": "Pizza",
        "price": 299,
        "rating": 4.5,
        "image": "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&h=500&fit=crop",
        "description": "Fresh mozzarella, basil, and tomato sauce"
      },
      {
        "id": 2,
        "name": "Pepperoni Pizza",
        "category": "Pizza",
        "price": 349,
        "rating": 4.7,
        "image": "https://images.unsplash.com/photo-1628840042765-356cda07f4ee?w=500&h=500&fit=crop",
        "description": "Classic pepperoni with extra cheese"
      },
      {
        "id": 3,
        "name": "Cheese Burger",
        "category": "Burger",
        "price": 249,
        "rating": 4.4,
        "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=500&fit=crop",
        "description": "Juicy beef patty with melted cheddar"
      },
      {
        "id": 4,
        "name": "Spicy Burger",
        "category": "Burger",
        "price": 279,
        "rating": 4.6,
        "image": "https://images.unsplash.com/photo-1572802419224-296b814da6d?w=500&h=500&fit=crop",
        "description": "Spiced beef with jalapenos and special sauce"
      },
      {
        "id": 5,
        "name": "Hyderabadi Biryani",
        "category": "Biryani",
        "price": 349,
        "rating": 4.8,
        "image": "https://images.unsplash.com/photo-1623339855185-e74fd6c9de9e?w=500&h=500&fit=crop",
        "description": "Fragrant rice with tender meat and spices"
      },
      {
        "id": 6,
        "name": "Lucknow Biryani",
        "category": "Biryani",
        "price": 329,
        "rating": 4.6,
        "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a104?w=500&h=500&fit=crop",
        "description": "Creamy biryani with aromatic spices"
      },
      {
        "id": 7,
        "name": "Chocolate Cake",
        "category": "Desserts",
        "price": 199,
        "rating": 4.9,
        "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
        "description": "Rich chocolate cake with fudgy frosting"
      },
      {
        "id": 8,
        "name": "Vanilla Ice Cream",
        "category": "Desserts",
        "price": 149,
        "rating": 4.5,
        "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&h=500&fit=crop",
        "description": "Creamy vanilla ice cream scoop"
      },
      {
        "id": 9,
        "name": "Cold Coffee",
        "category": "Drinks",
        "price": 129,
        "rating": 4.7,
        "image": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&h=500&fit=crop",
        "description": "Chilled coffee with milk and cream"
      },
      {
        "id": 10,
        "name": "Fresh Mango Juice",
        "category": "Drinks",
        "price": 99,
        "rating": 4.4,
        "image": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&h=500&fit=crop",
        "description": "Fresh mango juice with ice"
      },
      {
        "id": 11,
        "name": "Chicken Pasta Alfredo",
        "category": "Pasta",
        "price": 329,
        "rating": 4.6,
        "image": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&h=500&fit=crop",
        "description": "Creamy pasta with grilled chicken"
      },
      {
        "id": 12,
        "name": "Grilled Sandwich",
        "category": "Sandwich",
        "price": 219,
        "rating": 4.5,
        "image": "https://images.unsplash.com/photo-1528735602780-cf6f39f1d0d0?w=500&h=500&fit=crop",
        "description": "Crispy toasted sandwich with veggies"
      }
    ]
  };

  allFoods = foodData.foods;
  
  // Also load from localStorage if admin has added foods
  const savedFoods = localStorage.getItem('customFoods');
  if (savedFoods) {
    try {
      const customFoods = JSON.parse(savedFoods);
      allFoods = [...allFoods, ...customFoods];
    } catch (e) {
      console.log('Error loading custom foods');
    }
  }
}

// Setup event listeners
function setupEventListeners() {
  // Mobile menu toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  }

  // Search functionality
  const searchBtn = document.querySelector('.search-bar button');
  const searchInput = document.querySelector('.search-bar input');
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') performSearch();
    });
  }

  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      selectedCategory = this.textContent.trim();
      displayAllFoods();
    });
  });

  // Category filter on menu page
  const categoryCards = document.querySelectorAll('.category-card');
  categoryCards.forEach(card => {
    card.addEventListener('click', function() {
      const category = this.querySelector('h3').textContent;
      window.location.href = 'menu.html?category=' + encodeURIComponent(category);
    });
  });
  
  // Initialize live search
  initializeLiveSearch();
}

// Display featured foods on home page
function displayFeaturedFoods() {
  const foodGrid = document.querySelector('.food-grid');
  if (!foodGrid) return;

  const featured = allFoods.slice(0, 8);
  foodGrid.innerHTML = featured.map(food => createFoodCard(food)).join('');
  
  // Attach event listeners to add to cart buttons
  document.querySelectorAll('[data-food-id]').forEach(btn => {
    btn.addEventListener('click', function() {
      const foodId = parseInt(this.getAttribute('data-food-id'));
      addToCart(foodId);
    });
  });
}

// Display all foods based on category
function displayAllFoods() {
  const foodGrid = document.querySelector('.food-grid');
  if (!foodGrid) return;

  let filtered = allFoods;
  if (selectedCategory !== 'All' && selectedCategory !== '') {
    filtered = allFoods.filter(food => food.category === selectedCategory);
  }

  if (filtered.length === 0) {
    foodGrid.innerHTML = '<div class="empty-cart"><p>No foods found in this category</p></div>';
    return;
  }

  foodGrid.innerHTML = filtered.map(food => createFoodCard(food)).join('');
  
  // Attach event listeners to add to cart buttons
  document.querySelectorAll('[data-food-id]').forEach(btn => {
    btn.addEventListener('click', function() {
      const foodId = parseInt(this.getAttribute('data-food-id'));
      addToCart(foodId);
    });
  });
}

// Create food card HTML
function createFoodCard(food) {
  return `
    <div class="food-card">
      <img src="${food.image}" alt="${food.name}" class="food-card-image" onerror="this.src='https://via.placeholder.com/250x200?text=Food+Image'">
      <div class="food-card-content">
        <div class="food-card-header">
          <h3 class="food-card-name">${food.name}</h3>
          <span class="food-card-rating">⭐ ${food.rating}</span>
        </div>
        <p class="food-card-description">${food.description}</p>
        <div class="food-card-footer">
          <div class="food-card-price">₹${food.price}</div>
          <button class="btn btn-primary btn-small" data-food-id="${food.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

// Add to cart function
function addToCart(foodId) {
  const food = allFoods.find(f => f.id === foodId);
  if (!food) return;

  const existingItem = cart.find(item => item.id === foodId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...food,
      quantity: 1
    });
  }

  saveCartToLocalStorage();
  updateNavbar();
  showNotification('Added to cart!', 'success');
}

// Remove from cart
function removeFromCart(foodId) {
  cart = cart.filter(item => item.id !== foodId);
  saveCartToLocalStorage();
  updateNavbar();
}

// Update cart quantity
function updateCartQuantity(foodId, quantity) {
  const item = cart.find(item => item.id === foodId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    if (item.quantity === 0) {
      removeFromCart(foodId);
    }
    saveCartToLocalStorage();
    updateNavbar();
  }
}

// Save cart to localStorage
function saveCartToLocalStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromLocalStorage() {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
    } catch (e) {
      cart = [];
    }
  }
}

// Load user from localStorage
function loadUserFromLocalStorage() {
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser) {
    try {
      currentUser = JSON.parse(savedUser);
    } catch (e) {
      currentUser = null;
    }
  }
}

// Update navbar with cart count and login status
function updateNavbar() {
  // Update cart count
  const cartCountEl = document.querySelector('.cart-count');
  if (cartCountEl) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalItems;
    cartCountEl.style.display = totalItems > 0 ? 'flex' : 'none';
  }

  // Update user section
  const authBtns = document.querySelector('.auth-buttons');
  if (authBtns) {
    if (currentUser) {
      authBtns.innerHTML = `
        <span>👤 ${currentUser.name}</span>
        <button onclick="logout()" class="btn btn-secondary btn-small">Logout</button>
      `;
    } else {
      authBtns.innerHTML = `
        <a href="login.html" class="btn btn-secondary btn-small">Login</a>
        <a href="register.html" class="btn btn-primary btn-small">Register</a>
      `;
    }
  }
}

// Perform search
function performSearch() {
  const searchInput = document.querySelector('.search-bar input');
  if (!searchInput) return;
  const query = searchInput.value.toLowerCase();

  const filtered = allFoods.filter(food =>
    food.name.toLowerCase().includes(query) ||
    food.description.toLowerCase().includes(query) ||
    food.category.toLowerCase().includes(query)
  );

  const foodGrid = document.querySelector('.food-grid');
  if (foodGrid) {
    if (filtered.length === 0) {
      foodGrid.innerHTML = '<div class="empty-cart"><p>No results found</p></div>';
    } else {
      foodGrid.innerHTML = filtered.map(food => createFoodCard(food)).join('');
      
      document.querySelectorAll('[data-food-id]').forEach(btn => {
        btn.addEventListener('click', function() {
          const foodId = parseInt(this.getAttribute('data-food-id'));
          addToCart(foodId);
        });
      });
    }
  }
}

// Logout function
function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  updateNavbar();
  showNotification('Logged out successfully!', 'success');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1500);
}

// Show notification
function showNotification(message, type = 'success') {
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

// Check if user is logged in before checkout
function checkLoginBeforeCheckout() {
  if (!currentUser) {
    showNotification('Please login to proceed', 'error');
    setTimeout(() => {
      window.location.href = 'login.html?redirect=checkout.html';
    }, 1500);
    return false;
  }
  return true;
}

// Get cart total
function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Get cart item count
function getCartItemCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Toggle mobile menu
function toggleMobileMenu() {
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu) {
    navMenu.classList.toggle('active');
  }
}

// Export functions for use in other files
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.logout = logout;
window.getCartTotal = getCartTotal;
window.getCartItemCount = getCartItemCount;
window.checkLoginBeforeCheckout = checkLoginBeforeCheckout;

/* ============================================
   DARK MODE FUNCTIONALITY
   ============================================ */

function initializeDarkMode() {
  // Get all theme toggle buttons
  const themeToggles = document.querySelectorAll('.theme-toggle');
  
  if (themeToggles.length === 0) return;
  
  // Apply saved theme preference
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    themeToggles.forEach(toggle => toggle.classList.add('dark'));
  } else {
    document.body.classList.remove('dark-mode');
    themeToggles.forEach(toggle => toggle.classList.remove('dark'));
  }
  
  // Add click listeners to all theme toggle buttons
  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
      e.preventDefault();
      toggleDarkMode();
    });
  });
}

function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle('dark-mode');
  
  // Update localStorage
  localStorage.setItem('darkMode', isDarkMode ? 'true' : 'false');
  
  // Update all theme toggles on every page
  const themeToggles = document.querySelectorAll('.theme-toggle');
  themeToggles.forEach(toggle => {
    if (isDarkMode) {
      toggle.classList.add('dark');
    } else {
      toggle.classList.remove('dark');
    }
  });
  
  showNotification(isDarkMode ? 'Dark mode enabled ✨' : 'Light mode enabled ☀️', 'info');
}

/* ============================================
   CART SIDEBAR FUNCTIONALITY
   ============================================ */

function initializeCartSidebar() {
  const cartIcon = document.querySelector('.cart-icon');
  const cartSidebar = document.querySelector('.cart-sidebar');
  const cartOverlay = document.querySelector('.cart-overlay');
  const sidebarClose = document.querySelector('.cart-sidebar-close');
  
  if (cartIcon && cartSidebar) {
    cartIcon.addEventListener('click', (e) => {
      e.preventDefault();
      openCartSidebar();
    });
  }
  
  if (sidebarClose) {
    sidebarClose.addEventListener('click', closeCartSidebar);
  }
  
  if (cartOverlay) {
    cartOverlay.addEventListener('click', closeCartSidebar);
  }
  
  updateCartSidebar();
}

function openCartSidebar() {
  const cartSidebar = document.querySelector('.cart-sidebar');
  const cartOverlay = document.querySelector('.cart-overlay');
  
  if (cartSidebar && cartOverlay) {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    updateCartSidebar();
  }
}

function closeCartSidebar() {
  const cartSidebar = document.querySelector('.cart-sidebar');
  const cartOverlay = document.querySelector('.cart-overlay');
  
  if (cartSidebar && cartOverlay) {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
  }
}

function updateCartSidebar() {
  const itemsContainer = document.querySelector('.cart-sidebar-items');
  const totalContainer = document.querySelector('.cart-sidebar-total');
  
  if (!itemsContainer) return;
  
  if (cart.length === 0) {
    itemsContainer.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">Your cart is empty</p>';
    return;
  }
  
  const itemsHTML = cart.map(item => `
    <div class="sidebar-item">
      <img src="${item.image}" alt="${item.name}" class="sidebar-item-image" onerror="this.src='https://via.placeholder.com/70?text=Food'">
      <div class="sidebar-item-info">
        <div class="sidebar-item-name">${item.name}</div>
        <div class="sidebar-item-price">₹${item.price} × ${item.quantity}</div>
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <button onclick="window.decreaseQuantity(${item.id})" class="btn btn-small" style="padding: 0.3rem 0.6rem;">−</button>
        <button onclick="window.removeFromCart(${item.id})" class="btn btn-danger btn-small" style="padding: 0.3rem 0.6rem;">🗑️</button>
      </div>
    </div>
  `).join('');
  
  itemsContainer.innerHTML = itemsHTML;
  
  const total = getCartTotal();
  if (totalContainer) {
    totalContainer.innerHTML = `
      <span>Total:</span>
      <span>₹${total}</span>
    `;
  }
}

function decreaseQuantity(foodId) {
  const item = cart.find(i => i.id === foodId);
  if (item && item.quantity > 1) {
    item.quantity--;
    saveCartToLocalStorage();
    updateNavbar();
    updateCartSidebar();
  }
}

/* ============================================
   LIVE SEARCH FUNCTIONALITY
   ============================================ */

function initializeLiveSearch() {
  const searchInput = document.querySelector('.menu-search-input');
  const searchBar = document.querySelector('.search-bar input');
  
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const query = this.value.toLowerCase();
      filterFoodsBySearch(query);
    });
  }
  
  if (searchBar) {
    searchBar.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
  }
}

function filterFoodsBySearch(query) {
  const foodGrid = document.querySelector('.food-grid');
  if (!foodGrid) return;
  
  let filtered = allFoods;
  
  if (query.trim() !== '') {
    filtered = allFoods.filter(food =>
      food.name.toLowerCase().includes(query) ||
      food.description.toLowerCase().includes(query) ||
      food.category.toLowerCase().includes(query)
    );
  } else if (selectedCategory !== 'All') {
    filtered = allFoods.filter(food => food.category === selectedCategory);
  }
  
  if (filtered.length === 0) {
    foodGrid.innerHTML = '<div class="empty-cart"><p>🔍 No foods found</p></div>';
    return;
  }
  
  displayFilteredFoods(filtered);
}

function displayFilteredFoods(foods) {
  const foodGrid = document.querySelector('.food-grid');
  if (!foodGrid) return;
  
  foodGrid.innerHTML = foods.map(food => createFoodCard(food)).join('');
  
  document.querySelectorAll('[data-food-id]').forEach(btn => {
    btn.addEventListener('click', function() {
      const foodId = parseInt(this.getAttribute('data-food-id'));
      addToCart(foodId);
    });
  });
}

/* ============================================
   LOADING SKELETON ANIMATION
   ============================================ */

function showLoadingSkeletons() {
  const foodGrid = document.querySelector('.food-grid');
  if (!foodGrid) return;
  
  const skeletons = Array(8).fill(`
    <div class="skeleton-card">
      <div class="skeleton-image"></div>
      <div style="padding: 1rem;">
        <div class="skeleton-text" style="width: 80%;"></div>
        <div class="skeleton-text" style="width: 60%;"></div>
        <div class="skeleton-text" style="width: 40%;"></div>
      </div>
    </div>
  `).join('');
  
  foodGrid.innerHTML = skeletons;
}

function hideLoadingSkeletons() {
  // Skeletons will be replaced by actual content
}

// Export functions
window.toggleDarkMode = toggleDarkMode;
window.openCartSidebar = openCartSidebar;
window.closeCartSidebar = closeCartSidebar;
window.decreaseQuantity = decreaseQuantity;
