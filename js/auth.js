/* ============================================
   FOOD ORDERING APP - AUTHENTICATION
   ============================================ */

// Initialize auth pages
document.addEventListener('DOMContentLoaded', function() {
  setupAuthForms();
});

// Setup auth forms
function setupAuthForms() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }
}

// Handle login
function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  // Validation
  if (!email || !password) {
    showAuthError('email', 'Email is required');
    return;
  }

  if (!validateEmail(email)) {
    showAuthError('email', 'Please enter a valid email');
    return;
  }

  if (password.length < 6) {
    showAuthError('password', 'Password must be at least 6 characters');
    return;
  }

  // Get all users from localStorage
  const users = getAllUsers();

  // Check if user exists
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    showAuthError('password', 'Email or password is incorrect');
    return;
  }

  // Login successful
  currentUser = {
    id: user.id,
    name: user.name,
    email: user.email
  };

  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  showNotification('Login successful!', 'success');

  // Handle redirect
  const redirectParam = new URLSearchParams(window.location.search).get('redirect');
  setTimeout(() => {
    window.location.href = redirectParam || 'index.html';
  }, 1500);
}

// Handle register
function handleRegister(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const confirmPassword = document.getElementById('confirmPassword').value.trim();

  // Validation
  if (!name) {
    showAuthError('name', 'Name is required');
    return;
  }

  if (name.length < 3) {
    showAuthError('name', 'Name must be at least 3 characters');
    return;
  }

  if (!email) {
    showAuthError('email', 'Email is required');
    return;
  }

  if (!validateEmail(email)) {
    showAuthError('email', 'Please enter a valid email');
    return;
  }

  if (!password) {
    showAuthError('password', 'Password is required');
    return;
  }

  if (password.length < 6) {
    showAuthError('password', 'Password must be at least 6 characters');
    return;
  }

  if (password !== confirmPassword) {
    showAuthError('confirmPassword', 'Passwords do not match');
    return;
  }

  // Check if email already exists
  const users = getAllUsers();
  if (users.find(u => u.email === email)) {
    showAuthError('email', 'Email already registered');
    return;
  }

  // Create new user
  const newUser = {
    id: Date.now(),
    name: name,
    email: email,
    password: password
  };

  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  // Auto-login
  currentUser = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email
  };

  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  showNotification('Registration successful! Welcome aboard!', 'success');

  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1500);
}

// Get all users from localStorage
function getAllUsers() {
  const usersData = localStorage.getItem('users');
  if (usersData) {
    try {
      return JSON.parse(usersData);
    } catch (e) {
      return [];
    }
  }
  return [];
}

// Validate email format
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show auth error
function showAuthError(fieldName, message) {
  const field = document.getElementById(fieldName);
  if (!field) return;

  // Remove previous error
  const prevError = field.parentElement.querySelector('.error-message');
  if (prevError) prevError.remove();

  // Add error state to input
  field.classList.add('error');

  // Create error message
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message show';
  errorDiv.textContent = message;
  field.parentElement.appendChild(errorDiv);

  // Remove error on focus
  field.addEventListener('focus', function() {
    this.classList.remove('error');
    const errMsg = this.parentElement.querySelector('.error-message');
    if (errMsg) errMsg.remove();
  }, { once: true });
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

// Export functions
window.showAuthError = showAuthError;
