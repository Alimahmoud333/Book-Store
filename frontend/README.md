# BookStore Frontend

BookStore Frontend is a React.js web application that provides a complete online bookstore experience for customers, administrators, and finance users.

The application communicates with the Laravel backend through RESTful APIs using Axios. It uses React Context API and Reducers for state management and applies LocalStorage caching to optimize performance, minimize unnecessary API requests, and provide faster page loading.

---

# Technologies Used

- React 18
- React Router DOM
- Axios
- React Context API
- React Reducers
- Bootstrap 5
- LocalStorage
- Google Maps React API
- Stripe Payment Integration
- jsPDF

---

# User Roles

The application includes three main roles:

- Customer
- Administrator
- Finance User

Each role has access to dedicated pages and features based on authorization permissions.

---

# Authentication

Authentication features include:

- User registration with input validation
- Secure login
- Logout functionality
- Protected routes based on user roles

Authentication tokens are managed on the client side using Laravel Sanctum authentication.

---

# Customer Features

## Books

Customers can:

- View all available books
- Search for books
- View detailed book information
- Navigate through paginated results
- Check book availability and stock information

Book data is cached using LocalStorage to improve loading speed and reduce repeated API requests.

---

## Categories

Customers can:

- Browse all book categories
- View books that belong to a specific category

Category information is cached locally to provide a faster browsing experience.

---

## Authors

Customers can:

- Browse authors
- View author details
- Explore books written by each author

---

## Store Locations

Customers can:

- View bookstore branches and their locations

---

## Shopping Cart

Cart features include:

- Add books to the cart
- Update book quantities
- Remove books from the cart
- Clear the cart
- View real-time cart updates

The cart is managed using React Context API to provide instant updates across the application.

---

## Checkout

Customers can:

- Enter shipping and delivery information
- Validate input data before submission
- Select delivery location using Google Maps
- Share exact delivery coordinates
- Choose a payment method:
  - Cash on Delivery
  - Stripe Online Payment

- Complete and create orders

---

## Orders

Customers can:

- View their order history
- Access complete order details
- Track order status
- Cancel orders when allowed by system rules

---

## Ratings and Reviews

Customers can:

- Add ratings and reviews for books
- Edit their existing ratings
- Delete their ratings

---

## AI Assistant

Customers can interact with an AI assistant to:

- Receive book recommendations
- Ask questions related to books
- Get assistance while browsing the bookstore

---

# Administrator Dashboard

Administrators can manage:

- Dashboard statistics
- Books
- Categories
- Authors
- Users
- Store locations
- Orders
- Ratings

Management operations include:

- Creating records
- Viewing data
- Updating information
- Deleting records
- Uploading and managing images
- Searching and filtering data

---

# Finance Dashboard

Finance users can manage payments and orders.

## Payments

Available operations:

- View payment records
- Approve payments
- Reject payments
- Mark payments as completed

## Orders

Finance users can:

- View customer orders
- Update order statuses:
  - Pending
  - Paid
  - Shipped
  - Delivered
  - Cancelled

## PDF Invoices

Generate printable invoice documents using jsPDF.

---

# State Management

React Context API and Reducers are used to manage:

- Authentication information
- Customer data
- Administrator data
- Finance data
- Shopping cart state
- Toast notifications and application messages

This approach ensures consistent data management and smooth UI updates across the entire application.

---

# API Integration and Performance Optimization

The frontend communicates with Laravel APIs through Axios.

Performance improvements include:

- Centralized API configuration
- Automatic authorization token handling
- Error handling
- Loading indicators
- LocalStorage caching for frequently accessed data
- Reduced unnecessary API requests
- Faster page rendering
- Efficient state updates

---

# User Interface and User Experience

The application provides:

- Responsive layouts for desktop, tablet, and mobile devices
- Modern Bootstrap 5 components
- Interactive cards, tables, and forms
- Loading indicators during requests
- Toast notifications for user feedback
- Client-side form validation
- Image preview before uploading
- Smooth navigation between pages
- Google Maps integration for accurate delivery locations
- Faster navigation through cached data

---

# Installation

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```
http://localhost:5173
```

---

# Environment Variables

Create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://127.0.0.1:8000/api
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

---

# Testing

The frontend has been tested for:

- API communication
- Authentication and authorization
- Role-based access control
- Customer shopping workflow
- Cart management
- Checkout and payment functionality
- Google Maps location selection
- Administrator operations
- Finance operations
- Responsive design compatibility

---

# Summary

BookStore Frontend is a complete React-based bookstore interface that combines customer shopping functionality, administrative management, finance operations, online payments, location services, AI assistance, and performance optimization through efficient state management and LocalStorage caching.
