import { RefreshCw, WifiOff } from "../../components/ui/icons";

const HomeError = ({ message, onRetry }) => {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
        <WifiOff size={28} />
      </div>

      <h2 className="mt-5 text-xl font-extrabold text-gray-900">
        We couldn't load the homepage
      </h2>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {message ||
          "Please check your connection and try again."}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-800"
      >
        <RefreshCw size={16} />
        Try Again
      </button>
    </div>
  );
};

export default HomeError;
