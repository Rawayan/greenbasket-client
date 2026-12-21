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

import {
  HomePage,
  PaymentSuccessPage,
  PaymentCancelPage,
  AdminDashboardPage,
  ManagerDashboardPage,
  CustomerDashboardPage,
  OrdersPage,
  UnauthorizedPage,
  NotFoundPage,
} from "../pages/RoutePlaceholders";

import { ROUTES } from "./routePaths";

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

        {/* Product details require authentication */}
        <Route element={<ProtectedRoute />}>
          <Route
            path={ROUTES.PRODUCT_DETAILS}
            element={<ProductDetailsPage />}
          />
        </Route>

        {/* Customer routes */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["customer"]} />
          }
        >
          <Route
            path="/cart"
            element={<CartPage />}
          />

          <Route
            path="/checkout"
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
            path={ROUTES.ORDERS}
            element={<OrdersPage />}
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

        {/* Admin routes */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["admin"]} />
          }
        >
          <Route
            path={ROUTES.ADMIN}
            element={<AdminDashboardPage />}
          />
        </Route>

        {/* Manager routes */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["manager"]} />
          }
        >
          <Route
            path={ROUTES.MANAGER}
            element={<ManagerDashboardPage />}
          />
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

      {/* Guest authentication routes */}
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