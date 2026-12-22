import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { ArrowLeft, LockKeyhole } from "../../components/ui/icons";

import { authService } from "../../services/auth.service";
import AuthField from "../../components/auth/AuthField";
import AuthHeading from "../../components/auth/AuthHeading";
import Button from "../../components/ui/Button";

const passwordSchema = z
  .string()
  .min(8, "Password must contain at least 8 characters.")
  .max(72, "Password is too long.")
  .regex(/[a-z]/, "Include at least one lowercase letter.")
  .regex(/[A-Z]/, "Include at least one uppercase letter.")
  .regex(/[0-9]/, "Include at least one number.");

const resetPasswordSchema = z
  .object({
    password: passwordSchema,

    confirmPassword: z
      .string()
      .min(1, "Please confirm your password."),
  })
  .refine(
    (values) => values.password === values.confirmPassword,
    {
      message: "Passwords do not match.",
      path: ["confirmPassword"],
    }
  );

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token") || "";

  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values) => {
    if (!/^[a-f0-9]{64}$/i.test(token)) {
      toast.error("Invalid or expired password reset link.");
      return;
    }

    setSubmitting(true);

    try {
      const result = await authService.resetPassword({
        token,
        password: values.password,
      });

      setCompleted(true);

      toast.success(
        result?.message || "Password reset successful."
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Password reset failed. The link may have expired."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!token || !/^[a-f0-9]{64}$/i.test(token)) {
    return (
      <div>
        <AuthHeading
          eyebrow="ACCOUNT RECOVERY"
          title="Invalid reset link"
          description="This password reset link is missing or invalid. Request a new reset link to continue."
        />

        <Link
          to="/forgot-password"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-white hover:bg-brand-800"
        >
          Request New Link
        </Link>
      </div>
    );
  }

  if (completed) {
    return (
      <div>
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
          <LockKeyhole size={26} />
        </div>

        <AuthHeading
          eyebrow="PASSWORD UPDATED"
          title="You're all set!"
          description="Your password has been changed successfully. You can now sign in using your new password."
        />

        <Button
          fullWidth
          onClick={() => navigate("/login", { replace: true })}
        >
          Go to Login
        </Button>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/login"
        className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-brand-700"
      >
        <ArrowLeft size={17} />
        Back to Login
      </Link>

      <AuthHeading
        eyebrow="ACCOUNT RECOVERY"
        title="Create a new password"
        description="Choose a strong password for your GreenBasket account."
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <AuthField
          label="New Password"
          name="password"
          type="password"
          placeholder="Enter your new password"
          autoComplete="new-password"
          register={register}
          error={errors.password}
          disabled={submitting}
        />

        <AuthField
          label="Confirm New Password"
          name="confirmPassword"
          type="password"
          placeholder="Re-enter your new password"
          autoComplete="new-password"
          register={register}
          error={errors.confirmPassword}
          disabled={submitting}
        />

        <Button
          type="submit"
          fullWidth
          size="lg"
          loading={submitting}
          rightIcon={LockKeyhole}
        >
          Reset Password
        </Button>
      </form>
    </div>
  );
};

export default ResetPasswordPage;
