# StepStyle – Premium Footwear E-Commerce Website

## 1. Project Overview

StepStyle is a modern footwear e-commerce frontend application developed using React.js and Vite. It provides customers with an easy shopping experience through an attractive user interface, product categories, colour selection, size selection, cart management, wishlist and order management.

The application also includes an admin dashboard to manage products, customers and orders.

This project is developed as a frontend demonstration. It does not process real payments or use a backend server.

## 2. Technologies Used

- React.js 18
- JavaScript
- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons
- React Router DOM
- Framer Motion
- Vite
- Browser LocalStorage

## 3. Main Features

### Customer Module

- Modern and responsive home page.
- Browse available men's footwear.
- Shop footwear by category.
- Sports shoes.
- Casual shoes.
- Formal shoes.
- Sandals.
- Loafers and other available categories.
- Product details page.
- Product colour selection.
- UK shoe size selection.
- Add products to cart.
- Increase or decrease product quantity.
- Remove products from cart.
- Add products to wishlist.
- Checkout functionality.
- Multiple demo payment options.
- Order confirmation page.
- View order history.
- Cancel orders with a cancellation reason.

### Admin Module

- Admin login.
- Admin dashboard.
- View dashboard statistics.
- Add new products.
- Edit existing products.
- Delete products.
- Upload product images.
- Manage product stock.
- View customer details.
- View customer orders.
- Update order status.

### StepStyle AI Shopping Assistant

- Floating shopping assistant.
- Helps customers find products.
- Supports product category matching.
- Supports price-based product matching.
- Answers common store-related questions.
- Uses local rule-based matching and does not connect to an external generative AI service.

### UI and Animation Features

- Premium purple, lavender and white theme.
- Responsive navigation.
- Smooth page transitions.
- Animated product cards.
- Hover effects and image zoom.
- Animated shopping cart badge.
- Toast notifications.
- Animated login interface.
- Responsive admin sidebar.
- Smooth modal animations.
- Floating elements and interactive effects.
- Respects reduced-motion accessibility preferences.

## 4. Product Management

The application currently focuses on men's footwear.

Available product categories include:

- Sports
- Casual
- Formal
- Sandals
- Loafers
- Other available categories

Product information includes:

- Product ID
- Product name
- Brand
- Category
- Price
- Discount
- Available stock
- Product description
- Available colours
- Available sizes
- Product image

Customers can select their preferred colour and UK shoe size before adding products to their cart.

## 5. Shopping Cart and Checkout

- Add products to the shopping cart.
- Update product quantities.
- Remove products.
- Select product colour and size.
- Calculate product prices and discounts.
- Display order summary.
- Select a demo payment method.
- Display order confirmation after checkout.

**Note:** Payment options are for demonstration purposes only. No actual payment is collected.

## 6. Data Storage

The application uses browser LocalStorage to maintain application data.

Stored information includes:

- Products
- Customer accounts
- Shopping cart
- Wishlist
- Orders
- Login session

No external database or backend server is required for the current frontend demonstration.

## 7. Project Structure

```text
footwear-react/
│
├── public/
│   └── images/
│
├── src/
│   ├── admin/
│   │   ├── AdminLayout.jsx
│   │   ├── AdminLogin.jsx
│   │   ├── AdminOrders.jsx
│   │   ├── AdminProducts.jsx
│   │   ├── Customers.jsx
│   │   └── Dashboard.jsx
│   │
│   ├── components/
│   │   ├── AIAssistant.jsx
│   │   ├── CustomerLayout.jsx
│   │   ├── Motion.jsx
│   │   ├── ProductCard.jsx
│   │   └── Toasts.jsx
│   │
│   ├── context/
│   │   └── StoreContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── Product.jsx
│   │   ├── Cart.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Checkout.jsx
│   │   ├── Orders.jsx
│   │   └── Login.jsx
│   │
│   ├── utils/
│   │   └── invoice.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 8. Installation and Setup

### Prerequisites

- Node.js (LTS version)
- Visual Studio Code
- Web browser

### Step 1: Open the Project

Extract the ZIP file and open the `footwear-react` folder in Visual Studio Code.

### Step 2: Install Dependencies

Open the VS Code terminal and execute:

```bash
npm install
```

### Step 3: Start the Development Server

```bash
npm run dev
```

### Step 4: Open the Application

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

### Step 5: Build the Project

To create a production build:

```bash
npm run build
```

The production files will be generated inside the `dist` folder.

## 9. Admin Login Credentials

**Demo Admin Account**

Email: `admin@footwear.com`

Password: `admin123`

Admin login route:

```text
#/admin/login
```

## 10. Important Notes

- This is a frontend-only e-commerce project.
- Product and customer information is stored in browser LocalStorage.
- Product images may load from external image URLs.
- No real payment gateway is integrated.
- The AI shopping assistant uses local rule-based functionality.
- Restart the Vite development server after replacing project files.
- If old product information appears, clear the saved product catalog using the browser console:

```javascript
localStorage.removeItem('fw_products');
location.reload();
```

This resets the saved product catalog so the updated seed products can load. It does not intentionally clear the cart, wishlist, orders or login session.

## 11. Conclusion

StepStyle demonstrates a modern footwear shopping experience with product browsing, colour and size selection, cart management, wishlist, checkout, order tracking and admin product management.

The project focuses on responsive design, smooth animations and user-friendly shopping functionality using React.js.

**Project Name: StepStyle – Premium Footwear E-Commerce Website**