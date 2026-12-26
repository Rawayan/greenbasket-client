import { LoaderCircle } from "../../components/ui/icons";

const variants = {
  primary:
    "bg-brand-700 text-white hover:bg-brand-800 focus-visible:ring-brand-500 shadow-sm hover:shadow-md",

  secondary:
    "bg-brand-50 text-brand-800 hover:bg-brand-100 focus-visible:ring-brand-500",

  outline:
    "border border-brand-700 bg-white text-brand-700 hover:bg-brand-50 focus-visible:ring-brand-500",

  accent:
    "bg-accent-500 text-white hover:bg-accent-600 focus-visible:ring-accent-400 shadow-sm hover:shadow-md",

  danger:
    "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",

  ghost:
    "bg-transparent text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-400",
};

const sizes = {
  sm: "min-h-9 px-3 text-sm",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  loading = false,
  disabled = false,
  fullWidth = false,
  className = "",
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold",
        "transition-all duration-200 hover:-translate-y-0.5",
        "focus-visible:outline-none focus-visible:ring-4",
        "disabled:pointer-events-none disabled:opacity-60",
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <LoaderCircle
          size={18}
          className="animate-spin"
          aria-hidden="true"
        />
      ) : LeftIcon ? (
        <LeftIcon size={18} aria-hidden="true" />
      ) : null}

      <span>{children}</span>

      {!loading && RightIcon && (
        <RightIcon size={18} aria-hidden="true" />
      )}
    </button>
  );
};

export default Button;
