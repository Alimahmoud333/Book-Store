# BookStore Backend API

This is the Laravel REST API backend for the BookStore full-stack application. It provides all business logic, authentication, database operations, payment processing, and role-based management functionalities.

The backend is built using Laravel and follows a RESTful API architecture. Authentication is secured using Laravel Sanctum and authorization is handled through role-based middleware.

---

# Technologies Used

- Laravel 10
- PHP 8+
- Laravel Sanctum Authentication
- RESTful API Architecture
- MySQL Database
- Eloquent ORM
- Stripe Payment Integration
- Webhook Handling
- File Upload Management
- API Resource Responses
- Middleware Authorization

---

# Main Features

## Authentication System

The API provides a complete authentication system:

- User registration
- User login
- User logout
- Token-based authentication using Sanctum
- User profile management
- Role-based authorization

Available roles:

- Admin
- Finance
- Customer

---

# Public API Features

Public users can:

- Register an account
- Login to the system
- Access public bookstore data
- Receive Stripe payment webhook events

---

# Admin Module

Administrators have full control over the bookstore system.

## Dashboard

- View general statistics and analytics

## Books Management

Admin can:

- Create books
- View all books
- View single book details
- Update book information
- Delete books
- Upload book images
- Manage book quantity and stock

## Categories Management

Admin can:

- Create categories
- View categories
- Update category information
- Delete categories
- Upload category images

## Authors Management

Admin can:

- Create authors
- View authors
- Update author information
- Delete authors
- Upload author images

## Users Management

Admin can:

- View all users
- Update user information
- Change user roles
- Delete users

## Store Locations Management

Admin can:

- Create store locations
- Update store locations
- Delete store locations
- Manage bookstore branches

## Orders Management

Admin can:

- View all orders
- View order details
- Update order status
- Delete orders

## Ratings Management

Admin can:

- View customer ratings
- Manage reviews and feedback

---

# Customer Module

Authenticated customers can:

## Books

- Browse all books
- View book details
- Search books
- Browse paginated book results

## Categories

- View all categories
- View books by category

## Authors

- View authors
- View author details and related books

## Shopping Cart

Customers can:

- Add books to cart
- Update book quantities
- Remove books from cart
- Clear cart contents

## Checkout & Orders

Customers can:

- Create orders
- Enter shipping information
- Select delivery location using Google Maps coordinates
- Store latitude and longitude
- Choose payment methods:
    - Cash on Delivery
    - Stripe Online Payment
- View previous orders
- View order details
- Cancel orders within the allowed time

## Ratings

Customers can:

- Create ratings
- Update their ratings
- Delete their ratings
- View ratings

## AI Assistant

Customers can:

- Send messages to the AI book assistant
- Receive recommendations and answers

---

# Finance Module

Finance users handle payment and financial operations.

## Dashboard

- View financial statistics

## Payment Management

Finance users can:

- View all payments
- View payment details
- Approve payments
- Reject payments
- Mark payments as paid
- Track payment status

## Order Management

Finance users can:

- View customer orders
- View order details
- Update order status:

Available statuses:

- Pending
- Paid
- Shipped
- Delivered
- Cancelled

---

# API Authentication

Protected endpoints require a Sanctum token.

Example:

Authorization: Bearer YOUR_ACCESS_TOKEN

---

# API Endpoints

## Public Routes

POST /api/register  
POST /api/login  
POST /api/stripe/webhook

---

## Admin Routes

/api/admin/dashboard  
/api/admin/books  
/api/admin/categories  
/api/admin/authors  
/api/admin/users  
/api/admin/orders  
/api/admin/ratings  
/api/admin/store-locations

---

## Customer Routes

/api/customer/books  
/api/customer/categories  
/api/customer/authors  
/api/customer/cart  
/api/customer/orders  
/api/customer/ratings  
/api/customer/store-locations  
/api/customer/ai-chat

---

## Finance Routes

/api/finance/dashboard  
/api/finance/payments  
/api/finance/orders

---

# Installation

Clone the project and install dependencies:

```bash
composer install
```

Copy the environment file:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

Configure your database in the `.env` file.

Run migrations and seeders:

```bash
php artisan migrate --seed
```

Create the storage symbolic link:

```bash
php artisan storage:link
```

Start the development server:

```bash
php artisan serve
```

Backend URL:

```
http://127.0.0.1:8000
```

---

# Environment Variables

Example `.env` configuration:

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

---

# Testing

The API was tested using:

- Postman
- Apidog

Tested features include:

- Authentication
- Role permissions
- CRUD operations
- Book management
- Categories management
- Orders and checkout
- Stripe payment flow
- Payment approval
- Ratings
- AI assistant functionality

---

# Security Features

- Laravel Sanctum authentication
- Role-based access middleware
- API request validation
- Protected routes
- Secure payment processing

---

# Backend Summary

This backend provides a complete REST API for an online bookstore including authentication, user management, book management, shopping cart operations, order processing, online payments, financial management, ratings, and AI assistant services.
