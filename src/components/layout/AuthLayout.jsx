import { Link, Outlet } from "react-router-dom";

import {
  Leaf,
  ShieldCheck,
  Truck,
} from "../../components/ui/icons";

const AuthLayout = () => {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Left promotional panel */}
      <section className="relative hidden overflow-hidden bg-brand-950 px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
        <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full bg-brand-700/30 blur-3xl" />
        <div className="absolute -bottom-36 -left-28 h-96 w-96 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full bg-brand-800/50 blur-3xl" />

        <div className="absolute -bottom-36 -left-28 h-96 w-96 rounded-full bg-brand-700/30 blur-3xl" />

        <Link
          to="/"
          className="relative z-10 inline-flex items-center gap-3"
        >
          <img
            src="/shopping-basket.png"
            alt="GreenBasket logo"
            className="h-12 w-12 rounded-xl object-contain"
          />

          <span className="font-logo text-3xl font-bold">
            GreenBasket
          </span>
        </Link>

        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-green-100">
            <Leaf size={16} />
            Fresh & Natural
          </span>

          <h1 className="mt-7 text-4xl font-extrabold leading-tight xl:text-5xl">
            Fresh groceries,
            <span className="block text-brand-300">
              happier living.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-green-100/75">
            Discover quality groceries, shop from trusted
            stores and enjoy convenient delivery with
            GreenBasket.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <ShieldCheck size={21} />
              </span>

              <div>
                <p className="font-semibold">
                  Secure Shopping
                </p>

                <p className="text-xs text-green-100/65">
                  Protected account access
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Truck size={21} />
              </span>

              <div>
                <p className="font-semibold">
                  Easy Delivery
                </p>

                <p className="text-xs text-green-100/65">
                  Convenient grocery ordering
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-green-100/50">
          © {new Date().getFullYear()} GreenBasket. All rights reserved.
        </p>
      </section>

      {/* Form panel */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-xl font-extrabold text-brand-900 lg:hidden"
          >
            <img src="/shopping-basket.png" alt="GreenBasket logo" className="h-8 w-8 rounded-lg object-contain" />
            GreenBasket
          </Link>

          <Outlet />
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;
