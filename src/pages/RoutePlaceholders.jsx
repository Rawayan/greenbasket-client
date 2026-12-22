import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ShoppingBasket,
} from "../components/ui/icons";

export const RoutePlaceholder = ({
  title,
  description,
}) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7faf5] px-5 py-12">
      <section className="w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-lg shadow-green-900/5 md:p-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100">
          <ShoppingBasket
            size={32}
            className="text-green-700"
          />
        </div>

        <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
          GreenBasket
        </p>

        <h1 className="mt-3 text-3xl font-extrabold text-green-950">
          {title}
        </h1>

        <p className="mt-4 leading-7 text-gray-600">
          {description}
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </section>
    </main>
  );
};

export const HomePage = () => (
  <RoutePlaceholder
    title="GreenBasket"
    description="Smart Grocery Marketplace & Delivery System. Homepage development will be completed in the upcoming frontend phase."
  />
);

export const ShopPage = () => (
  <RoutePlaceholder
    title="Shop Groceries"
    description="Browse grocery products, search, filter and discover products from available stores."
  />
);

export const ProductDetailsPage = () => (
  <RoutePlaceholder
    title="Product Details"
    description="Product information, pricing, availability and product details will appear here."
  />
);

export const CartPage = () => (
  <RoutePlaceholder
    title="Shopping Cart"
    description="Your selected grocery products will appear here."
  />
);

export const CheckoutPage = () => (
  <RoutePlaceholder
    title="Checkout"
    description="Review your order, provide delivery information and proceed to payment."
  />
);

export const PaymentSuccessPage = () => (
  <RoutePlaceholder
    title="Payment Successful"
    description="Your payment confirmation will be retrieved from the backend."
  />
);

export const PaymentCancelPage = () => (
  <RoutePlaceholder
    title="Payment Cancelled"
    description="Your payment was not completed. You can return to your order and try again."
  />
);

export const AdminDashboardPage = () => (
  <RoutePlaceholder
    title="Admin Dashboard"
    description="Admin management, stores, users and platform analytics."
  />
);

export const ManagerDashboardPage = () => (
  <RoutePlaceholder
    title="Store Manager Dashboard"
    description="Manage your assigned store, products, inventory and incoming orders."
  />
);

export const CustomerDashboardPage = () => (
  <RoutePlaceholder
    title="My Account"
    description="Manage your profile, orders and grocery shopping activity."
  />
);

export const OrdersPage = () => (
  <RoutePlaceholder
    title="My Orders"
    description="View your order history and current order status."
  />
);

export const ForgotPasswordPage = () => (
  <RoutePlaceholder
    title="Forgot Password"
    description="Password recovery interface will be developed in the authentication frontend step."
  />
);

export const ResetPasswordPage = () => (
  <RoutePlaceholder
    title="Reset Password"
    description="Set a new password using your password recovery link."
  />
);

export const UnauthorizedPage = () => (
  <RoutePlaceholder
    title="Access Denied"
    description="You do not have permission to access this page."
  />
);

export const NotFoundPage = () => (
  <RoutePlaceholder
    title="404 — Page Not Found"
    description="The page you are looking for does not exist."
  />
);
