import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ShoppingBasket,
  Twitter,
} from "lucide-react";

import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-950 text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-brand-200">
                <ShoppingBasket size={25} />
              </span>

              <span className="text-2xl font-extrabold">
                GreenBasket
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-green-100/75">
              Your trusted online grocery marketplace.
              Discover fresh products and enjoy convenient
              delivery right at your doorstep.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <Facebook size={18} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://www.twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-base font-bold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-green-100/75">
              <li>
                <Link
                  to="/"
                  className="transition hover:text-white"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="transition hover:text-white"
                >
                  Shop Products
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="transition hover:text-white"
                >
                  Shopping Cart
                </Link>
              </li>

              <li>
                <Link
                  to="/account"
                  className="transition hover:text-white"
                >
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer support */}
          <div>
            <h3 className="text-base font-bold">
              Customer Support
            </h3>

            <ul className="mt-5 space-y-4 text-sm text-green-100/75">
              <li className="flex items-start gap-3">
                <Mail
                  size={18}
                  className="mt-0.5 shrink-0 text-brand-300"
                />

                <span>support@greenbasket.com</span>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  size={18}
                  className="mt-0.5 shrink-0 text-brand-300"
                />

                <span>+880 1700-000000</span>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-brand-300"
                />

                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>

          {/* Newsletter visual section */}
          <div>
            <h3 className="text-base font-bold">
              Fresh Updates
            </h3>

            <p className="mt-5 text-sm leading-7 text-green-100/75">
              Stay connected with GreenBasket for fresh
              products, new arrivals and grocery updates.
            </p>

            <Link
              to="/shop"
              className="mt-5 inline-flex rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-brand-950 transition hover:bg-brand-400"
            >
              Explore Products
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-center text-xs text-green-100/60 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            © {currentYear} GreenBasket. All rights reserved.
          </p>

          <p>
            Fresh & Natural. Delivered with Care.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
