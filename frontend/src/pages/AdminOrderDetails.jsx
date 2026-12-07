
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { toast } from "sonner";


function AdminOrderDetails() {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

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
  })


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
  })

  // Supports either a nested order object or a direct order response.
  const order = data?.data?.order || data?.data;

  if (isLoading) {
    return <p className="text-gray-600">Loading order details...</p>;
  }

  if (isError) {
    console.log("Order Details Error:", error);
    console.log("Server Response:", error.response?.data);

    return (
      <div className="rounded-lg bg-red-100 p-5 text-red-700">
        <h2 className="font-bold">Failed to load order details</h2>

        <p className="mt-2">
          Message: {error.response?.data?.message || error.message}
        </p>

        <p className="mt-2">
          Status Code: {error.response?.status || "No response"}
        </p>
      </div>
    );
  }

  if (!order) {
    return <p className="text-gray-600">Order not found.</p>;
  }

  const totalAmount = order.orderItems?.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  ) || 0;

  const shippingFee = order.shippingFee || 0;
  const finalTotal = order.totalPrice;

  return (
    <div>
      <button
        onClick={() => navigate("/admin/orders")}
        className="mb-6 rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300"
      >
        Back to Orders
      </button>

      <h1 className="text-3xl font-bold text-gray-800">
        Order Details
      </h1>

      <p className="mt-2 text-gray-500">
        Order ID: #{order._id}
      </p>

      {/* Customer Information */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">
          Customer Information
        </h2>

        <p>
          <strong>Name:</strong>{" "}
          {order.user?.name || "Not available"}
        </p>

        <p className="mt-2">
          <strong>Email:</strong>{" "}
          {order.user?.email || "Not available"}
        </p>
      </div>

      {/* Order Status Management */}
      <div className="mt-6 rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">
          Order Status Management
        </h2>

        <p className="mb-4 text-gray-600">
          Current Status:{" "}
          <span className="font-semibold capitalize">
            {order.status}
          </span>
        </p>

        <div className="flex flex-wrap gap-3">
          {order.status === "pending" && (
            <>
              <button
                onClick={() => statusMutation.mutate("processing")}
                disabled={statusMutation.isPending}
                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                Move to Processing
              </button>

              <button
                onClick={() => statusMutation.mutate("cancelled")}
                disabled={statusMutation.isPending}
                className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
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
                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                Mark as Shipped
              </button>

              <button
                onClick={() => statusMutation.mutate("cancelled")}
                disabled={statusMutation.isPending}
                className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
              >
                Cancel Order
              </button>
            </>
          )}

          {order.status === "shipped" && (
            <button
              onClick={() => statusMutation.mutate("delivered")}
              disabled={statusMutation.isPending}
              className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50"
            >
              Mark as Delivered
            </button>
          )}

          {(order.status === "delivered" ||
            order.status === "cancelled") && (
              <p className="text-gray-500">
                This order has reached its final status.
              </p>
            )}
        </div>

        {statusMutation.isPending && (
          <p className="mt-3 text-sm text-gray-500">
            Updating order status...
          </p>
        )}
      </div>


      {/* Shipping Address */}
      <div className="mt-6 rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">
          Shipping Address
        </h2>

        <p>{order.shippingAddress?.street}</p>
        <p>{order.shippingAddress?.city}</p>
        <p>{order.shippingAddress?.postalCode}</p>
        <p>{order.shippingAddress?.country}</p>
      </div>

      {/* Ordered Products */}
      <div className="mt-6 rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">
          Ordered Products
        </h2>

        <div className="space-y-4">
          {order.orderItems?.map((item, index) => (
            <div
              key={item.product || index}
              className="flex items-center justify-between border-b pb-4"
            >
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-500">
                  Rs. {item.price} × {item.quantity}
                </p>
              </div>

              <p className="font-semibold">
                Rs. {(item.price * item.quantity).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-gray-50 p-5">
          <h3 className="mb-4 text-lg font-bold text-gray-800">
            Order Summary
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Items Subtotal</span>
              <span>Rs. {totalAmount}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Shipping Fee</span>
              <span>Rs. {shippingFee}</span>
            </div>

            <div className="flex justify-between border-t pt-3 text-lg font-bold">
              <span>Final Total</span>
              <span className="text-blue-600">
                Rs. {finalTotal}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminOrderDetails;
