import { useState } from "react";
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

function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { totalItems } = useCart();
  const { user, isAuthenticated, loading, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully!");
      setMenuOpen(false);
      navigate("/login");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Logout failed"
      );
    }
  };

  if (!loading && user?.role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col">


      <header className="sticky top-0 z-50 border-b border-gray-800 bg-gray-950 text-white shadow-md">

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">

          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-2xl font-bold tracking-tight"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
              <ShoppingBag size={21} />
            </div>

            <span>
              Shop<span className="text-blue-400">Sphere</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 md:flex">

            {[
              { to: "/products", label: "Products" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${isActive
                    ? "text-blue-400"
                    : "text-gray-300 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Cart */}
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `relative flex items-center gap-2 text-sm font-medium transition-colors ${isActive
                  ? "text-blue-400"
                  : "text-gray-300 hover:text-white"
                }`
              }
            >
              <ShoppingCart size={19} />
              Cart

              {totalItems > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-bold text-white">
                  {totalItems}
                </span>
              )}
            </NavLink>

            {/* My Orders */}
            {isAuthenticated && user?.role === "customer" && (
              <NavLink
                to="/my-orders"
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${isActive
                    ? "text-blue-400"
                    : "text-gray-300 hover:text-white"
                  }`
                }
              >
                My Orders
              </NavLink>
            )}

            {/* Authentication */}
            {!loading && (
              isAuthenticated ? (
                <div className="flex items-center gap-4 border-l border-gray-700 pl-6">

                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800 text-blue-400">
                      <UserRound size={17} />
                    </div>

                    <span className="max-w-32 truncate text-sm font-medium text-gray-200">
                      {user?.name}
                    </span>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-lg border border-red-500/30 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500 hover:text-white"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>

                </div>
              ) : (
                <div className="flex items-center gap-5 border-l border-gray-700 pl-6">

                  <NavLink
                    to="/login"
                    className={({ isActive }) =>
                      `text-sm font-medium transition-colors ${isActive
                        ? "text-blue-400"
                        : "text-gray-300 hover:text-white"
                      }`
                    }
                  >
                    Login
                  </NavLink>

                  <Link
                    to="/register"
                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                  >
                    Register
                  </Link>

                </div>
              )
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-gray-700 p-2 text-gray-200 transition hover:bg-gray-800 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

        </nav>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-gray-800 bg-gray-950 px-5 py-5 md:hidden"
          >

            <div className="flex flex-col gap-1">

              {[
                { to: "/products", label: "Products" },
                { to: "/about", label: "About Us" },
                { to: "/contact", label: "Contact Us" },
                { to: "/cart", label: `Shopping Cart (${totalItems})` },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-sm font-medium transition ${isActive
                      ? "bg-blue-600/10 text-blue-400"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {isAuthenticated && user?.role === "customer" && (
                <NavLink
                  to="/my-orders"
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-sm font-medium transition ${isActive
                      ? "bg-blue-600/10 text-blue-400"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    }`
                  }
                >
                  My Orders
                </NavLink>
              )}

            </div>

            {!loading && (
              <div className="mt-5 border-t border-gray-800 pt-5">

                {isAuthenticated ? (
                  <div className="space-y-4">

                    <div className="flex items-center gap-3 px-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-blue-400">
                        <UserRound size={18} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-white">
                          {user?.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          Welcome back
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>

                  </div>
                ) : (
                  <div className="flex flex-col gap-3">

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
            )}

          </div>
        )}

      </header>


      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-4 sm:px-6">
        <Outlet />
      </main>


      <footer className="bg-gray-950 text-gray-300">

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="text-2xl font-bold text-white">
              ShopSphere
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
              Your destination for convenient online shopping.
              Discover products and enjoy a simple shopping experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white">
              Quick Links
            </h3>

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

          {/* Customer Links */}
          <div>
            <h3 className="font-semibold text-white">
              Customer Account
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link to="/cart" className="transition hover:text-white">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/my-orders" className="transition hover:text-white">
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-white">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition hover:text-white">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white">
              Get in Touch
            </h3>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Have questions or suggestions?
              We'd love to hear from you.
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
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-center text-sm text-gray-500 sm:flex-row">
            <p>© 2026 ShopSphere. All rights reserved.</p>
            <p>Made with care for a better shopping experience.</p>
          </div>
        </div>

      </footer>


    </div>
  );
}

export default MainLayout;
