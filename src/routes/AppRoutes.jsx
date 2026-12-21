import { Routes, Route } from "react-router-dom";

import GuestRoute from "../components/routing/GuestRoute";
import ProtectedRoute from "../components/routing/ProtectedRoute";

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
      {/* Public routes */}
      <Route path={ROUTES.HOME} element={<HomePage />} />

      <Route path={ROUTES.SHOP} element={<ShopPage />} />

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

      {/* Guest-only routes */}
      <Route element={<GuestRoute />}>
        <Route
          path={ROUTES.LOGIN}
          element={
            <RoutePlaceholder
              title="Login"
              description="Sign in to your GreenBasket account."
            />
          }
        />

        <Route
          path={ROUTES.REGISTER}
          element={
            <RoutePlaceholder
              title="Create Account"
              description="Create your GreenBasket account."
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

      {/* Customer-only routes */}
      <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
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

      {/* Admin-only routes */}
      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route
          path={ROUTES.ADMIN}
          element={<AdminDashboardPage />}
        />
      </Route>

      {/* Store Manager-only routes */}
      <Route element={<ProtectedRoute allowedRoles={["manager"]} />}>
        <Route
          path={ROUTES.MANAGER}
          element={<ManagerDashboardPage />}
        />
      </Route>

      {/* Shared authenticated route */}
      <Route element={<ProtectedRoute />}>
        <Route
          path={ROUTES.UNAUTHORIZED}
          element={<UnauthorizedPage />}
        />
      </Route>

      {/* 404 route */}
      <Route
        path={ROUTES.NOT_FOUND}
        element={<NotFoundPage />}
      />
    </Routes>
  );
};

export default AppRoutes;