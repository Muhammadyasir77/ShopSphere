import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ChevronRight,
  Clock,
  Layers,
  Package,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";

const STATUS_STYLES = {
  pending: "bg-amber-50 text-amber-700",
  processing: "bg-blue-50 text-blue-700",
  shipped: "bg-blue-50 text-blue-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700",
};

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? value.toLocaleString("en-PK") : price;
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }) {
  const style =
    STATUS_STYLES[String(status).toLowerCase()] ||
    "bg-slate-100 text-slate-700";

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${style}`}
    >
      {status}
    </span>
  );
}

function StatCard({ label, icon: Icon, tone, loading, error, value }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-500">{label}</p>

        <div className="mt-3">
          {loading ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-100" />
          ) : error ? (
            <p className="flex items-center gap-1.5 text-lg font-semibold text-red-600">
              <AlertCircle size={18} />
              Error
            </p>
          ) : (
            <p className="truncate text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {value}
            </p>
          )}
        </div>
      </div>

      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}
      >
        <Icon size={22} />
      </div>
    </div>
  );
}

function Panel({ title, linkTo, linkLabel, children }) {
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5">
        <h2 className="text-lg font-bold tracking-tight text-slate-950">
          {title}
        </h2>

        <Link
          to={linkTo}
          className="inline-flex shrink-0 items-center gap-0.5 text-sm font-medium text-blue-600 transition hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          {linkLabel}
          <ChevronRight size={16} />
        </Link>
      </div>

      {children}
    </section>
  );
}

function ListSkeleton({ rows = 3 }) {
  return (
    <div className="space-y-4 px-5 pb-6 sm:px-6">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex items-center gap-4">
          <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-slate-100" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
            <div className="h-3 w-1/3 animate-pulse rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

function AdminDashboard() {
  const { data: productsData, isLoading: productsLoading } = useQuery({
  queryKey: ["admin-products"],
  queryFn: async () => {
    const response = await api.get("/products", {
      params: {
        page: 1,
        limit: 100,
      },
    });
    return response.data;
  },
});

  const { data: categoriesData, isLoading: categoriesLoading } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const response = await api.get("/categories");
      return response.data;
    },
  });

  const {
    data: ordersData,
    isLoading: ordersLoading,
    isError: ordersError,
  } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const response = await api.get("/orders");
      return response.data;
    },
  });

  const {
    data: usersData,
    isLoading: usersLoading,
    isError: usersError,
  } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const response = await api.get("/users");
      return response.data;
    },
  });

  const {
    data: analyticsData,
    isLoading: analyticsLoading,
    isError: analyticsError,
  } = useQuery({
    queryKey: ["admin-analytics"],
    queryFn: async () => {
      const response = await api.get("/orders/admin/analytics");
      return response.data;
    },
  });

  const analytics = analyticsData?.data;
  const products = productsData?.data?.products || [];
  const totalProducts = productsData?.data?.pagination?.totalProducts ?? products.length;
  const categories = categoriesData?.data || [];
  const totalOrders = ordersData?.data?.pagination?.totalOrders ?? 0;
  const totalUsers = usersData?.data?.totalUsers ?? 0;
  const recentOrders = ordersData?.data?.orders?.slice(0, 5) || [];
  const lowStockProducts = products.filter((product) => product.stock <= 5);

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Dashboard Overview
          </h1>

          <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
            Welcome to your ShopSphere administration panel.
          </p>
        </div>

        <p className="text-sm text-slate-500">{today}</p>
      </div>

      {/* Key figures */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
        <StatCard
          label="Total Revenue"
          icon={Wallet}
          tone="bg-emerald-50 text-emerald-600"
          loading={analyticsLoading}
          error={analyticsError}
          value={`Rs. ${(analytics?.totalRevenue ?? 0).toLocaleString()}`}
        />

        <StatCard
          label="Total Orders"
          icon={ShoppingBag}
          tone="bg-purple-50 text-purple-600"
          loading={ordersLoading}
          error={ordersError}
          value={totalOrders}
        />

        <StatCard
          label="Pending Orders"
          icon={Clock}
          tone="bg-amber-50 text-amber-600"
          loading={analyticsLoading}
          error={analyticsError}
          value={analytics?.pendingOrders ?? 0}
        />

        <StatCard
          label="Total Users"
          icon={Users}
          tone="bg-orange-50 text-orange-600"
          loading={usersLoading}
          error={usersError}
          value={totalUsers}
        />

        <StatCard
          label="Total Products"
          icon={Package}
          tone="bg-blue-50 text-blue-600"
          loading={productsLoading}
          error={false}
          value={totalProducts}
        />

        <StatCard
          label="Total Categories"
          icon={Layers}
          tone="bg-green-50 text-green-600"
          loading={categoriesLoading}
          error={false}
          value={categories.length}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3 xl:items-start">
        {/* Recent orders */}
        <div className="min-w-0 xl:col-span-2">
          <Panel
            title="Recent Orders"
            linkTo="/admin/orders"
            linkLabel="View All"
          >
            {ordersLoading ? (
              <ListSkeleton rows={5} />
            ) : ordersError ? (
              <p className="px-5 pb-8 pt-2 text-center text-red-500 sm:px-6">
                Failed to load recent orders.
              </p>
            ) : recentOrders.length === 0 ? (
              <p className="px-5 pb-8 pt-2 text-center text-slate-500 sm:px-6">
                No recent orders found.
              </p>
            ) : (
              <>
                {/* Tablet & desktop: table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs font-medium text-slate-500">
                      <tr>
                        <th className="px-6 py-3">Order ID</th>
                        <th className="px-6 py-3">Customer</th>
                        <th className="px-6 py-3">Total</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Date</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {recentOrders.map((order) => (
                        <tr
                          key={order._id}
                          className="transition hover:bg-slate-50"
                        >
                          <td className="whitespace-nowrap px-6 py-4 font-mono font-medium text-slate-900">
                            #{order._id.slice(-6)}
                          </td>

                          <td className="px-6 py-4 text-slate-700">
                            {order.user?.name || "Unknown"}
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-900">
                            Rs. {formatPrice(order.totalPrice)}
                          </td>

                          <td className="px-6 py-4">
                            <StatusBadge status={order.status} />
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                            {formatDate(order.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile: stacked rows */}
                <ul className="divide-y divide-slate-100 md:hidden">
                  {recentOrders.map((order) => (
                    <li key={order._id} className="px-5 py-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-sm font-medium text-slate-900">
                          #{order._id.slice(-6)}
                        </span>
                        <StatusBadge status={order.status} />
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-3 text-sm">
                        <span className="truncate text-slate-600">
                          {order.user?.name || "Unknown"}
                        </span>
                        <span className="shrink-0 font-semibold text-slate-900">
                          Rs. {formatPrice(order.totalPrice)}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-slate-500">
                        {formatDate(order.createdAt)}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Panel>
        </div>

        <div className="min-w-0 space-y-6">
          {/* Best-selling products */}
          <Panel
            title="Best-Selling Products"
            linkTo="/admin/products"
            linkLabel="View Products"
          >
            {analyticsLoading ? (
              <ListSkeleton rows={3} />
            ) : analyticsError ? (
              <p className="px-5 pb-8 pt-2 text-center text-red-500 sm:px-6">
                Failed to load best-selling products.
              </p>
            ) : analytics?.bestSellingProducts?.length > 0 ? (
              <ul className="space-y-4 px-5 pb-6 sm:px-6">
                {analytics.bestSellingProducts.map((product, index) => (
                  <li key={product._id} className="flex items-center gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        index === 0
                          ? "bg-amber-100 text-amber-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {index + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-medium text-slate-900">
                        {product.name}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {product.quantitySold} units sold
                      </p>
                    </div>

                    <p className="shrink-0 text-sm font-semibold text-slate-900">
                      Rs. {product.revenue.toLocaleString()}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 pb-8 pt-2 text-center text-slate-500 sm:px-6">
                No sales data available yet.
              </p>
            )}
          </Panel>

          {/* Low stock products */}
          <Panel
            title="Low Stock Products"
            linkTo="/admin/products"
            linkLabel="Manage Products"
          >
            {productsLoading ? (
              <ListSkeleton rows={3} />
            ) : lowStockProducts.length > 0 ? (
              <div className="px-5 pb-6 sm:px-6">
                <ul className="space-y-4">
                  {lowStockProducts.slice(0, 5).map((product) => (
                    <li
                      key={product._id}
                      className="flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <h3 className="truncate font-medium text-slate-900">
                          {product.name}
                        </h3>
                        <p className="text-sm text-slate-500">
                          Rs. {formatPrice(product.price)}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                          product.stock === 0
                            ? "bg-red-50 text-red-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {product.stock === 0
                          ? "Out of Stock"
                          : `${product.stock} left`}
                      </span>
                    </li>
                  ))}
                </ul>

                {lowStockProducts.length > 5 && (
                  <p className="mt-4 text-sm text-slate-500">
                    +{lowStockProducts.length - 5} more low on stock
                  </p>
                )}
              </div>
            ) : (
              <p className="px-5 pb-8 pt-2 text-center text-slate-500 sm:px-6">
                All products have sufficient stock.
              </p>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;