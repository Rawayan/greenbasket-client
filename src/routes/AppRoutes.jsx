
import { Routes, Route } from "react-router-dom";

import GuestRoute from "../components/routing/GuestRoute";
import ProtectedRoute from "../components/routing/ProtectedRoute";

import MainLayout from "../components/layout/MainLayout";
import AuthLayout from "../components/layout/AuthLayout";

import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";

import ShopPage from "../pages/shop/ShopPage";
import ProductDetailsPage from "../pages/products/ProductDetailsPage";
import CartPage from "../pages/cart/CartPage";
import CheckoutPage from "../pages/checkout/CheckoutPage";
import OrderPlacedPage from "../pages/checkout/OrderPlacedPage";

import PaymentSuccessPage from "../pages/payment/PaymentSuccessPage";
import PaymentCancelPage from "../pages/payment/PaymentCancelPage";

import {
  UnauthorizedPage,
  NotFoundPage,
} from "../pages/RoutePlaceholders";

import HomePage from "../pages/home/HomePage";

import AdminDashboardLayout from "../pages/admin/AdminDashboardLayout";
import AdminOverviewPage from "../pages/admin/AdminOverviewPage";

import {
  AdminUsersPage,
  AdminStoresPage,
  AdminCategoriesPage,
  AdminProductsPage,
  AdminOrdersPage,
  AdminPaymentsPage,
} from "../pages/admin/AdminManagementPages";

import ManagerDashboardLayout from "../pages/manager/ManagerDashboardLayout";
import ManagerOverviewPage from "../pages/manager/ManagerOverviewPage";
import ManagerStorePage from "../pages/manager/ManagerStorePage";
import ManagerProductsPage from "../pages/manager/ManagerProductsPage";
import ManagerOrdersPage from "../pages/manager/ManagerOrdersPage";
import ManagerProfilePage from "../pages/manager/ManagerProfilePage";

import CustomerDashboardPage from "../pages/customer/CustomerDashboardPage";
import CustomerProfilePage from "../pages/customer/CustomerProfilePage";
import CustomerOrdersPage from "../pages/customer/CustomerOrdersPage";

import AssistantPage from "../pages/assistant/AssistantPage";

import { ROUTES } from "../components/routing/routePaths";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path={ROUTES.HOME}
          element={<HomePage />}
        />

        <Route
          path={ROUTES.SHOP}
          element={<ShopPage />}
        />

        <Route element={<ProtectedRoute />}>
          <Route
            path={ROUTES.PRODUCT_DETAILS}
            element={<ProductDetailsPage />}
          />
        </Route>

        {/* Customer Routes */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["customer"]} />
          }
        >
          <Route
            path={ROUTES.CART}
            element={<CartPage />}
          />

          <Route
            path={ROUTES.CHECKOUT}
            element={<CheckoutPage />}
          />

          <Route
            path="/order-placed"
            element={<OrderPlacedPage />}
          />

          <Route
            path={ROUTES.ACCOUNT}
            element={<CustomerDashboardPage />}
          />

          <Route
            path={ROUTES.ACCOUNT_PROFILE}
            element={<CustomerProfilePage />}
          />

          <Route
            path={ROUTES.ORDERS}
            element={<CustomerOrdersPage />}
          />

          <Route
            path={ROUTES.ASSISTANT}
            element={<AssistantPage />}
          />

          <Route
            path={ROUTES.PAYMENT_SUCCESS}
            element={<PaymentSuccessPage />}
          />

          <Route
            path={ROUTES.PAYMENT_CANCEL}
            element={<PaymentCancelPage />}
          />
        </Route>

        {/* Admin Dashboard */}
        <Route
          path={ROUTES.ADMIN}
          element={
            <ProtectedRoute allowedRoles={["admin"]} />
          }
        >
          <Route element={<AdminDashboardLayout />}>
            <Route
              index
              element={<AdminOverviewPage />}
            />

            <Route
              path="users"
              element={<AdminUsersPage />}
            />

            <Route
              path="stores"
              element={<AdminStoresPage />}
            />

            <Route
              path="categories"
              element={<AdminCategoriesPage />}
            />

            <Route
              path="products"
              element={<AdminProductsPage />}
            />

            <Route
              path="orders"
              element={<AdminOrdersPage />}
            />

            <Route
              path="payments"
              element={<AdminPaymentsPage />}
            />
          </Route>
        </Route>

        {/* Store Manager Dashboard */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["manager"]} />
          }
        >
          <Route
            path={ROUTES.MANAGER}
            element={<ManagerDashboardLayout />}
          >
            <Route
              index
              element={<ManagerOverviewPage />}
            />

            <Route
              path="store"
              element={<ManagerStorePage />}
            />

            <Route
              path="products"
              element={<ManagerProductsPage />}
            />

            <Route
              path="inventory"
              element={
                <ManagerProductsPage inventoryOnly />
              }
            />

            <Route
              path="orders"
              element={<ManagerOrdersPage />}
            />

            <Route
              path="profile"
              element={<ManagerProfilePage />}
            />
          </Route>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route
            path={ROUTES.UNAUTHORIZED}
            element={<UnauthorizedPage />}
          />
        </Route>

        <Route
          path={ROUTES.NOT_FOUND}
          element={<NotFoundPage />}
        />
      </Route>

      {/* Guest Authentication Routes */}
      <Route element={<AuthLayout />}>
        <Route element={<GuestRoute />}>
          <Route
            path={ROUTES.LOGIN}
            element={<LoginPage />}
          />

          <Route
            path={ROUTES.REGISTER}
            element={<RegisterPage />}
          />

          <Route
            path={ROUTES.FORGOT_PASSWORD}
            element={<ForgotPasswordPage />}
          />

          <Route
            path={ROUTES.RESET_PASSWORD}
            element={<ResetPasswordPage />}
          />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
