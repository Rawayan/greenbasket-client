import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { ArrowRight, UserPlus } from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";
import AuthField from "../../components/auth/AuthField";
import AuthHeading from "../../components/auth/AuthHeading";
import GoogleSignInButton from "../../components/auth/GoogleSignInButton";
import Button from "../../components/ui/Button";

const passwordSchema = z
  .string()
  .min(6, "Password must be at least 6 characters long.")
  .max(72, "Password is too long.")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter.");

const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters.")
      .max(80, "Name cannot exceed 80 characters."),

    email: z
      .string()
      .trim()
      .email("Enter a valid email address.")
      .max(254),

    photoURL: z
      .string()
      .trim()
      .url("Enter a valid photo URL.")
      .max(500, "Photo URL is too long."),

    phone: z
      .string()
      .trim()
      .max(25, "Phone number is too long.")
      .optional()
      .default(""),

    password: passwordSchema,

    confirmPassword: z
      .string()
      .min(1, "Please confirm your password."),

    role: z.enum(["customer", "manager"]),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

const RegisterPage = () => {
  const { register: registerUser, googleLogin } = useAuth();

  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      photoURL: "",
      phone: "",
      password: "",
      confirmPassword: "",
      role: "customer",
    },
  });

  const selectedRole = watch("role");

  const onSubmit = async (values) => {
    setSubmitting(true);

    try {
      const payload = {
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
        phone: values.phone.trim(),
        photoURL: values.photoURL.trim(),
        role: values.role,
      };

      const result = await registerUser(payload);

      if (values.role === "manager") {
        toast.success("Registration submitted. Please wait for Admin approval, then log in.");
      } else {
        toast.success(result?.message || "Registration successful. Please sign in.");
      }

      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Registration failed. Please try again."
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
      navigate(user?.role === "admin" ? "/admin" : user?.role === "manager" ? "/manager" : "/account", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Google sign-in failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <AuthHeading
        title="Create your account"
        description="Join GreenBasket and make grocery shopping easier."
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        <AuthField
          label="Full Name"
          name="name"
          placeholder="Enter your full name"
          autoComplete="name"
          register={register}
          error={errors.name}
          disabled={submitting}
        />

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

        <AuthField
          label="Photo URL"
          name="photoURL"
          type="url"
          placeholder="https://example.com/photo.jpg"
          autoComplete="photo"
          register={register}
          error={errors.photoURL}
          disabled={submitting}
        />

        <AuthField
          label="Phone Number (Optional)"
          name="phone"
          type="tel"
          placeholder="+8801XXXXXXXXX"
          autoComplete="tel"
          register={register}
          error={errors.phone}
          disabled={submitting}
        />

        <AuthField
          label="Password"
          name="password"
          type="password"
          placeholder="At least 6 characters"
          autoComplete="new-password"
          register={register}
          error={errors.password}
          disabled={submitting}
        />

        <AuthField
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          register={register}
          error={errors.confirmPassword}
          disabled={submitting}
        />

        <div>
          <label
            htmlFor="role"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Account Type
          </label>

          <select
            id="role"
            {...register("role")}
            disabled={submitting}
            className="min-h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-800 outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100 disabled:bg-gray-100"
          >
            <option value="customer">
              Customer — Shop groceries
            </option>

            <option value="manager">
              Store Manager — Manage a store
            </option>
          </select>

          {errors.role && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.role.message}
            </p>
          )}

          {selectedRole === "manager" && (
            <p className="mt-2 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
              Store Manager accounts require Admin approval
              before login is enabled.
            </p>
          )}
        </div>

        <Button
          type="submit"
          fullWidth
          size="lg"
          loading={submitting}
          rightIcon={UserPlus}
        >
          Create Account
        </Button>
      </form>

      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium text-gray-400">OR CONTINUE WITH</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <GoogleSignInButton
        onSuccess={handleGoogleSuccess}
        onError={() => toast.error("Google sign-in failed.")}
        disabled={submitting}
      />

      <p className="mt-7 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-brand-700 hover:text-brand-900">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
