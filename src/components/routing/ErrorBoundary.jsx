import { Component } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, RotateCcw, ShoppingBasket } from "../../components/ui/icons";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7faf5] px-5 py-12">
        <section className="w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-lg shadow-green-900/5 md:p-12">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
            <ShoppingBasket size={32} />
          </div>

          <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
            GreenBasket
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-green-950">
            Something went wrong
          </h1>

          <p className="mt-4 leading-7 text-gray-600">
            An unexpected error occurred while loading this page. Please try
            again or return to the homepage.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              <RotateCcw size={18} />
              Reload Page
            </button>

            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>
        </section>
      </main>
    );
  }
}

export default ErrorBoundary;
