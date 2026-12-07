import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import api from "../services/api";
import { Link } from "react-router-dom";

function MyOrders() {

    const {
        data,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["my-orders"],
        queryFn: async () => {
            const response = await api.get("/orders/my-orders");
            return response.data;
        },
    });
    const queryClient = useQueryClient();

    const cancelMutation = useMutation({
        mutationFn: async (orderId) => {
            const response = await api.patch(
                `/orders/${orderId}/cancel`
            );

            return response.data;
        },

        onSuccess: () => {
            toast.success("Order cancelled successfully!");

            queryClient.invalidateQueries({
                queryKey: ["my-orders"],
            });
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Failed to cancel order"
            );
        },
    });

    const orders = data?.data?.orders || [];

    return (
        <div>
            <h1 className="mb-8 text-3xl font-bold">
                My Orders
            </h1>

            {isLoading ? (
                <p className="text-gray-500">Loading your orders...</p>
            ) : isError ? (
                <p className="text-red-500">
                    {error.response?.data?.message || "Failed to load orders"}
                </p>
            ) : orders.length === 0 ? (
                <div className="py-16 text-center">
                    <h2 className="text-xl font-semibold">
                        You haven't placed any orders yet.
                    </h2>

                    <Link
                        to="/products"
                        className="mt-5 inline-block rounded-lg bg-gray-900 px-6 py-3 text-white"
                    >
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="space-y-5">
                    {orders.map((order) => (
                        <div
                            key={order._id}
                            className="rounded-xl border p-5"
                        >
                            <div className="flex flex-col justify-between gap-3 sm:flex-row">
                                <div>
                                    <p className="font-semibold">
                                        Order #{order._id}
                                    </p>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </p>
                                </div>

                                <span className="h-fit rounded-full bg-blue-100 px-3 py-1 text-sm font-medium capitalize text-blue-700">
                                    {order.status}
                                </span>
                            </div>

                            <div className="mt-4 flex flex-col justify-between gap-4 border-t pt-4 sm:flex-row sm:items-center">
                                <div>
                                    <p className="font-medium">
                                        {order.orderItems.length} product(s)
                                    </p>

                                    <p className="mt-1 font-bold">
                                        Rs. {order.totalPrice}
                                    </p>
                                </div>

                                {order.status === "pending" && (
                                    <button
                                        onClick={() => {
                                            const confirmed = window.confirm(
                                                "Are you sure you want to cancel this order?"
                                            );

                                            if (confirmed) {
                                                cancelMutation.mutate(order._id);
                                            }
                                        }}
                                        disabled={cancelMutation.isPending}
                                        className="rounded-lg border border-red-500 px-5 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        Cancel Order
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyOrders;