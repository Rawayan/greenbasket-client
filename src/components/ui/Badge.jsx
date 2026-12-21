const variants = {
  success: "bg-green-100 text-green-800",
  warning: "bg-amber-100 text-amber-800",
  danger: "bg-red-100 text-red-800",
  info: "bg-blue-100 text-blue-800",
  neutral: "bg-gray-100 text-gray-700",
  primary: "bg-brand-100 text-brand-800",
};

const Badge = ({
  children,
  variant = "neutral",
  className = "",
}) => {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        variants[variant] || variants.neutral,
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
};

export default Badge;
