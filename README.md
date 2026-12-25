# 📦 ERP-Integrated Inventory & Order Management System

A full-stack inventory and order management system built with **React, Node.js, Express, and MongoDB**, with optional **ERPNext integration** and real-time stock updates.

This project was built as a portfolio MVP to demonstrate how a modern business application can manage products, inventory, customer orders, authentication, and ERP synchronization in one system.

---

## 🚀 What does this project do?

The application provides a simple dashboard for managing inventory and orders.

Users can:

* 🔐 Register and log in securely
* 📦 Create and manage products
* 📊 Monitor available stock
* ⚠️ Identify low-stock products
* 🛒 Create customer orders
* 🔄 Update order status
* ⚡ Receive real-time inventory updates
* 🔗 Synchronize inventory with ERPNext
* 📈 View basic inventory and order summaries

ERPNext integration is **optional**, so the application can also run as a standalone inventory management system.

---

## 🖥️ Application Overview

The project is divided into three main parts:

```text
                    ┌─────────────────────┐
                    │       React         │
                    │      Frontend       │
                    │                     │
                    │ Redux Toolkit        │
                    │ Axios               │
                    │ Socket.IO Client    │
                    └──────────┬──────────┘
                               │
                         REST API / Socket.IO
                               │
                    ┌──────────▼──────────┐
                    │      Express        │
                    │       Backend       │
                    │                     │
                    │ JWT Authentication  │
                    │ REST APIs           │
                    │ Business Logic      │
                    │ ERPNext Service     │
                    └───────┬───────┬─────┘
                            │       │
                         MongoDB   ERPNext
```

### Frontend

Built with:

* React
* Vite
* Redux Toolkit
* Axios
* Socket.IO Client

### Backend

Built with:

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt
* Socket.IO

### ERP Integration

The backend can communicate with ERPNext through its REST API to synchronize:

* Items
* Stock quantities
* ERPNext item codes

---

## ✨ Main Features

### 🔐 Authentication

* User registration
* User login
* Password hashing using bcrypt
* JWT-based authentication
* Protected API routes
* One-day JWT expiration

### 📦 Inventory Management

* Create products
* View products
* Update product information
* Update stock quantities
* Prevent negative stock values
* Identify low-stock products

### 🛒 Order Management

* Create customer orders
* View orders
* View individual order details
* Update order status
* Automatically reduce inventory when an order is created

The backend also uses conditional stock updates to help prevent incorrect inventory reductions.

If an order cannot be completed, the inventory changes are rolled back.

### ⚡ Real-Time Updates

The application uses **Socket.IO** so that important changes can be reflected in the dashboard without manually refreshing the page.

Events include:

```text
stockUpdated
newOrder
inventoryUpdated
erpSyncCompleted
```

### 🔗 ERPNext Integration

ERPNext synchronization is optional.

When configured, the application can read inventory information from ERPNext and synchronize it with the local MongoDB database.

If ERPNext credentials are not provided, the application continues to work normally as a standalone inventory system.

---

## 🛠️ Tech Stack

| Technology    | Purpose                         |
| ------------- | ------------------------------- |
| React         | Frontend UI                     |
| Vite          | Frontend development/build tool |
| Redux Toolkit | State management                |
| Axios         | API communication               |
| Socket.IO     | Real-time updates               |
| Node.js       | Backend runtime                 |
| Express.js    | REST API                        |
| MongoDB       | Database                        |
| Mongoose      | MongoDB ODM                     |
| JWT           | Authentication                  |
| bcrypt        | Password hashing                |
| Docker        | Containerization                |
| ERPNext       | Optional ERP integration        |

---

## 📁 Project Structure

```text
erp_inventory_project/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── services/
│   └── ...
│
├── docker-compose.yml
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js 20+
* npm
* MongoDB

Or alternatively:

* Docker Desktop

ERPNext credentials are only required if you want to use the ERP synchronization feature.

---

## 💻 Run Locally

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd erp_inventory_project
```

### 2. Start the backend

```bash
cd backend
npm install
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

Open the application in your browser and create an account.

---

## 🔑 Environment Variables

### Backend

Create a `.env` file inside the `backend` folder:

```env
PORT=5000

MONGO_URI=mongodb://localhost:27017/inventory_db

JWT_SECRET=your_secure_secret

ERPNEXT_URL=
ERPNEXT_API_KEY=
ERPNEXT_API_SECRET=

FRONTEND_URL=http://localhost:5173
```

### Frontend

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

> ⚠️ Never commit `.env` files to GitHub. ERPNext API credentials should remain on the backend.

---

## 🐳 Running with Docker

If you prefer Docker, you can start the complete application with:

```bash
docker compose up --build
```

This starts:

```text
Frontend  →  http://localhost:5173
Backend   →  http://localhost:5000
MongoDB   →  Docker container
```

MongoDB data is stored using a persistent Docker volume.

ERPNext remains an external service.

---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint             | Description           |
| ------ | -------------------- | --------------------- |
| POST   | `/api/auth/register` | Create a new user     |
| POST   | `/api/auth/login`    | Login and receive JWT |

### Products

| Method | Endpoint                  | Description                 |
| ------ | ------------------------- | --------------------------- |
| GET    | `/api/products`           | Get all products            |
| POST   | `/api/products`           | Create a product            |
| GET    | `/api/products/:id`       | Get a product               |
| PUT    | `/api/products/:id`       | Update a product            |
| PATCH  | `/api/products/:id/stock` | Update stock                |
| POST   | `/api/products/sync`      | Sync inventory from ERPNext |

### Orders

| Method | Endpoint                 | Description         |
| ------ | ------------------------ | ------------------- |
| GET    | `/api/orders`            | Get all orders      |
| POST   | `/api/orders`            | Create an order     |
| GET    | `/api/orders/:id`        | Get an order        |
| PATCH  | `/api/orders/:id/status` | Update order status |

### Health Check

```text
GET /api/health
```

Protected endpoints require:

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## 🧠 Inventory & Order Logic

One of the important parts of this project is the way inventory is handled when an order is created.

The backend does not simply subtract the ordered quantity from stock.

Instead, it checks whether enough stock is available before reducing the inventory.

For example:

```text
Available stock: 10
Customer orders: 4

10 - 4 = 6

Order successful
Remaining stock: 6
```

If the customer tries to order more than what is available:

```text
Available stock: 3
Customer orders: 5

Order rejected
Stock remains: 3
```

This helps prevent negative inventory and inconsistent stock values.

If another operation causes the order process to fail, the application can roll back the inventory change.

---

## 🔄 ERPNext Synchronization

When ERPNext credentials are configured, the application can synchronize inventory from ERPNext.

The synchronization process reads:

```text
ERPNext
   │
   ├── Item
   │
   └── Bin
        │
        ▼
Local MongoDB
        │
        ▼
React Dashboard
```

Products are created or updated locally using the ERPNext item code.

If ERPNext is not configured, the rest of the application continues to work normally.

---

## ⚡ Real-Time Architecture

Socket.IO is used to keep the dashboard updated when important changes happen.

For example:

```text
User A creates an order
        │
        ▼
Backend updates MongoDB
        │
        ▼
Socket.IO event
        │
        ▼
Connected dashboards
        │
        ▼
Inventory updates without refresh
```

This makes the application feel more like a real-time business dashboard rather than a traditional CRUD application.

---

## 🔐 Authentication Flow

The authentication flow works like this:

```text
Register
   ↓
Password hashed with bcrypt
   ↓
User stored in MongoDB
   ↓
Login
   ↓
JWT generated
   ↓
Frontend stores token
   ↓
Token attached to protected API requests
   ↓
Backend verifies JWT
   ↓
Request allowed
```

The JWT contains the user's ID and role and expires after one day.

---

## 📊 Dashboard

The dashboard provides a quick overview of the inventory system, including information such as:

* Total products
* Current stock
* Orders
* Low-stock products
* Recent inventory activity

The goal is to give users a simple view of the current state of the business without having to navigate through multiple pages.

---

## 🚧 Current Limitations

This is an MVP, so there are still areas that can be improved.

Currently, the project does not include:

* Role-specific authorization
* Password reset
* Automated tests
* Production deployment configuration
* Built-in ERPNext deployment
* Advanced reporting
* Multi-warehouse inventory management

These are possible areas for future development.

---

## 🔮 Future Improvements

Some features I would like to add in future versions:

* 👥 Admin and staff roles
* 📍 Multi-warehouse inventory
* 📊 Advanced sales and inventory reports
* 📧 Email notifications
* 🔔 Low-stock notifications
* 🧪 Automated backend and frontend tests
* 📱 Better mobile responsiveness
* 🔄 More complete ERPNext synchronization
* 📈 Sales analytics
* ☁️ Cloud deployment

---

## 🎯 Why I Built This

I built this project to get hands-on experience developing a complete business application rather than just a basic CRUD project.

It allowed me to work with:

* REST API design
* Authentication and authorization concepts
* MongoDB and Mongoose
* React state management
* Real-time communication with Socket.IO
* Inventory business logic
* Transaction/rollback concepts
* Docker
* ERPNext REST APIs
* Frontend/backend integration

It also helped me understand how a frontend, backend, database, and external ERP system can work together as a single application.

---

## 👨‍💻 Project

**ERP-Integrated Inventory & Order Management System**

Built using the MERN stack with optional ERPNext integration.

```text
React + Node.js + Express + MongoDB
              +
          Socket.IO
              +
          ERPNext
```

---

⭐ If you find this project useful or interesting, feel free to explore the code and give it a star.

## Live demo (Vercel)

Deployed on Vercel with a zero-setup seeded demo API (`api/index.js`, in-memory/ephemeral) so login, products, stock, orders and sync work without MongoDB/ERPNext. Demo login: `demo@demo.com` / `Demo123!`. For persistent data, run the Express/MongoDB backend in `backend/` and set `VITE_API_URL` (and optionally `VITE_SOCKET_URL`).

Live: https://erp-inventory-system-zeta.vercel.app
