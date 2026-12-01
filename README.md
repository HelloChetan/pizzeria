# 🍕 Pizzeria – Custom Pizza Ordering Application

A responsive pizza ordering web application built with **React.js and Vite**, where users can explore pizzas, customize their own pizza, manage their shopping cart, and complete a simulated checkout process.

## 🚀 Features

### 🏠 Home Page
- Attractive landing page.
- Navigation to different sections of the application.
- Quick access to pizza ordering and customization.

### 🍕 Order Pizza
- Browse available pizzas.
- View pizza descriptions and prices.
- Add pizzas to the shopping cart.
- Get instant notifications when a pizza is added.

### 🧑‍🍳 Build Your Own Pizza
- Choose your preferred pizza base.
- Select ingredients and toppings.
- Customize vegetarian and non-vegetarian pizzas.
- Dynamic price calculation based on selected ingredients.
- Add custom pizzas to the shopping cart.

### 🛒 Shopping Cart
- View all selected pizzas.
- Increase or decrease item quantities.
- Remove individual items.
- Clear the entire cart.
- Automatically calculate subtotal, delivery charges, and total amount.

### 💳 Checkout
- Enter customer and delivery details.
- Choose Cash on Delivery or simulated online payment.
- Validate customer information.
- Review order details before placing an order.

### ✅ Order Confirmation
- Display generated order ID.
- Show customer and order information.
- Display ordered items and total amount.
- Show payment status.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend UI |
| Vite | Development server and build tool |
| JavaScript (ES6+) | Application logic |
| React Router DOM | Navigation and routing |
| Context API | Global shopping cart state |
| CSS3 | Styling and responsive layout |
| ESLint | Code quality and linting |

## 📂 Project Structure

```text
pizzeria/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Toast.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── data/
│   │   ├── ingredients.js
│   │   └── pizzas.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── OrderPizza.jsx
│   │   ├── BuildPizza.jsx
│   │   ├── ShoppingCart.jsx
│   │   ├── Checkout.jsx
│   │   └── OrderSuccess.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites
- Node.js
- npm

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Navigate to the project directory

```bash
cd pizzeria
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## 🧪 Code Quality Checks

Run ESLint to check for code quality issues:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## 💰 Pricing Logic

The custom pizza price is calculated dynamically:

**Total Price = Selected Base Price + Sum of Selected Ingredient Prices**

The shopping cart calculates the subtotal and applicable delivery charges automatically.

## 💳 Payment Information

This project demonstrates a frontend checkout workflow. It supports Cash on Delivery and simulated online payment selection.

**Note:** No actual payment is processed. The project does not currently use a backend or real payment gateway.

## 🔮 Future Improvements

- Backend API integration.
- User authentication and order history.
- Database integration.
- Real payment gateway integration.
- Persistent cart storage.
- Live order tracking.

## 👨‍💻 Author

**Chetan Sonar**

Computer Engineering Graduate

---

*Built with React.js, creativity, and a love for pizza! 🍕*