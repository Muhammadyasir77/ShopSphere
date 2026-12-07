import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { toast } from "sonner"
import { useNavigate } from "react-router-dom";

function Checkout() {

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [shippingAddress, setShippingAddress] = useState({
    street: "",
    city: "",
    postalCode: "",
    country: "",
  })
  const navigate = useNavigate();
  const {
    cartItems,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const orderMutation = useMutation({
    mutationFn: async (orderData) => {
      const response = await api.post("/orders", orderData);
      return response.data;
    },

    onSuccess: (data) => {
      toast.success("Your order has been placed successfully!");

      clearCart();

      queryClient.invalidateQueries({
        queryKey: ["my-orders"],
      });

      navigate("/order-confirmation", {
        state: {
          order: data.data,
        },
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to place order"
      );
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setShippingAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const shippingFee = 200;
  const finalTotal = totalPrice + shippingFee;

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    const orderData = {
      orderItems: cartItems.map((item) => ({
        product: item._id,
        quantity: item.quantity,
      })),

      shippingAddress,

      paymentMethod,
    };

    orderMutation.mutate(orderData);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        Checkout
      </h1>

      <p className="mb-8 text-gray-600">
        Complete your order details.
      </p>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

        {/* Shipping Information */}
        <div className="rounded-xl bg-white p-6 shadow-sm lg:col-span-2">

          <h2 className="mb-2 text-xl font-bold">
            Shipping Information
          </h2>

          <p className="mb-6 text-sm text-gray-500">
            Enter the address where you want your order delivered.
          </p>

          <div className="mb-6 rounded-lg bg-gray-50 p-4">
            <p className="font-semibold text-gray-800">
              {user?.name}
            </p>
            <p className="text-sm text-gray-600">
              {user?.email}
            </p>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault();
            handlePlaceOrder();
          }}
            className="mx-auto max-w-6xl px-4 py-10"
          >
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Street Address
              </label>
              <input
                type="text"
                name="street"
                value={shippingAddress.street}
                onChange={handleChange}
                required
                placeholder="House number, street name, area"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={shippingAddress.city}
                  onChange={handleChange}
                  required
                  placeholder="Enter your city"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Postal Code
                </label>
                <input
                  type="text"
                  name="postalCode"
                  value={shippingAddress.postalCode}
                  onChange={handleChange}
                  required
                  placeholder="Enter postal code"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={shippingAddress.country}
                  onChange={handleChange}
                  required
                  placeholder="Enter your country"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>
            </div>
            <div className="mt-8">
              <h2 className="mb-4 text-xl font-semibold">
                Payment Method
              </h2>

              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-300 p-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="h-4 w-4 accent-gray-900"
                />

                <div>
                  <p className="font-medium">Cash on Delivery</p>
                  <p className="text-sm text-gray-500">
                    Pay when your order arrives.
                  </p>
                </div>
              </label>
            </div>
            <button
              type="submit"
              disabled={orderMutation.isPending}
              className="mt-4 w-full rounded-lg bg-gray-900 py-3 font-semibold text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {orderMutation.isPending
                ? "Placing Order..."
                : "Place Order"}
            </button>
          </form>
        </div>
        {/* Order Summary */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-semibold">
            Order Summary
          </h2>

          {/* Products */}
          <div className="space-y-5">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-4"
              >
                <img
                  src={item.images?.[0]?.url}
                  alt={item.name}
                  className="h-16 w-16 rounded-lg object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-medium">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-medium">
                  Rs. {item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="my-5 border-t" />

          {/* Price Details */}
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span>Rs. {totalPrice}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Shipping Fee</span>
              <span>Rs. {shippingFee}</span>
            </div>

            <div className="my-3 border-t" />

            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>Rs. {finalTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
