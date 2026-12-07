
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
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
    return <p className="text-gray-600">Loading orders...</p>;
  }

  if (isError) {
    return (
      <p className="text-red-600">
        {error.response?.data?.message || "Failed to load orders"}
      </p>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800">
        Manage Orders
      </h1>

      <p className="mt-2 text-gray-600">
        View and manage customer orders.
      </p>

      {/* Status Filter */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <label className="mb-2 block font-medium text-gray-700">
            Filter by Status
          </label>

          <select
            value={status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 outline-none focus:border-blue-500"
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
          Total Orders: {pagination?.totalOrders ?? 0}
        </p>
      </div>

      {/* Orders Table */}
      <div className="mt-5 overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Items</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order._id} className="border-t">
                  <td className="p-4 font-medium">
                    #{order._id.slice(-6)}
                  </td>

                  <td className="p-4">
                    {order.user?.name || "Unknown"}
                  </td>

                  <td className="p-4">
                    {order.orderItems?.length || 0}
                  </td>

                  <td className="p-4">
                    Rs. {order.totalPrice?.toLocaleString() ?? 0}
                  </td>

                  <td className="p-4">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-sm capitalize text-gray-700">
                      {order.status}
                    </span>
                  </td>

                  <td className="p-4">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        navigate(`/admin/orders/${order._id}`)
                      }
                      className="rounded-lg bg-blue-100 px-3 py-2 text-blue-600 hover:bg-blue-200"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="p-8 text-center text-gray-500"
                >
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-gray-600">
          Page {pagination?.currentPage ?? 1} of{" "}
          {pagination?.totalPages ?? 1}
        </p>

        <div className="flex gap-3">
          <button
            onClick={() => setPage((prev) => prev - 1)}
            disabled={page <= 1 || isFetching}
            className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={
              page >= (pagination?.totalPages ?? 1) || isFetching
            }
            className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      {isFetching && (
        <p className="mt-3 text-sm text-gray-500">
          Updating orders...
        </p>
      )}
    </div>
  );
}

export default AdminOrders;
