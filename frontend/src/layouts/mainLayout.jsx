import { useState } from "react";
import { Outlet, Link, Navigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Menu, X, LogOut } from "lucide-react";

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

      <header className="bg-gray-900 text-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">

          <Link to="/" className="text-xl font-bold">
            ShopSphere
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center md:gap-4 lg:gap-6 md:flex">

            <Link to="/products" className="hover:text-gray-300">
              Products
            </Link>
            <Link to="/about" className="hover:text-gray-300">
              About
            </Link>

            <Link to="/contact" className="hover:text-gray-300">
              Contact
            </Link>
            <Link to="/cart" className="flex items-center gap-1 hover:text-gray-300">
              Cart
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-700 px-1 text-xs font-bold">
                {totalItems}
              </span>
            </Link>
            {isAuthenticated && user?.role === "customer" && (
              <Link to="/my-orders" className="hover:text-gray-300">
                My Orders
              </Link>
            )}
            {!loading && (
              isAuthenticated ? (
                <>
                  <span className="font-medium">
                    Hi, {user?.name}
                  </span>

                  <button
                    onClick={handleLogout}
                    className="flex gap-2 items-center rounded-lg bg-red-600 px-3 py-1 hover:bg-red-700"
                  >
                    <LogOut size={20} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="hover:text-gray-300">
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
                  >
                    Register
                  </Link>
                </>
              )
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 hover:bg-gray-700 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </nav>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="space-y-4 border-t border-gray-700 px-4 py-5 md:hidden">

            <Link
              to="/products"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-gray-300"
            >
              Products
            </Link>
            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-gray-300"
            >
              About Us
            </Link>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-gray-300"
            >
              Contact Us
            </Link>
            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-gray-300"
            >
              Cart ({totalItems})
            </Link>
            {isAuthenticated && user?.role === "customer" && (
              <Link
                to="/my-orders"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-gray-300"
              >
                My Orders
              </Link>
            )}
            {!loading && (
              isAuthenticated ? (
                <>
                  <p className="font-medium">
                    Hi, {user?.name}
                  </p>

                  <button
                    onClick={handleLogout}
                    className="flex gap-2 items-center rounded-lg bg-red-600 px-4 py-[8px] text-left hover:bg-red-700"
                  >
                    <LogOut size={20} />
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-4">
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="hover:text-gray-300"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="hover:text-gray-300"
                  >
                    Register
                  </Link>
                </div>
              )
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
