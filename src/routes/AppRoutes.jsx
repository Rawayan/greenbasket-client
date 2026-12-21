import { Routes, Route } from "react-router-dom";

import GuestRoute from "../components/routing/GuestRoute";
import ProtectedRoute from "../components/routing/ProtectedRoute";

import MainLayout from "../components/layout/MainLayout";
import AuthLayout from "../components/layout/AuthLayout";

import {
  HomePage,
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
  ForgotPasswordPage,
  ResetPasswordPage,
  UnauthorizedPage,
  NotFoundPage,
  RoutePlaceholder,
} from "../pages/RoutePlaceholders";

import { ROUTES } from "./routePaths";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Main website layout */}
      <Route element={<MainLayout />}>
        {/* Public pages */}
        <Route
          path={ROUTES.HOME}
          element={<HomePage />}
        />

        <Route
          path={ROUTES.SHOP}
          element={<ShopPage />}
        />

        <Route
          path={ROUTES.PRODUCT_DETAILS}
          element={<ProductDetailsPage />}
        />

        <Route
          path={ROUTES.PAYMENT_SUCCESS}
          element={<PaymentSuccessPage />}
        />

        <Route
          path={ROUTES.PAYMENT_CANCEL}
          element={<PaymentCancelPage />}
        />

        {/* Customer-only pages */}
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

        {/* Unauthorized page */}
        <Route
          element={<ProtectedRoute />}
        >
          <Route
            path={ROUTES.UNAUTHORIZED}
            element={<UnauthorizedPage />}
          />
        </Route>

        {/* Not found */}
        <Route
          path={ROUTES.NOT_FOUND}
          element={<NotFoundPage />}
        />
      </Route>

      {/* Authentication pages use AuthLayout */}
      <Route element={<AuthLayout />}>
        <Route element={<GuestRoute />}>
          <Route
            path={ROUTES.LOGIN}
            element={
              <RoutePlaceholder
                title="Welcome Back"
                description="Sign in to your GreenBasket account."
              />
            }
          />

          <Route
            path={ROUTES.REGISTER}
            element={
              <RoutePlaceholder
                title="Create Account"
                description="Join GreenBasket and start shopping."
              />
            }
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

      {/* Admin dashboard route */}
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

      {/* Store Manager dashboard route */}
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
    </Routes>
  );
};

export default AppRoutes;