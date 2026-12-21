import { Routes, Route } from "react-router-dom";

import GuestRoute from "../components/routing/GuestRoute";
import ProtectedRoute from "../components/routing/ProtectedRoute";
import ShopPage from "../pages/shop/ShopPage";
import ProductDetailsPage from "../pages/products/ProductDetailsPage";

import MainLayout from "../components/layout/MainLayout";
import AuthLayout from "../components/layout/AuthLayout";

import HomePage from "../pages/home/HomePage";

import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";

import {
  ShopPage,
  ProductDetailsPage,
  CartPage,
  CheckoutPage,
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
      {/* Main website layout */}
      <Route element={<MainLayout />}>
        <Route
          path={ROUTES.HOME}
          element={<HomePage />}
        />

        <Route
          path={ROUTES.SHOP}
          element={<ShopPage />}
        />

       

        <Route
          path={ROUTES.SHOP}
          element={<ShopPage />}
        />

        {/* Product Details - Login Required */}
<Route element={<ProtectedRoute />}>
  <Route
    path={ROUTES.PRODUCT_DETAILS}
    element={<ProductDetailsPage />}
  />
</Route>

        <Route
          path={ROUTES.PAYMENT_SUCCESS}
          element={<PaymentSuccessPage />}
        />

        <Route
          path={ROUTES.PAYMENT_CANCEL}
          element={<PaymentCancelPage />}
        />

        {/* Customer routes */}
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
            path={ROUTES.ACCOUNT}
            element={<CustomerDashboardPage />}
          />

          <Route
            path={ROUTES.ORDERS}
            element={<OrdersPage />}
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

        {/* Authenticated shared routes */}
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

      {/* Authentication layout */}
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