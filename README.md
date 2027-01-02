# 🛒 QuiCart — Full-Stack E-Commerce Platform

**QuiCart** is a full-stack e-commerce application built to provide a seamless online shopping experience with dedicated customer and admin functionality. It features product management, shopping cart functionality, order management, authentication, and automated inventory monitoring.

The project focuses on building a complete client-server application using modern web technologies, REST APIs, relational database management, and background event-driven workflows.

---

## 📸 Application Screenshots

### Homepage
![QuiCart Homepage](./screenshots/homepage.png)

### Product Details
![Product Details](./screenshots/products.png)

### Shopping Cart
![Shopping Cart](./screenshots/checkout.png)

### Admin Dashboard
![Admin Dashboard](./screenshots/admin-dashboard.png)


## ✨ Features

### 👤 Customer Features
- **User Authentication:** Secure registration, login, and protected routes.
- **Product Browsing:** Explore available products and view individual product details.
- **Shopping Cart:** Add, remove, and update product quantities.
- **Address Management:** Add, edit, and manage delivery addresses.
- **Checkout:** Proceed through the order placement process.
- **Order Management:** View previous orders and their details.
- **Order Tracking:** Track order status and stay updated on purchases.

### 🛠️ Admin Features
- **Admin Dashboard:** Monitor important store statistics.
- **Product Management:** Manage products and inventory.
- **Order Management:** View and manage customer orders.
- **User Management:** Access and manage registered users.
- **Inventory Monitoring:** Monitor product stock levels.
- **Low Stock Alerts:** Automated notifications when product inventory falls below a predefined threshold.

### ⚙️ Backend & Automation
- RESTful API architecture.
- JWT-based authentication.
- PostgreSQL database with Prisma ORM.
- Background event-driven workflows using Inngest.
- Automated low-stock alert processing.
- Environment-based configuration.

---

## 🧰 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Language | TypeScript |
| Database | PostgreSQL (Neon) |
| ORM | Prisma |
| Authentication | JSON Web Tokens (JWT) |
| Background Jobs | Inngest |
| Deployment | Vercel |

---

## 🏗️ Project Architecture

QuiCart follows a client-server architecture with separate frontend and backend applications.

```text
QuiCart/
│
├── client-frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── assets/
│   │   └── ...
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── prisma/
│   ├── inngest/
│   └── package.json
│
└── README.md
```

*Note: The directory tree is illustrative; adjust it to match the actual source folders.*

---

## 🔄 Automated Inventory Monitoring

QuiCart uses **Inngest** to handle background inventory-related workflows.

When product stock is updated, an event is triggered:

```text
inventory/stock.updated
          |
          v
    Inngest Event
          |
          v
   Check Stock Level
          |
          v
   Stock Below 10?
       /      \
     Yes       No
      |         |
      v         v
  Send Alert   Continue
```

This helps administrators identify products running low on inventory without manually checking every product.

---

## 🚀 Getting Started

Follow these steps to run QuiCart locally.

### 1. Clone the Repository

```bash
git clone https://github.com/AmanSidhu00/QuiCart.git

cd QuiCart
```

### 2. Set Up the Backend

```bash
cd server

npm install
```

Create a `.env` file in the server directory and configure the required environment variables.

```env
DATABASE_URL=your_neon_postgresql_connection_string

JWT_SECRET=your_jwt_secret

ADMIN_EMAILS=your_admin_email@example.com

# Add other required environment variables
# based on your server configuration.
```

Generate the Prisma client and synchronize the database schema:

```bash
npx prisma generate
npx prisma db push
```

Start the backend:

```bash
npm run dev
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd client-frontend

npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=your_backend_api_url
VITE_CURRENCY_SYMBOL=$
```

Start the frontend:

```bash
npm run dev
```

The application should now be accessible at the local development URL displayed by Vite.

---

## 🧠 Key Technical Concepts

Some of the important engineering concepts implemented in this project include:

- Client-server communication through REST APIs.
- Authentication and authorization using JWT.
- Global state management using React Context API.
- Relational database modeling with PostgreSQL.
- Database operations and schema management using Prisma.
- Protected frontend and backend routes.
- Asynchronous background processing using Inngest.
- Environment-based configuration for deployment.

---

## 🎯 Project Objective

The objective of QuiCart was to gain practical experience in developing a complete full-stack application, understand how frontend and backend systems communicate, work with relational databases, and implement real-world application workflows.

Building this project helped strengthen my understanding of React, TypeScript, backend development, database management, API integration, and application deployment.

---

## 👨‍💻 Author

**Amandeep Singh**

- GitHub: [@AmanSidhu00](https://github.com/AmanSidhu00)
- Project: [QuiCart](https://github.com/AmanSidhu00/QuiCart)
- Live: https://qui-cart-psi.vercel.app/

---

⭐ If you find this project interesting, consider giving it a star!