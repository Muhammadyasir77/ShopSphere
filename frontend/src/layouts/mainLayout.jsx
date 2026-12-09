import { useState, useEffect } from "react";
import { Outlet, Link, NavLink, Navigate, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";
import {
  Menu,
  X,
  LogOut,
  ShoppingBag,
  ShoppingCart,
  UserRound,
} from "lucide-react";

const navLinks = [
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const desktopLinkClass = ({ isActive }) =>
  `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? "text-blue-400" : "text-gray-300 hover:text-white"
  }`;

const drawerLinkClass = ({ isActive }) =>
  `flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition ${
    isActive
      ? "bg-blue-600/10 text-blue-400"
      : "text-gray-300 hover:bg-gray-800 hover:text-white"
  }`;

function Avatar({ name }) {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-800 text-sm font-semibold text-blue-400">
      {name ? name.charAt(0).toUpperCase() : <UserRound size={17} />}
    </div>
  );
}

// Icon button with item-count badge, used in the top bar on every screen size
function CartButton({ totalItems }) {
  return (
    <NavLink
      to="/cart"
      aria-label={
        totalItems > 0
          ? `Shopping cart, ${totalItems} items`
          : "Shopping cart"
      }
      className={({ isActive }) =>
        `relative flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
          isActive
            ? "bg-gray-800 text-blue-400"
            : "text-gray-300 hover:bg-gray-800 hover:text-white"
        }`
      }
    >
      <ShoppingCart size={20} />

      {totalItems > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[11px] font-bold leading-none text-white">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </NavLink>
  );
}

function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { totalItems } = useCart();
  const { user, isAuthenticated, loading, logout } = useAuth();

  const navigate = useNavigate();

  // Close the menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Close the menu if the screen grows to the desktop layout
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");

    const onChange = (e) => {
      if (e.matches) setMenuOpen(false);
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully!");
      setMenuOpen(false);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  if (!loading && user?.role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const isCustomer = isAuthenticated && user?.role === "customer";

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gray-900"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-gray-800 bg-gray-950 text-white shadow-md">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
        >
          {/* Brand */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 text-xl font-bold tracking-tight sm:text-2xl"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600">
              <ShoppingBag size={20} />
            </div>

            <span className="whitespace-nowrap">
              Shop<span className="text-blue-400">Sphere</span>
            </span>
          </Link>

          {/* Desktop: page links (My Orders only for signed-in customers) */}
          <div className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex xl:gap-2">
            {navLinks.map((item) => (
              <NavLink key={item.to} to={item.to} className={desktopLinkClass}>
                {item.label}
              </NavLink>
            ))}

            {isCustomer && (
              <NavLink to="/my-orders" className={desktopLinkClass}>
                My Orders
              </NavLink>
            )}
          </div>

          {/* Desktop: cart + account */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
            <CartButton totalItems={totalItems} />

            {loading ? (
              <div className="ml-1 h-10 w-44 animate-pulse rounded-lg bg-gray-800" />
            ) : isAuthenticated ? (
              <div className="ml-1 flex items-center gap-3 border-l border-gray-700 pl-4">
                <div className="flex min-w-0 items-center gap-2">
                  <Avatar name={user?.name} />
                  <span className="max-w-24 truncate text-sm font-medium text-gray-200 xl:max-w-36">
                    {user?.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Logout"
                  title="Logout"
                  className="flex h-10 items-center justify-center gap-1.5 rounded-lg border border-red-500/30 px-3 text-sm font-medium text-red-400 transition hover:bg-red-500 hover:text-white xl:px-4"
                >
                  <LogOut size={16} />
                  <span className="hidden xl:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="ml-1 flex items-center gap-2 border-l border-gray-700 pl-4">
                <NavLink to="/login" className={desktopLinkClass}>
                  Login
                </NavLink>

                <Link
                  to="/register"
                  className="whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile & tablet: cart stays visible, everything else in the menu */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <CartButton totalItems={totalItems} />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-700 text-gray-200 transition hover:bg-gray-800"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* Mobile & tablet drawer (scrolls if the screen is short) */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gray-800 bg-gray-950 px-4 py-4 sm:px-6 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={drawerLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}

              {isCustomer && (
                <NavLink
                  to="/my-orders"
                  onClick={() => setMenuOpen(false)}
                  className={drawerLinkClass}
                >
                  My Orders
                </NavLink>
              )}

              <NavLink
                to="/cart"
                onClick={() => setMenuOpen(false)}
                className={drawerLinkClass}
              >
                <span>Shopping Cart</span>
                {totalItems > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs font-bold text-white">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </NavLink>
            </div>

            <div className="mt-4 border-t border-gray-800 pt-4">
              {loading ? (
                <div className="h-12 animate-pulse rounded-lg bg-gray-800" />
              ) : isAuthenticated ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-xl bg-gray-900 p-3">
                    <Avatar name={user?.name} />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {user?.name}
                      </p>
                      <p className="truncate text-xs text-gray-400">
                        {user?.email || "Welcome back"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-500/40 px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-600 hover:text-white"
                  >
                    <LogOut size={17} />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg border border-gray-700 px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-gray-800"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Create Account
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <main
        id="main-content"
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-4 sm:px-6"
      >
        <Outlet />
      </main>

      <footer className="bg-gray-950 text-gray-300">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="text-2xl font-bold text-white">
              ShopSphere
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
              Your destination for convenient online shopping. Discover products
              and enjoy a simple shopping experience.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-white">Quick Links</h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition hover:text-white">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Account links change with login state */}
          <div>
            <h3 className="font-semibold text-white">Customer Account</h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link to="/cart" className="transition hover:text-white">
                  Shopping Cart
                </Link>
              </li>

              {!loading &&
                (isCustomer ? (
                  <li>
                    <Link
                      to="/my-orders"
                      className="transition hover:text-white"
                    >
                      My Orders
                    </Link>
                  </li>
                ) : (
                  !isAuthenticated && (
                    <>
                      <li>
                        <Link
                          to="/login"
                          className="transition hover:text-white"
                        >
                          Login
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/register"
                          className="transition hover:text-white"
                        >
                          Create Account
                        </Link>
                      </li>
                    </>
                  )
                ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="font-semibold text-white">Get in Touch</h3>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Have questions or suggestions? We&apos;d love to hear from you.
            </p>

            <Link
              to="/contact"
              className="mt-4 inline-flex rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-800">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center text-sm text-gray-500 sm:flex-row sm:px-6">
            <p>© {new Date().getFullYear()} ShopSphere. All rights reserved.</p>
            <p>Made with care for a better shopping experience.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;