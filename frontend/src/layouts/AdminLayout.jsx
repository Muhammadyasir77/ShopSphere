import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";
import { LogOut } from "lucide-react";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Users,
  Menu,
  X,
} from "lucide-react";

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully!");
      navigate("/login");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Logout failed"
      );
    }
  };

  const navLinks = [
    {
      to: "/admin/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      to: "/admin/products",
      label: "Products",
      icon: Package,
    },
    {
      to: "/admin/categories",
      label: "Categories",
      icon: Tags,
    },
    {
      to: "/admin/orders",
      label: "Orders",
      icon: ShoppingCart,
    },
    {
      to: "/admin/users",
      label: "Users",
      icon: Users,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Mobile and Tablet Header */}
      <header className="flex items-center gap-4 bg-gray-900 p-4 text-white lg:hidden">
        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-lg p-2 hover:bg-gray-700"
          aria-label="Open admin menu"
        >
          <Menu size={24} />
        </button>

        <h1 className="text-xl font-bold">
          Admin Panel
        </h1>
      </header>

      <div className="flex min-h-[80vh] gap-6">

        {/* Mobile and Tablet Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`
            fixed inset-y-0 left-0 z-50
            w-72 shrink-0 bg-gray-900 p-5 text-white
            transform transition-transform duration-300
            lg:static lg:z-auto lg:w-64 lg:translate-x-0
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              Admin Panel
            </h2>

            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-2 hover:bg-gray-700 lg:hidden"
              aria-label="Close admin menu"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="space-y-3">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 rounded-lg px-4 py-3 transition hover:bg-gray-700 aria-[current=page]:bg-blue-600 aria-[current=page]:hover:bg-blue-600"
              >
                <Icon size={20} />
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={handleLogout}
            className="mt-8 flex w-full items-center gap-3 rounded-lg bg-red-600 px-4 py-3 text-white hover:bg-red-700"
          >
            <LogOut size={20} />
            Logout
          </button>
        </aside>

        {/* Page Content */}
        <main className="min-w-0 flex-1 p-3 sm:p-5 lg:p-8">
          <div className="min-h-full rounded-xl bg-gray-100">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
}

export default AdminLayout;
