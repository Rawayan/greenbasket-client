import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Camera, UserPlus } from "../../components/ui/icons";

import { useAuth } from "../../contexts/AuthContext";
import AuthField from "../../components/auth/AuthField";
import AuthHeading from "../../components/auth/AuthHeading";
import GoogleSignInButton from "../../components/auth/GoogleSignInButton";
import Button from "../../components/ui/Button";

const MAX_AVATAR_SIZE = 5 * 1024 * 1024;
const ALLOWED_AVATAR_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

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
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");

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
      phone: "",
      password: "",
      confirmPassword: "",
      role: "customer",
    },
  });

  const selectedRole = watch("role");

  useEffect(() => {
    return () => {
      if (avatarPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      toast.error("Please choose a JPEG, PNG, WEBP, or AVIF image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      toast.error("Profile picture must be 5MB or smaller.");
      event.target.value = "";
      return;
    }

    if (avatarPreview?.startsWith("blob:")) {
      URL.revokeObjectURL(avatarPreview);
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const removeAvatar = () => {
    if (avatarPreview?.startsWith("blob:")) {
      URL.revokeObjectURL(avatarPreview);
    }
    setAvatarFile(null);
    setAvatarPreview("");
  };

  const onSubmit = async (values) => {
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("name", values.name.trim());
      formData.append("email", values.email.trim().toLowerCase());
      formData.append("password", values.password);
      formData.append("phone", values.phone.trim());
      formData.append("role", values.role);

      if (avatarFile) {
        formData.append("avatar", avatarFile);
      }

      const result = await registerUser(formData);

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
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Profile Picture (Optional)
          </label>
          <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50/70 p-3">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-white text-gray-400">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="Profile preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Camera size={24} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:border-brand-300 hover:text-brand-700">
                <Camera size={16} />
                <span>{avatarFile ? "Change photo" : "Upload photo"}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  className="hidden"
                  onChange={handleAvatarChange}
                  disabled={submitting}
                />
              </label>
              <p className="mt-2 text-xs leading-5 text-gray-500">
                JPG, PNG, WEBP or AVIF. Max 5MB.
              </p>
              {avatarFile ? (
                <button
                  type="button"
                  onClick={removeAvatar}
                  disabled={submitting}
                  className="mt-1 text-xs font-semibold text-red-600 hover:text-red-700"
                >
                  Remove selected photo
                </button>
              ) : null}
            </div>
          </div>
        </div>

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
