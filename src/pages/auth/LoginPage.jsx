import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { ArrowRight, LockKeyhole } from "../../components/ui/icons";

import { useAuth } from "../../contexts/AuthContext";
import AuthField from "../../components/auth/AuthField";
import AuthHeading from "../../components/auth/AuthHeading";
import GoogleSignInButton from "../../components/auth/GoogleSignInButton";
import Button from "../../components/ui/Button";

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254),

  password: z
    .string()
    .min(1, "Password is required.")
    .max(72),
});

const getDashboardPath = (role) => {
  switch (role) {
    case "admin":
      return "/admin";
    case "manager":
      return "/manager";
    default:
      return "/account";
  }
};

const LoginPage = () => {
  const { login, googleLogin } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const redirectAfterLogin = (user) => {
    const from = location.state?.from;
    const requestedPath = from
      ? `${from.pathname || ""}${from.search || ""}${from.hash || ""}`
      : "";

    const dashboardPath = getDashboardPath(user.role);

    const destination =
      requestedPath &&
      requestedPath !== "/login" &&
      requestedPath !== "/register"
        ? requestedPath
        : dashboardPath;

    navigate(destination, { replace: true });
  };

  const onSubmit = async (values) => {
    setSubmitting(true);

    try {
      const user = await login({
        email: values.email.trim().toLowerCase(),
        password: values.password,
      });

      toast.success("Welcome back to GreenBasket!");

      redirectAfterLogin(user);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to sign in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSuccess = async (credential) => {
    setSubmitting(true);

    try {
      const user = await googleLogin(credential);

      toast.success("Google sign-in successful!");

      redirectAfterLogin(user);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Google sign-in failed."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <AuthHeading
        title="Welcome back!"
        description="Sign in to continue shopping fresh groceries with GreenBasket."
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <AuthField
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          register={register}
          error={errors.email}
          disabled={submitting}
        />

        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              htmlFor="password"
              className="text-sm font-semibold text-gray-700"
            >
              Password
            </label>

            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-brand-700 hover:text-brand-900"
            >
              Forgot password?
            </Link>
          </div>

          <AuthField
            name="password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            register={register}
            error={errors.password}
            disabled={submitting}
          />
        </div>

        <Button
          type="submit"
          fullWidth
          size="lg"
          loading={submitting}
          rightIcon={ArrowRight}
        >
          Sign In
        </Button>
      </form>

      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium text-gray-400">
          OR CONTINUE WITH
        </span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <GoogleSignInButton
        onSuccess={handleGoogleSuccess}
        onError={() => toast.error("Google sign-in failed.")}
        disabled={submitting}
      />

      <div className="mt-8 rounded-xl bg-brand-50 p-4">
        <div className="flex items-start gap-3">
          <LockKeyhole
            size={19}
            className="mt-0.5 shrink-0 text-brand-700"
          />

          <p className="text-xs leading-5 text-brand-900">
            Your account information is protected. Sign in
            securely to manage your orders and profile.
          </p>
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-gray-600">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-bold text-brand-700 hover:text-brand-900"
        >
          Create account
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
