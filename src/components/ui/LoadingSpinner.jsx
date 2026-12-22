import { LoaderCircle } from "../../components/ui/icons";

const LoadingSpinner = ({
  label = "Loading...",
  size = "default",
  fullScreen = false,
}) => {
  const iconSize = size === "small" ? 18 : size === "large" ? 40 : 28;

  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "flex items-center justify-center gap-3",
        fullScreen ? "min-h-screen" : "py-10",
      ].join(" ")}
    >
      <LoaderCircle
        size={iconSize}
        className="animate-spin text-brand-700"
      />

      <span className="text-sm font-medium text-gray-600">
        {label}
      </span>
    </div>
  );
};

export default LoadingSpinner;
