import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { ArrowLeft, Mail } from "../../components/ui/icons";

import { authService } from "../../services/auth.service";
import AuthField from "../../components/auth/AuthField";
import AuthHeading from "../../components/auth/AuthHeading";
import Button from "../../components/ui/Button";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254),
});

const ForgotPasswordPage = () => {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values) => {
  setSubmitting(true);

  try {
    const result = await authService.forgotPassword(
      values.email.trim().toLowerCase()
    );

    setSubmitted(true);

    toast.success(
      result?.message ||
        "If an eligible account exists, reset instructions will be sent."
    );
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
        "Unable to process your request. Please try again."
    );
  } finally {
    setSubmitting(false);
  }
};

  return (
    <div>
      <Link
        to="/login"
        className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-brand-700"
      >
        <ArrowLeft size={17} />
        Back to Login
      </Link>

      <AuthHeading
        eyebrow="ACCOUNT RECOVERY"
        title="Forgot your password?"
        description="Enter your registered email address. If your account is eligible, we will send password reset instructions."
      />

      {submitted ? (
        <div className="rounded-2xl border border-green-100 bg-green-50 p-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
            <Mail size={24} />
          </div>

          <h2 className="text-lg font-bold text-green-950">
            Check your email
          </h2>

          <p className="mt-2 text-sm leading-6 text-green-800">
            If an eligible account exists for the email address,
            password reset instructions will be sent. The reset
            link expires after 15 minutes.
          </p>

          <Link
            to="/login"
            className="mt-5 inline-flex text-sm font-bold text-brand-800 hover:text-brand-950"
          >
            Return to Login
          </Link>
        </div>
      ) : (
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

          <Button
            type="submit"
            fullWidth
            size="lg"
            loading={submitting}
            rightIcon={Mail}
          >
            Send Reset Instructions
          </Button>
        </form>
      )}
    </div>
  );
};

export default ForgotPasswordPage;
