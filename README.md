# BookStore Full Stack Application

A modern full-stack online bookstore developed using Laravel REST API for the backend and React.js for the frontend.

The platform provides a complete e-commerce experience where customers can browse books, manage their shopping cart, place orders with delivery locations using Google Maps, complete payments through Stripe or Cash on Delivery, rate books, and interact with an AI assistant.

The system uses Laravel Sanctum for secure authentication and implements role-based authorization with three main roles:

- Admin
- Finance
- Customer

---

# Technologies Used

## Backend

- Laravel 10
- PHP 8+
- Laravel Sanctum Authentication
- RESTful API Architecture
- MySQL Database
- Eloquent ORM
- Stripe Payment Gateway
- Google Maps Location Support

---

## Frontend

- React 18
- React Router DOM
- Axios
- Context API
- Reducers and Providers
- Bootstrap 5
- LocalStorage Caching
- Responsive UI Design
- Google Maps React API
- jsPDF for invoice generation
- local Storage for chashing

---

# Authentication & Security

The application includes:

- User registration
- User login
- User logout
- Profile management
- Token-based authentication using Laravel Sanctum
- Role-based middleware protection
- Request validation
- Protected API routes

---

# Admin Features

The administrator has complete control over the bookstore system.

## Dashboard

- View overall bookstore statistics and analytics

## Books Management

Admin can:

- View all books
- Create new books
- Update book information
- Delete books
- Upload and manage book images
- Assign books to categories and authors
- Manage book stock and availability

## Categories Management

Admin can:

- View all categories
- Add new categories
- Update category details
- Upload category images
- Delete categories

## Authors Management

Admin can:

- View all authors
- Create authors
- Update author information
- Upload author images
- Delete authors

## Users Management

Admin can:

- View all users
- Update user information
- Change user roles
- Activate or deactivate accounts
- Delete users

## Store Locations Management

Admin can:

- Add bookstore branches and locations
- Update location details
- Delete locations

## Orders Management

Admin can:

- View all customer orders
- View order details
- Update order status
- Delete orders

## Ratings Management

Admin can:

- View all customer ratings
- Review book feedback
- Delete inappropriate ratings

---

# Customer Features

Customers can browse and purchase books through an interactive store.

## Books

Customers can:

- View all available books
- Search books
- Browse paginated book lists
- View detailed information for each book

## Categories

Customers can:

- Browse all categories
- View books related to each category

## Authors

Customers can:

- Browse authors
- View author details and their books

## Store Locations

Customers can:

- View available bookstore locations and branches

## AI Assistant

Customers can:

- Ask questions about books
- Receive AI-generated responses and recommendations

## Shopping Cart

Customers can:

- Add books to cart
- Update quantities
- Remove books from cart
- Clear the complete cart
- View live cart updates

## Checkout & Orders

Customers can:

- Enter shipping information
- Select delivery location using Google Maps
- Save latitude and longitude coordinates
- Choose a payment method:
  - Cash On Delivery
  - Stripe Online Payment
- Create new orders
- View all previous orders
- View detailed order information
- Cancel orders within the allowed cancellation period

## Ratings & Reviews

Customers can:

- View book ratings
- Create ratings and reviews
- Edit their own ratings
- Delete their own ratings

---

# Finance Features

Finance users manage payment and order financial operations.

## Finance Dashboard

Finance users can:

- View financial statistics and summaries

## Payment Management

Finance users can:

- View all payments
- View payment details
- Approve payments
- Reject payments
- Mark payments as paid
- Track payment status

## Finance Orders Management

Finance users can:

- View all customer orders
- View complete order details
- Update order status to:
  - Pending
  - Paid
  - Shipped
  - Delivered
  - Cancelled

---

# Stripe Payment Integration

The bookstore supports secure online payments using Stripe.

Features include:

- Creating Stripe Checkout sessions
- Redirecting customers to Stripe payment pages
- Handling successful payments
- Processing Stripe webhook events
- Automatically updating payment statuses

---

# API Overview

## Public API Endpoints

```text
POST /api/register
POST /api/login
POST /api/stripe/webhook
```

## Protected API Endpoints

All protected requests require:

```text
Authorization: Bearer TOKEN
```

## Admin API

```text
/api/admin/dashboard
/api/admin/books
/api/admin/categories
/api/admin/authors
/api/admin/users
/api/admin/orders
/api/admin/ratings
/api/admin/store-locations
```

## Customer API

```text
/api/customer/books
/api/customer/categories
/api/customer/authors
/api/customer/store-locations
/api/customer/cart
/api/customer/orders
/api/customer/ratings
/api/customer/ai-chat
```

## Finance API

```text
/api/finance/dashboard
/api/finance/payments
/api/finance/orders
```

---

# Backend Installation

```bash
composer install

cp .env.example .env

php artisan key:generate

php artisan migrate --seed

php artisan storage:link

php artisan serve
```

Backend Server:

```text
http://127.0.0.1:8000
```

---

# Frontend Installation

```bash
npm install

npm run dev
```

Frontend Server:

```text
http://localhost:5173
```

---

# Environment Configuration

## Laravel .env

```env
APP_NAME=BookStore

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=bookstore
DB_USERNAME=root
DB_PASSWORD=

STRIPE_KEY=your_stripe_key
STRIPE_SECRET=your_stripe_secret

SANCTUM_STATEFUL_DOMAINS=localhost:5173
```

## React .env

```env
VITE_API_URL=http://127.0.0.1:8000/api

VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

---

# Testing

The application APIs were tested using:

- Postman
- Apidog

Testing includes:

- Authentication and authorization
- User role permissions
- CRUD operations
- Book and category management
- Cart operations
- Checkout process
- Google Maps location selection
- Stripe payment integration
- Payment approval workflow
- Order status updates
- Ratings and reviews
- AI chat functionality

---

# Main Project Highlights

- Complete full-stack bookstore system
- Laravel RESTful API backend
- Modern React frontend
- Secure authentication with Sanctum
- Role-based access control
- Admin, Customer, and Finance dashboards
- Complete book management system
- Shopping cart and checkout workflow
- Google Maps delivery location
- Stripe online payment integration
- Payment approval system
- Order tracking and status management
- AI-powered bookstore assistant
- Ratings and reviews system
- Responsive and user-friendly interface
- LocalStorage optimization for faster data loading

---

# Author

Developed as a Full Stack Web Application using Laravel and React.

This project demonstrates REST API development, frontend state management, secure authentication, payment integration, and a complete e-commerce workflow.
