
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  SlidersHorizontal,
  Eye,
  Package,
} from "lucide-react";
import api from "../services/api";

function AdminOrders() {
  const navigate = useNavigate();

  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
  } = useQuery({
    queryKey: ["admin-orders", page, status],

    queryFn: async () => {
      const response = await api.get("/orders", {
        params: {
          page,
          limit: 10,
          ...(status && { status }),
        },
      });

      return response.data;
    },
  });

  const orders = data?.data?.orders || [];
  const pagination = data?.data?.pagination;

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    setPage(1);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <p className="text-sm font-medium text-gray-500">
          Loading orders...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
        {error.response?.data?.message || "Failed to load orders"}
      </div>
    );
  }

  const getStatusStyle = (orderStatus) => {
    const styles = {
      pending: "bg-yellow-50 text-yellow-700 ring-yellow-200",
      processing: "bg-blue-50 text-blue-700 ring-blue-200",
      shipped: "bg-purple-50 text-purple-700 ring-purple-200",
      delivered: "bg-green-50 text-green-700 ring-green-200",
      cancelled: "bg-red-50 text-red-700 ring-red-200",
    };

    return styles[orderStatus] || "bg-gray-50 text-gray-700 ring-gray-200";
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Manage Orders
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          View customer orders and track their order status.
        </p>
      </div>

      {/* Order Summary */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-gray-500">
              Total Orders
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
              {pagination?.totalOrders ?? 0}
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Orders received on ShopSphere
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Package size={24} />
          </div>
        </div>
      </div>

      {/* Status Filter */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-gray-500" />

          <h2 className="text-sm font-semibold text-gray-800">
            Filter Orders
          </h2>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-xs">
            <label
              htmlFor="order-status"
              className="mb-2 block text-xs font-medium text-gray-500"
            >
              Filter by Status
            </label>

            <select
              id="order-status"
              value={status}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            >
              <option value="">All Orders</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {orders.length}
            </span>{" "}
            orders on this page
          </p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Table Header */}
        <div className="flex flex-col gap-2 border-b border-gray-200 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              All Orders
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Review and manage customer orders.
            </p>
          </div>

          {isFetching && (
            <span className="text-xs font-medium text-blue-600">
              Updating orders...
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-225 text-left">

            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Total Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Order Date</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr
                    key={order._id}
                    className="transition hover:bg-gray-50"
                  >

                    {/* Order ID */}
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="text-sm font-semibold text-gray-900">
                        #{order._id.slice(-6)}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">


                        <span className="text-sm font-medium text-gray-800">
                          {order.user?.name || "Unknown"}
                        </span>
                      </div>
                    </td>

                    {/* Items */}
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">
                        {order.orderItems?.length || 0}{" "}
                        {(order.orderItems?.length || 0) === 1
                          ? "item"
                          : "items"}
                      </span>
                    </td>

                    {/* Total */}
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="text-sm font-semibold text-gray-900">
                        Rs. {order.totalPrice?.toLocaleString() ?? 0}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${getStatusStyle(
                          order.status
                        )}`}
                      >
                        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
                        {order.status}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>

                    {/* Action */}
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() =>
                          navigate(`/admin/orders/${order._id}`)
                        }
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-14 text-center">
                    <ShoppingCart
                      size={32}
                      className="mx-auto text-gray-300"
                    />

                    <p className="mt-3 text-sm font-semibold text-gray-700">
                      No orders found
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      There are no orders matching this status.
                    </p>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col gap-4 border-t border-gray-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">

          <p className="text-sm text-gray-500">
            Page{" "}
            <span className="font-semibold text-gray-800">
              {pagination?.currentPage ?? 1}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-800">
              {pagination?.totalPages ?? 1}
            </span>
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => setPage((prev) => prev - 1)}
              disabled={page <= 1 || isFetching}
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <button
              onClick={() => setPage((prev) => prev + 1)}
              disabled={
                page >= (pagination?.totalPages ?? 1) || isFetching
              }
              className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminOrders;
