/* ============================================
   FOOD ORDERING APP - ADMIN DASHBOARD
   ============================================ */

let customFoods = [];

// Initialize admin page
document.addEventListener('DOMContentLoaded', function() {
  const adminContainer = document.querySelector('.admin-container');
  if (!adminContainer) return;

  loadCustomFoods();
  setupAdminForm();
  displayFoodsTable();
});

// Load custom foods from localStorage
function loadCustomFoods() {
  const savedFoods = localStorage.getItem('customFoods');
  if (savedFoods) {
    try {
      customFoods = JSON.parse(savedFoods);
    } catch (e) {
      customFoods = [];
    }
  }
}

// Setup admin form
function setupAdminForm() {
  const adminForm = document.getElementById('adminForm');
  if (adminForm) {
    adminForm.addEventListener('submit', handleAddFood);
  }
}

// Handle add food
function handleAddFood(e) {
  e.preventDefault();

  const name = document.getElementById('foodName').value.trim();
  const category = document.getElementById('foodCategory').value;
  const price = parseFloat(document.getElementById('foodPrice').value);
  const description = document.getElementById('foodDescription').value.trim();
  const imageUrl = document.getElementById('foodImage').value.trim();

  // Validation
  if (!name || !category || !price || !description || !imageUrl) {
    showAdminNotification('Please fill all fields', 'error');
    return;
  }

  if (price <= 0) {
    showAdminNotification('Price must be greater than 0', 'error');
    return;
  }

  // Create new food item
  const newFood = {
    id: Date.now(),
    name: name,
    category: category,
    price: Math.round(price),
    description: description,
    image: imageUrl,
    rating: 4.5
  };

  customFoods.push(newFood);
  localStorage.setItem('customFoods', JSON.stringify(customFoods));

  // Update all foods in app.js context
  if (window.allFoods) {
    window.allFoods.push(newFood);
  }

  showAdminNotification('Food item added successfully!', 'success');
  document.getElementById('adminForm').reset();
  displayFoodsTable();
}

// Display foods in table
function displayFoodsTable() {
  const tableBody = document.querySelector('tbody');
  if (!tableBody) return;

  if (customFoods.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 2rem; color: #999;">
          No custom food items added yet. Use the form to add new items.
        </td>
      </tr>
    `;
    return;
  }

  const tableHTML = customFoods.map((food, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${food.name}</td>
      <td>${food.category}</td>
      <td>₹${food.price}</td>
      <td>${food.description.substring(0, 30)}...</td>
      <td>
        <button class="btn btn-danger btn-small" onclick="deleteFood(${food.id})">Delete</button>
      </td>
    </tr>
  `).join('');

  tableBody.innerHTML = tableHTML;
}

// Delete food item
function deleteFood(foodId) {
  if (confirm('Are you sure you want to delete this item?')) {
    customFoods = customFoods.filter(food => food.id !== foodId);
    localStorage.setItem('customFoods', JSON.stringify(customFoods));

    // Update all foods in app.js context
    if (window.allFoods) {
      window.allFoods = window.allFoods.filter(food => food.id !== foodId);
    }

    displayFoodsTable();
    showAdminNotification('Food item deleted!', 'success');
  }
}

// Show admin notification
function showAdminNotification(message, type = 'success') {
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

// Export functions
window.deleteFood = deleteFood;
