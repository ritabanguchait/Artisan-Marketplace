# Artisan Marketplace — Full-Stack Ethical E-Commerce Platform

A production-grade, full-stack e-commerce web application dedicated to handcrafted, sustainable artisan goods. Built from scratch following a 12-screen Figma/UI design benchmark featuring an earth-toned aesthetic (Deep Pine `#1E3E33`, Warm Alabaster `#FBF9F5`, Soft Mint `#E8F3EE`) with serif typography (`Playfair Display`) and modern sans-serif readability (`Plus Jakarta Sans`).

Designed with clean, approachable, fresher-friendly full-stack architecture: React 18, Vite, React Router v6, Context API, Node.js, Express.js (ES Modules), MongoDB, and Mongoose ODM.

---

## 🌟 Key Highlights

- **Complete 12-Screen Reference Parity**: Includes Home, Shop Catalog, Product Details, Categories, Auth (Login/Register), Cart, Checkout, User Orders, Admin Dashboard, Admin Categories, Admin Products, and Mobile Responsive Views.
- **Atomic Inventory Safety**: Prevents overselling using MongoDB's `$inc` operator. Order stock is verified before creation, decremented upon checkout, and automatically restored if an order is cancelled.
- **Role-Based Access Control (RBAC)**: Secure JWT authentication with separate permission tiers for standard customers and store administrators.
- **Zero Heavy UI Libraries**: Built using clean, modern Vanilla CSS variables, flexbox, and CSS grid without Tailwind, Bootstrap, or component UI bloat, ensuring maximum performance and complete code ownership.
- **Automated Regression Suite**: 40 end-to-end automated assertions (`npm test`) covering base health, authentication, catalog filtering, atomic inventory decrements, and admin lifecycle operations.

---

## 📸 Reference Screens & Feature Matrix

| Screen | View Name | Core Functionality |
| :--- | :--- | :--- |
| **01** | **Home Page** | Curated hero lifestyle showcase, featured products grid, circular category avatars, value propositions, and customer reviews. |
| **02** | **Shop Catalog** | Live text search, category filtering, dual price slider, star rating filter, sort dropdown (Price, Rating, Newest), and bookmarkable URL parameters. |
| **03** | **Product Detail** | Interactive thumbnail gallery, stock counter, quantity selector, tabbed specifications, customer review submission, and related products carousel. |
| **04** | **Categories** | Visual category directory with curated discipline cards, item count badges, and direct navigation links. |
| **05** | **Authentication** | Split-card login/registration modal with password visibility toggle, client validation, and 1-click customer/admin demo login buttons. |
| **06** | **Shopping Cart** | Line-item cart management, real-time quantity increment/decrement, free shipping calculator ($100 threshold), and order summary card. |
| **07** | **Checkout** | Pre-populated shipping address form, demo payment notice, live line-item review, and order confirmation generation. |
| **08** | **User Dashboard & Orders** | Status tabs (`All`, `Pending`, `Processing`, `Shipped`, `Delivered`, `Cancelled`), order detail inspection modal, and profile/address editor. |
| **09** | **Admin Dashboard** | 4 KPI metric cards (Total Products, Users, Orders, Revenue), SVG monthly revenue trend chart, and recent orders feed. |
| **10** | **Admin Categories** | Interactive categories data table with live search and Category Add/Edit modal. |
| **11** | **Admin Products** | Product catalog table, live category filters, stock indicators, and comprehensive Product Create/Edit modal. |
| **12** | **Mobile Responsive** | 2-column mobile catalog grid, sticky bottom purchase bar on product details, mobile stacked order cards, and persistent bottom navigation bar. |

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 (Vite)
- **Routing**: React Router v6
- **State Management**: React Context API (`AuthContext`, `CartContext`)
- **HTTP Client**: Axios with request/response interceptors for Bearer JWT injection
- **Icons**: Lucide React
- **Design System**: Vanilla CSS Variables, Fluid Typography (`clamp`), CSS Grid & Flexbox

### Backend
- **Runtime**: Node.js (ES Modules `import/export`)
- **Server Framework**: Express.js
- **Database**: MongoDB (Local or Atlas)
- **ODM**: Mongoose 8
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs password hashing
- **Security**: CORS, parameter validation, centralized error handling middleware

---

## 📁 Repository Structure

```
artisan-marketplace/
├── .gitignore                      # Git-ignored files (env, dependencies, private guides)
├── README.md                       # Public project documentation (this file)
├── backend/
│   ├── config/
│   │   └── db.js                   # Mongoose connection logic
│   ├── controllers/
│   │   ├── authController.js       # Register, login, profile management
│   │   ├── categoryController.js   # Category public & admin CRUD
│   │   ├── dashboardController.js  # KPI stats & monthly sales aggregation
│   │   ├── orderController.js      # Stock decrement, sequential order #, cancellation
│   │   ├── productController.js    # Search, filter, pagination, admin CRUD
│   │   └── userController.js       # Admin user management & role toggles
│   ├── middleware/
│   │   ├── authMiddleware.js       # protect & admin JWT guards
│   │   └── errorMiddleware.js      # Centralized error handler & Mongoose CastError interceptor
│   ├── models/
│   │   ├── Category.js             # Category schema
│   │   ├── Order.js                # Order schema with verified line-items & addresses
│   │   ├── Product.js              # Product schema with specifications & stock
│   │   └── User.js                 # User schema with pre-save bcrypt hook
│   ├── routes/
│   │   ├── authRoutes.js           # /api/auth
│   │   ├── categoryRoutes.js       # /api/categories
│   │   ├── dashboardRoutes.js      # /api/dashboard
│   │   ├── orderRoutes.js          # /api/orders
│   │   ├── productRoutes.js        # /api/products
│   │   └── userRoutes.js           # /api/users
│   ├── tests/
│   │   └── e2eRegressionTest.js    # 40-assertion automated test runner
│   ├── utils/
│   │   ├── generateToken.js        # JWT signing utility
│   │   └── seedData.js             # Seeding script with realistic artisan catalog
│   ├── .env.example                # Template for environment variables
│   ├── package.json
│   └── server.js                   # Express application entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── cart/               # OrderSummaryCard
    │   │   ├── common/             # Navbar, Footer, MobileBottomNav, LoadingSpinner
    │   │   ├── dashboard/          # AdminSidebar, UserSidebar, OrderDetailsModal
    │   │   ├── product/            # ProductCard, ProductGrid, ProductGallery, FilterSidebar
    │   │   └── routing/            # ProtectedRoute, AdminRoute
    │   ├── context/
    │   │   ├── AuthContext.jsx     # User authentication state & localStorage sync
    │   │   └── CartContext.jsx     # Cart state, item counters & price calculators
    │   ├── pages/
    │   │   ├── admin/              # AdminDashboard, AdminProducts, AdminCategories, etc.
    │   │   ├── user/               # UserOrdersPage, UserDashboardPage
    │   │   ├── AuthPage.jsx        # Login & Register
    │   │   ├── CartPage.jsx        # Cart table & mobile cards
    │   │   ├── CategoriesPage.jsx  # Category catalog
    │   │   ├── CheckoutPage.jsx    # Shipping form & confirmation
    │   │   ├── HomePage.jsx        # Storefront landing page
    │   │   ├── ProductDetailPage.jsx# Product specification & sticky purchase bar
    │   │   └── ShopPage.jsx        # Search, filters, and catalog grid
    │   ├── services/
    │   │   ├── api.js              # Axios instance with interceptors
    │   │   ├── authService.js      # Authentication endpoints
    │   │   ├── categoryService.js  # Category endpoints
    │   │   ├── orderService.js      # Order & dashboard endpoints
    │   │   └── productService.js   # Product catalog endpoints
    │   ├── App.jsx                 # Route declarations & providers
    │   ├── index.css               # Global design tokens, typography, and responsive rules
    │   └── main.jsx                # React root mount
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## 🚀 Quick Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally on port `27017` (or a MongoDB Atlas connection string).

---

### Step 1: Clone Repository
```bash
git clone https://github.com/yourusername/artisan-marketplace.git
cd artisan-marketplace
```

---

### Step 2: Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   npm install
   ```
2. Create your `.env` configuration file from the provided example:
   ```bash
   cp .env.example .env
   ```
   *(Windows PowerShell: `Copy-Item .env.example .env`)*

   Default configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/artisan_marketplace
   JWT_SECRET=supersecretjwtkey_artisan_marketplace_2025
   CLIENT_URL=http://localhost:5173
   ```
3. Seed the database with sample categories, products, and accounts:
   ```bash
   npm run data:import
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   Backend will run on `http://localhost:5000`.

---

### Step 3: Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd ../frontend
   npm install
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
3. Open your browser and visit:
   ```
   http://localhost:5173
   ```

---

## 🔑 Demo Login Accounts

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Customer** | `ritam@example.com` | `password123` | Browse catalog, place orders, view order tracking, edit profile/addresses. |
| **Administrator** | `admin@artisan.com` | `admin123` | Full access to KPI stats, order status management, product CRUD, category CRUD, and user management. |

> **Tip:** You can also click the **"Demo Customer"** or **"Demo Admin"** 1-click buttons on the `/auth` page to log in instantly.

---

## 📡 REST API Reference

### Authentication & Users (`/api/auth`, `/api/users`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register customer account & return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT token |
| `GET` | `/api/auth/profile` | Customer/Admin | Get authenticated user profile |
| `PUT` | `/api/auth/profile` | Customer/Admin | Update name, phone, password, addresses |
| `GET` | `/api/users` | Admin | Get all users across platform |
| `PUT` | `/api/users/:id/role`| Admin | Toggle user role (`customer` / `admin`) |

### Products & Categories (`/api/products`, `/api/categories`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Public | Paginated product search, filtering, and sorting |
| `GET` | `/api/products/featured` | Public | Curated featured products for Home page |
| `GET` | `/api/products/:id` | Public | Get single product & 4 related category items |
| `POST` | `/api/products` | Admin | Create new artisan product |
| `PUT` | `/api/products/:id` | Admin | Update product details, stock, or pricing |
| `DELETE`| `/api/products/:id` | Admin | Delete a product |
| `GET` | `/api/categories` | Public | List all categories with product counts |
| `POST` | `/api/categories` | Admin | Create category |
| `PUT` | `/api/categories/:id`| Admin | Update category |
| `DELETE`| `/api/categories/:id`| Admin | Delete category |

### Orders & Analytics (`/api/orders`, `/api/dashboard`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/orders` | Customer | Place order with atomic inventory decrement |
| `GET` | `/api/orders/my-orders` | Customer | Get customer's orders with status filtering |
| `GET` | `/api/orders/:id` | Customer/Admin | Get detailed order summary |
| `GET` | `/api/orders` | Admin | Get all platform orders with status filtering |
| `PUT` | `/api/orders/:id/status`| Admin | Update status; auto-restores stock on `Cancelled` |
| `GET` | `/api/dashboard/stats` | Admin | Get 4 KPI totals, revenue trend, and recent orders |

---

## 🧪 Testing

### Automated Backend E2E Tests
Run the automated regression test suite (40 assertions):
```bash
cd backend
npm test
```

**Verifies:**
- API health and 404 handler responses.
- Customer/admin login and token verification.
- Password hashing and rejection of invalid credentials.
- Duplicate email registration rejection (`400 Bad Request`).
- Catalog search, category filtering, and price ranges.
- Mongoose `CastError` handling on malformed IDs (`404 Not Found`).
- Order placement and sequential order number generation (`#ORD...`).
- Atomic stock decrements on purchase.
- Out-of-stock order prevention (`400 Bad Request`).
- RBAC guards blocking customers from admin dashboard (`403 Forbidden`).
- Admin status updates to `Cancelled` and automatic stock refund.
- Automatic cleanup of test artifacts.

### Frontend Production Build
To test frontend production bundling:
```bash
cd frontend
npm run build
```
Builds static assets into `dist/` with 0 warnings/errors.

---

## 📄 License
This project is open-source and available under the [ISC License](LICENSE).
