# 🍕 FoodHub - Professional Food Ordering Web Application

A modern, responsive food delivery application built with vanilla HTML, CSS, and JavaScript. Similar to Zomato/Swiggy with premium UI design and smooth animations.

## 🎯 Features

### ✨ User-Facing Features
- **Browse Foods** - Browse a wide variety of food items with beautiful card layouts
- **Search & Filter** - Search foods by name, cuisine, or browse by category
- **Shopping Cart** - Add/remove items, adjust quantities, manage cart
- **User Authentication** - Register and login with email/password validation
- **Checkout System** - Complete order with delivery address and payment method selection
- **Order Confirmation** - Real-time order confirmation with order ID
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations** - Modern animations and transitions throughout the app

### 👨‍💼 Admin Features
- **Add Food Items** - Admin can add new food items with image URLs
- **Manage Menu** - View all food items in a table format
- **Delete Items** - Remove food items from the menu
- **Food Categories** - Organize items by category

### 🎨 Design Features
- **Premium UI** - Glassmorphism effects, gradient buttons, modern cards
- **Dark Navigation** - Sticky navbar with cart icon badge
- **Hero Section** - Eye-catching hero with search functionality
- **Modern Cards** - Beautiful food cards with hover effects
- **Responsive Layout** - CSS Grid and Flexbox for responsive design
- **Smooth Transitions** - All interactions have smooth animations
- **Color Scheme** - Orange/red theme with purple accents
- **Google Fonts** - Poppins and Inter fonts for modern typography

## 📁 Project Structure

```
food-delivery-app/
├── index.html           # Home page
├── menu.html            # Food menu with filters
├── cart.html            # Shopping cart
├── login.html           # User login
├── register.html        # User registration
├── checkout.html        # Payment & checkout
├── admin.html           # Admin dashboard
│
├── css/
│   └── style.css        # All styling (1500+ lines)
│
├── js/
│   ├── app.js           # Main app functionality
│   ├── cart.js          # Cart management
│   ├── auth.js          # Authentication
│   ├── admin.js         # Admin functions
│   └── checkout.js      # Checkout process
│
├── data/
│   └── food.json        # Sample food data
│
└── images/              # Image folder
```

## 🚀 Quick Start

### 1. **Open the Application**
   - Open `index.html` in your web browser
   - The app will load with sample food items

### 2. **Browse Foods**
   - Visit the Menu page or search on the home page
   - Filter by category (Pizza, Burger, Biryani, etc.)
   - Click "Add to Cart" to add items

### 3. **Manage Cart**
   - Click the cart icon in the navbar
   - Increase/decrease quantities
   - Remove items if needed
   - Click "Proceed to Checkout"

### 4. **Create Account**
   - Click "Register" to create a new account
   - Fill in your details
   - Submit to register

### 5. **Login**
   - Click "Login" with your credentials
   - You can now proceed to checkout

### 6. **Checkout**
   - Enter delivery address
   - Select payment method
   - Click "Place Order"
   - See order confirmation

### 7. **Admin Panel**
   - Open `admin.html` to access the admin dashboard
   - Add new food items to the menu
   - Delete items as needed

## 💾 Data Storage

The app uses **localStorage** for data persistence:

- **Users** - Stored in localStorage as `users` (array of user objects)
- **Cart** - Stored in localStorage as `cart` (array of cart items)
- **Custom Foods** - Stored in localStorage as `customFoods` (admin-added items)
- **Current User** - Stored in localStorage as `currentUser` (logged-in user)
- **Orders** - Stored in localStorage as `orders` (order history)

## 🎨 Styling Features

- **Modern Color Palette** - Primary: #ff6b35 (Orange), Secondary: #f7931e (Golden)
- **Gradients** - Beautiful gradient buttons and backgrounds
- **Shadows** - Layered shadows for depth
- **Animations** - Smooth fade-ins, slide-ups, and hover effects
- **Responsive** - Mobile-first design approach
- **Glassmorphism** - Frosted glass effect on navbar
- **Card-Based Layout** - Modern card design for food items

## 🔑 Sample Users

For testing, you can register your own account:
- Email format: anything@example.com
- Password: Minimum 6 characters

## 📋 Sample Food Items

The app comes with 12 sample food items:
1. **Pizza** - Margherita, Pepperoni
2. **Burger** - Cheese Burger, Spicy Burger
3. **Biryani** - Hyderabadi, Lucknow
4. **Desserts** - Chocolate Cake, Vanilla Ice Cream
5. **Drinks** - Cold Coffee, Mango Juice
6. **Pasta** - Chicken Pasta Alfredo
7. **Sandwich** - Grilled Sandwich

All items include:
- Name, price, description
- Ratings (4.4 - 4.9 stars)
- High-quality images from Unsplash
- Add to cart functionality

## 🛠️ How to Use

### For Customers:
1. Browse the menu
2. Add items to cart
3. Register/Login
4. Checkout with delivery details
5. Choose payment method
6. Get order confirmation

### For Admins:
1. Open admin.html
2. Fill in food details
3. Add image URL
4. Click "Add Food Item"
5. View all items in the table
6. Delete items if needed

## 💳 Payment Methods

- **Cash on Delivery (COD)** - Default option
- **UPI Payment** - Available
- **Card Payment** - Credit/Debit card option

Note: Payments are simulated. In production, integrate with actual payment gateways.

## 📱 Responsive Breakpoints

- **Desktop** - 1400px max-width
- **Tablet** - 768px breakpoint
- **Mobile** - 480px breakpoint

## ✅ Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile Browsers (iOS Safari, Chrome Mobile)

## 🔐 Security Notes

- Passwords are stored in localStorage (education purpose only)
- For production, use proper backend authentication
- Implement HTTPS and secure payment processing
- Hash passwords with bcrypt or similar

## 🚀 Future Enhancements

- Backend API integration
- Payment gateway integration
- Order tracking
- User reviews and ratings
- Wishlist/Favorites
- Real-time notifications
- Multi-language support
- Dark mode
- Social media login

## 📝 Code Quality

- Well-commented code
- Modular JavaScript structure
- Separated CSS and JS files
- Reusable functions
- Clean HTML structure
- Following best practices

## 🎯 Key JavaScript Functions

### app.js
- `initializeApp()` - Initialize the application
- `addToCart(foodId)` - Add item to cart
- `removeFromCart(foodId)` - Remove from cart
- `updateNavbar()` - Update navbar info
- `displayFoodCards()` - Show food items

### auth.js
- `handleLogin()` - Process login
- `handleRegister()` - Process registration
- `validateEmail()` - Email validation

### cart.js
- `displayCartItems()` - Show cart items
- `updateCartSummary()` - Update totals

### checkout.js
- `displayOrderSummary()` - Show order details
- `processPayment()` - Handle payment
- `completeOrder()` - Finalize order

### admin.js
- `handleAddFood()` - Add new food
- `displayFoodsTable()` - Show admin table
- `deleteFood()` - Remove food item

## 🎉 That's It!

Your professional food ordering app is ready to use! 

Enjoy building and customizing this application. Feel free to modify colors, add more features, or integrate with your own backend!

---

**For any questions or improvements, feel free to reach out!** 🚀

**Happy Coding!** 💻
# Food-Ordering-App
