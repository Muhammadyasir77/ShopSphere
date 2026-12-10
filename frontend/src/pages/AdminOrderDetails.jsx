
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { toast } from "sonner";
import {
  ArrowLeft,
  UserRound,
  MapPin,
  Package,
  Truck,
  CreditCard,
  ShoppingBag,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";

function AdminOrderDetails() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["admin-order", orderId],
    queryFn: async () => {
      const response = await api.get(`/orders/admin/${orderId}`);
      return response.data;
    },
  });

  const statusMutation = useMutation({
    mutationFn: async (status) => {
      const response = await api.patch(
        `/orders/${orderId}/status`,
        { status }
      );

      return response.data;
    },

    onSuccess: () => {
      toast.success("Order status updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["admin-order", orderId],
      });

      queryClient.invalidateQueries({
        queryKey: ["admin-orders"],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to update order status"
      );
    },
  });

  const order = data?.data?.order || data?.data;

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <p className="text-sm font-medium text-gray-500">
          Loading order details...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
        <h2 className="font-semibold">
          Failed to load order details
        </h2>

        <p className="mt-2 text-sm">
          {error.response?.data?.message || error.message}
        </p>

        <p className="mt-1 text-xs text-red-500">
          Status Code: {error.response?.status || "No response"}
        </p>

        <button
          onClick={() => navigate("/admin/orders")}
          className="mt-4 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium transition hover:bg-red-100"
        >
          Back to Orders
        </button>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <Package size={32} className="mx-auto text-gray-300" />
        <p className="mt-3 font-semibold text-gray-800">
          Order not found
        </p>
        <button
          onClick={() => navigate("/admin/orders")}
          className="mt-4 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Back to Orders
        </button>
      </div>
    );
  }

  const totalAmount =
    order.orderItems?.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    ) || 0;

  const shippingFee = order.shippingFee || 0;
  const finalTotal = order.totalPrice;

  const getStatusStyle = (status) => {
    const styles = {
      pending: "bg-yellow-50 text-yellow-700 ring-yellow-200",
      processing: "bg-blue-50 text-blue-700 ring-blue-200",
      shipped: "bg-purple-50 text-purple-700 ring-purple-200",
      delivered: "bg-green-50 text-green-700 ring-green-200",
      cancelled: "bg-red-50 text-red-700 ring-red-200",
    };

    return styles[status] || "bg-gray-50 text-gray-700 ring-gray-200";
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <button
          onClick={() => navigate("/admin/orders")}
          className="mb-5 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
        >
          <ArrowLeft size={16} />
          Back to Orders
        </button>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Order Details
            </h1>

            <p className="mt-2 break-all text-sm text-gray-500">
              Order ID: #{order._id}
            </p>
          </div>

          <span
            className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold capitalize ring-1 ring-inset ${getStatusStyle(
              order.status
            )}`}
          >
            <span className="h-2 w-2 rounded-full bg-current" />
            {order.status}
          </span>
        </div>
      </div>

      {/* Order Status Management */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Truck size={21} />
          </div>

          <div>
            <h2 className="font-semibold text-gray-900">
              Order Status Management
            </h2>
            <p className="text-sm text-gray-500">
              Update the current order status.
            </p>
          </div>
        </div>

        <div className="mt-5 border-t border-gray-100 pt-5">
          <p className="mb-4 text-sm text-gray-600">
            Current Status:{" "}
            <span className="font-semibold capitalize text-gray-900">
              {order.status}
            </span>
          </p>

          <div className="flex flex-wrap gap-3">
            {order.status === "pending" && (
              <>
                <button
                  onClick={() => statusMutation.mutate("processing")}
                  disabled={statusMutation.isPending}
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Move to Processing
                </button>

                <button
                  onClick={() => statusMutation.mutate("cancelled")}
                  disabled={statusMutation.isPending}
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Cancel Order
                </button>
              </>
            )}

            {order.status === "processing" && (
              <>
                <button
                  onClick={() => statusMutation.mutate("shipped")}
                  disabled={statusMutation.isPending}
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Mark as Shipped
                </button>

                <button
                  onClick={() => statusMutation.mutate("cancelled")}
                  disabled={statusMutation.isPending}
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Cancel Order
                </button>
              </>
            )}

            {order.status === "shipped" && (
              <button
                onClick={() => statusMutation.mutate("delivered")}
                disabled={statusMutation.isPending}
                className="rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Mark as Delivered
              </button>
            )}

            {(order.status === "delivered" ||
              order.status === "cancelled") && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle2 size={18} />
                  This order has reached its final status.
                </div>
              )}
          </div>

          {statusMutation.isPending && (
            <p className="mt-3 text-sm font-medium text-blue-600">
              Updating order status...
            </p>
          )}
        </div>
      </div>

      {/* Customer and Shipping Information */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* Customer Information */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <UserRound size={21} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Customer Information
              </h2>
              <p className="text-sm text-gray-500">
                Customer account details
              </p>
            </div>
          </div>

          <div className="space-y-4 border-t border-gray-100 pt-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                Full Name
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {order.user?.name || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                Email Address
              </p>
              <p className="mt-1 break-all text-sm font-medium text-gray-800">
                {order.user?.email || "Not available"}
              </p>
            </div>
          </div>
        </div>

        {/* Shipping Address */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <MapPin size={21} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Shipping Address
              </h2>
              <p className="text-sm text-gray-500">
                Order delivery information
              </p>
            </div>
          </div>

          <div className="space-y-2 border-t border-gray-100 pt-5 text-sm text-gray-700">
            <p>{order.shippingAddress?.street || "Not available"}</p>
            <p>{order.shippingAddress?.city}</p>
            <p>{order.shippingAddress?.postalCode}</p>
            <p>{order.shippingAddress?.country}</p>
          </div>
        </div>
      </div>

      {/* Ordered Products */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-5 sm:px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Package size={21} />
          </div>

          <div>
            <h2 className="font-semibold text-gray-900">
              Ordered Products
            </h2>
            <p className="text-sm text-gray-500">
              {order.orderItems?.length || 0} products in this order
            </p>
          </div>
        </div>

        <div className="divide-y divide-gray-100 px-5 sm:px-6">
          {order.orderItems?.map((item, index) => (
            <div
              key={item.product || index}
              className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="wrap-break-word text-sm font-semibold text-gray-900">
                  {item.name}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Rs. {item.price?.toLocaleString()} × {item.quantity}
                </p>
              </div>

              <p className="whitespace-nowrap text-sm font-semibold text-gray-900">
                Rs. {(item.price * item.quantity).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="border-t border-gray-200 bg-gray-50 p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <CreditCard size={19} className="text-gray-500" />
            <h3 className="font-semibold text-gray-900">
              Order Summary
            </h3>
          </div>

          <div className="ml-auto max-w-md space-y-3">
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-gray-500">Items Subtotal</span>
              <span className="font-medium text-gray-800">
                Rs. {totalAmount.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between gap-4 text-sm">
              <span className="text-gray-500">Shipping Fee</span>
              <span className="font-medium text-gray-800">
                Rs. {shippingFee.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between gap-4 border-t border-gray-200 pt-4">
              <span className="font-semibold text-gray-900">
                Final Total
              </span>
              <span className="text-lg font-bold text-blue-600">
                Rs. {finalTotal?.toLocaleString() ?? 0}
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default AdminOrderDetails;
