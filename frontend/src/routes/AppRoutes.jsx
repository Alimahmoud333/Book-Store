import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";
import CustomerLayout from "../layouts/CustomerLayout";
import FinanceLayout from "../layouts/FinanceLayout";

// Landing
import LandingPage from "../pages/landing/LandingPage";

// Auth
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";

// Admin
import AdminCategoriesPage from "../pages/admin/categories/CategoriesPage";
import BooksPage from "../pages/admin/books/BooksPage";
import AuthorsPage from "../pages/admin/authors/AuthorsPage";
import AdminDashboardPage from "../pages/admin/dashboard/AdminDashboardPage";
import UsersPage from "../pages/admin/users/UsersPage";
import OrdersPage from "../pages/admin/orders/OrdersPage";
import StoreLocationsPage from "../pages/admin/store-locations/StoreLocationsPage";
import RatingsPage from "../pages/admin/ratings/RatingsPage";

// Customer
import CustomerCategoriesPage from "../pages/customer/categories/CategoriesPage";
import CategoryDetailsPage from "../pages/customer/categories/CategoryDetailsPage";
import CustomerBooksPage from "../pages/customer/books/BooksPage";
import CustomerBookDetailsPage from "../pages/customer/books/BookDetailsPage";
import CartPage from "../pages/customer/cart/CartPage";
import CustomerOrdersPage from "../pages/customer/orders/OrdersPage";
import OrderDetailsPage from "../pages/customer/orders/OrderDetailsPage";
import CheckoutPage from "../pages/customer/orders/CheckoutPage";
import CustomerAuthorsPage from "../pages/customer/authors/AuthorsPage";
import CustomerAuthorDetailsPage from "../pages/customer/authors/AuthorDetailsPage";
import CustomerStoreLoctionsPage from "../pages/customer/store-locations/StoreLocationsPage";

// Finance
import FinanceDashboardPage from "../pages/finance/dashboard/FinanceDashboardPage";
import FinanceOrdersPage from "../pages/finance/orders/FinanceOrdersPage";
import FinancePaymentsPage from "../pages/finance/payments/FinancePaymentsPage";
import FinancePaymentDetailsPage from "../pages/finance/payments/FinancePaymentDetailsPage";

// Routes Guards
import ProtectedRoute from "./ProtectedRoute";

// 404
import NotFoundPage from "../pages/NotFound/NotFoundPage";
import SuccessPage from "../pages/customer/orders/SuccessPage";
import DetailsPage from "../pages/landing/DetailsPage";
import AdminOrderMapPage from "../pages/admin/orders/AdminOrderMapPage";

export default function AppRoutes() {
  return (
    <Routes>
      {/* =========================
          PUBLIC
      ========================= */}
      <Route element={<MainLayout />}>
        {/* =========================
          GUEST ONLY
      ========================= */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/details" element={<DetailsPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* =========================
          CUSTOMER
      ========================= */}
      <Route
        path="/customer"
        element={
          <ProtectedRoute allowedRoles={["customer"]}>
            <CustomerLayout />
          </ProtectedRoute>
        }>
        <Route path="categories" element={<CustomerCategoriesPage />} />
        <Route path="categories/:id" element={<CategoryDetailsPage />} />
        <Route path="books" element={<CustomerBooksPage />} />
        <Route path="books/:id" element={<CustomerBookDetailsPage />} />
        <Route path="cart" element={<CartPage />} />
        {/* Authors */}
        <Route path="authors" element={<CustomerAuthorsPage />} />
        <Route path="authors/:id" element={<CustomerAuthorDetailsPage />} />
        <Route path="orders" element={<CustomerOrdersPage />} />
        <Route path="orders/:id" element={<OrderDetailsPage />} />
        <Route path="cart/orders/checkout" element={<CheckoutPage />} />
        <Route path="store-locations" element={<CustomerStoreLoctionsPage />} />
        <Route path="success" element={<SuccessPage />} />
      </Route>

      {/* =========================
          ADMIN (with layout)
      ========================= */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout />
          </ProtectedRoute>
        }>
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="authors" element={<AuthorsPage />} />
        <Route path="books" element={<BooksPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="orders/:id/map" element={<AdminOrderMapPage />} />
        <Route path="store-locations" element={<StoreLocationsPage />} />
        <Route path="ratings" element={<RatingsPage />} />
      </Route>

      {/* =========================
          FINANCE (with layout)
      ========================= */}
      <Route
        path="/finance"
        element={
          <ProtectedRoute allowedRoles={["finance"]}>
            <FinanceLayout />
          </ProtectedRoute>
        }>
        <Route path="dashboard" element={<FinanceDashboardPage />} />
        <Route path="orders" element={<FinanceOrdersPage />} />
        <Route path="payments" element={<FinancePaymentsPage />} />
        <Route path="payments/:id" element={<FinancePaymentDetailsPage />} />
      </Route>

      {/* =========================
          NOT FOUND
      ========================= */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
