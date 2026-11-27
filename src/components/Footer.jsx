import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LINKEDIN_URL = "https://www.linkedin.com/in/Vanity";
const PORTFOLIO_URL = "https://my-portfolio-856dc.web.app";
const EMAIL = "iyukurialexandre@gmail.com";
const PHONE_DISPLAY = "0780 733 996";
const PHONE_LINK = "+250780733996";

function IconButton({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-gray-300 transition hover:bg-blue-600 hover:text-white"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const { user } = useAuth();

  return (
    <footer className="mt-12 bg-black text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-900 text-xl">
              🛒
            </span>
            <span className="text-xl font-bold text-white">Marketplace</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            A simple place to buy and sell anything. Post your items in seconds
            and contact sellers directly.
          </p>
          <div className="mt-5 flex gap-3">
            <IconButton href={LINKEDIN_URL} label="LinkedIn">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.5H3V9.75zm6.5 0h3.83v1.57h.06c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.78 2.66 4.78 6.1v5.9h-4v-5.23c0-1.25-.02-2.85-1.74-2.85-1.74 0-2 1.36-2 2.76v5.32h-4V9.75z" />
              </svg>
            </IconButton>
            <IconButton href={PORTFOLIO_URL} label="Portfolio">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
              </svg>
            </IconButton>
            <IconButton href={`mailto:${EMAIL}`} label="Email">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </IconButton>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-white hover:underline">Browse items</Link></li>
            {user ? (
              <>
                <li><Link to="/listings/new" className="hover:text-white hover:underline">Sell an item</Link></li>
                <li><Link to="/my-listings" className="hover:text-white hover:underline">My listings</Link></li>
              </>
            ) : (
              <>
                <li><Link to="/login" className="hover:text-white hover:underline">Log in</Link></li>
                <li><Link to="/register" className="hover:text-white hover:underline">Create account</Link></li>
              </>
            )}
          </ul>
        </div>

        {/* Why us */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Why Marketplace</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>✔ Real sellers with registered accounts</li>
            <li>✔ Contact sellers by email or phone</li>
            <li>✔ Free to post your items</li>
            <li>✔ Mark items as sold when done</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li>
              Phone:{" "}
              <a href={`tel:${PHONE_LINK}`} className="hover:text-white hover:underline">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="break-all">
              Email:{" "}
              <a href={`mailto:${EMAIL}`} className="hover:text-white hover:underline">
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                View my portfolio
              </a>
            </li>
          </ul>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-5 inline-block rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Marketplace. All rights reserved. Built by Iyukuri Alexandre.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            title="Back to top"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700"
          >
            ↑
          </button>
        </div>
      </div>
    </footer>
  );
}