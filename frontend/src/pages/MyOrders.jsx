import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import api from "../services/api";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2, Package } from "lucide-react";

// Products shown per order before "Show more"
const VISIBLE_ITEMS = 3;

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

function MyOrders() {
  const [expanded, setExpanded] = useState({});

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["my-orders"],
    queryFn: async () => {
      const response = await api.get("/orders/my-orders");
      return response.data;
    },
  });
  const queryClient = useQueryClient();

  const cancelMutation = useMutation({
    mutationFn: async (orderId) => {
      const response = await api.patch(`/orders/${orderId}/cancel`);

      return response.data;
    },

    onSuccess: () => {
      toast.success("Order cancelled successfully!");

      queryClient.invalidateQueries({
        queryKey: ["my-orders"],
      });
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to cancel order");
    },
  });

  const orders = data?.data?.orders || [];

  const toggleExpanded = (orderId) => {
    setExpanded((prev) => ({ ...prev, [orderId]: !prev[orderId] }));
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          My Orders
        </h1>
        {!isLoading && !isError && orders.length > 0 && (
          <p className="mt-1.5 text-sm text-slate-500">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </p>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-5">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="h-20 animate-pulse bg-slate-100" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-12 text-center">
          <p className="font-medium text-red-700">
            {error.response?.data?.message || "Failed to load orders"}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            Try again
          </button>
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-3xl bg-slate-50 px-6 py-16 text-center sm:py-24">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
            <Package size={34} strokeWidth={1.5} />
          </div>

          <h2 className="mt-6 text-xl font-semibold text-slate-900 sm:text-2xl">
            You haven't placed any orders yet.
          </h2>

          <p className="mx-auto mt-3 max-w-sm text-slate-500">
            When you place an order, you'll be able to follow it here.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Start Shopping
            <ArrowRight size={18} />
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const items = order.orderItems || [];
            const isExpanded = !!expanded[order._id];
            const visibleItems = isExpanded
              ? items
              : items.slice(0, VISIBLE_ITEMS);
            const hiddenCount = items.length - VISIBLE_ITEMS;
            const statusStyle =
              STATUS_STYLES[String(order.status).toLowerCase()] ||
              "bg-slate-100 text-slate-700";
            const paymentLabel =
              order.paymentMethod === "COD"
                ? "Cash on Delivery"
                : order.paymentMethod;
            const isCancelling =
              cancelMutation.isPending &&
              cancelMutation.variables === order._id;

            return (
              <div
                key={order._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                {/* Order header */}
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 bg-slate-50 px-5 py-4">
                  <dl className="flex min-w-0 flex-wrap gap-x-8 gap-y-3 text-sm">
                    <div>
                      <dt className="text-slate-500">Order placed</dt>
                      <dd className="mt-0.5 font-medium text-slate-900">
                        {formatDate(order.createdAt)}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-slate-500">Total</dt>
                      <dd className="mt-0.5 font-semibold text-slate-900">
                        Rs. {formatPrice(order.totalPrice)}
                      </dd>
                    </div>

                    <div className="min-w-0">
                      <dt className="text-slate-500">Order ID</dt>
                      <dd className="mt-0.5 break-all font-mono text-xs text-slate-700">
                        {order._id}
                      </dd>
                    </div>
                  </dl>

                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle}`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Products */}
                <div className="px-5 py-5">
                  <ul className="space-y-4">
                    {visibleItems.map((item, index) => (
                      <li
                        key={item._id || item.product || index}
                        className="flex items-start justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <p className="break-words font-medium text-slate-900">
                            {item.name || "Product"}
                          </p>
                          <p className="mt-0.5 text-sm text-slate-500">
                            Qty: {item.quantity} · Rs.{" "}
                            {formatPrice(item.price)} each
                          </p>
                        </div>

                        <p className="shrink-0 font-semibold text-slate-900">
                          Rs. {formatPrice(item.price * item.quantity)}
                        </p>
                      </li>
                    ))}
                  </ul>

                  {hiddenCount > 0 && (
                    <button
                      type="button"
                      onClick={() => toggleExpanded(order._id)}
                      aria-expanded={isExpanded}
                      className="mt-4 text-sm font-medium text-blue-600 transition hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {isExpanded
                        ? "Show fewer products"
                        : `Show ${hiddenCount} more ${
                            hiddenCount === 1 ? "product" : "products"
                          }`}
                    </button>
                  )}

                  {/* Meta + actions */}
                  <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1 text-sm text-slate-500">
                      <p>
                        {items.length}{" "}
                        {items.length === 1 ? "product" : "products"} ·{" "}
                        {paymentLabel}
                      </p>
                      {order.shippingAddress?.city && (
                        <p>
                          Delivering to {order.shippingAddress.city}
                          {order.shippingAddress.country
                            ? `, ${order.shippingAddress.country}`
                            : ""}
                        </p>
                      )}
                    </div>

                    {order.status === "pending" && (
                      <button
                        type="button"
                        onClick={() => {
                          const confirmed = window.confirm(
                            "Are you sure you want to cancel this order?"
                          );

                          if (confirmed) {
                            cancelMutation.mutate(order._id);
                          }
                        }}
                        disabled={cancelMutation.isPending}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-300 bg-white px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                      >
                        {isCancelling ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Cancelling...
                          </>
                        ) : (
                          "Cancel Order"
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyOrders;