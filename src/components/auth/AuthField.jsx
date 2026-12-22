import { useState } from "react";

import {
  Eye,
  EyeOff,
} from "../../components/ui/icons";

const AuthField = ({
  label,
  name,
  type = "text",
  placeholder,
  register,
  error,
  autoComplete,
  disabled = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType =
    isPassword && showPassword ? "text" : type;

  return (
    <div className="w-full">
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={name}
          type={inputType}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          {...register(name)}
          className={[
            "min-h-12 w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-900",
            "outline-none transition placeholder:text-gray-400",
            "focus:border-brand-600 focus:ring-4 focus:ring-brand-100",
            "disabled:cursor-not-allowed disabled:bg-gray-100",
            error ? "border-red-400" : "border-gray-200",
            isPassword ? "pr-12" : "",
          ].join(" ")}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            aria-label={
              showPassword ? "Hide password" : "Show password"
            }
          >
            {showPassword ? (
              <EyeOff size={19} />
            ) : (
              <Eye size={19} />
            )}
          </button>
        )}
      </div>

      {error && (
        <p
          id={`${name}-error`}
          className="mt-1.5 text-xs font-medium text-red-600"
        >
          {error.message}
        </p>
      )}
    </div>
  );
};

export default AuthField;
