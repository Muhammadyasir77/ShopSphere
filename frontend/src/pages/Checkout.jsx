import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Loader2,
  ShieldCheck,
  ShoppingCart,
  User,
} from "lucide-react";

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? value.toLocaleString("en-PK") : price;
}

// 16px text on inputs also stops iPhones from zooming in when a field is focused
const inputClass =
  "h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

const cardClass =
  "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6";

function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [shippingAddress, setShippingAddress] = useState({
    street: "",
    city: "",
    postalCode: "",
    country: "",
  });
  const navigate = useNavigate();
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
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
      toast.error(error.response?.data?.message || "Failed to place order");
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
  };

  if (cartItems.length === 0) {
    return (
      <div className="rounded-3xl bg-slate-50 px-6 py-16 text-center sm:py-24">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
          <ShoppingCart size={34} strokeWidth={1.5} />
        </div>

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Your cart is empty
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-slate-500">
          Add some products before checking out.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Browse products
          <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Checkout
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Complete your order details.
          </p>
        </div>

        <Link
          to="/cart"
          className="inline-flex items-center gap-2 rounded-lg py-1 text-sm font-medium text-slate-600 transition hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <ArrowLeft size={18} />
          Back to cart
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">
        {/* Details form */}
        <form
          id="checkout-form"
          onSubmit={(e) => {
            e.preventDefault();
            handlePlaceOrder();
          }}
          className="min-w-0 space-y-6 lg:col-span-2"
        >
          {/* Account */}
          <div className={cardClass}>
            <h2 className="text-lg font-semibold text-slate-950">
              Account
            </h2>

            <div className="mt-4 flex items-center gap-4 rounded-xl bg-slate-50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 ring-1 ring-slate-200">
                <User size={20} />
              </div>
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-900">
                  {user?.name}
                </p>
                <p className="truncate text-sm text-slate-500">
                  {user?.email}
                </p>
              </div>
            </div>
          </div>

          {/* Shipping */}
          <div className={cardClass}>
            <h2 className="text-lg font-semibold text-slate-950">
              Shipping information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter the address where you want your order delivered.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="street" className={labelClass}>
                  Street address
                </label>
                <input
                  id="street"
                  type="text"
                  name="street"
                  value={shippingAddress.street}
                  onChange={handleChange}
                  required
                  autoComplete="street-address"
                  placeholder="House number, street name, area"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="city" className={labelClass}>
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  name="city"
                  value={shippingAddress.city}
                  onChange={handleChange}
                  required
                  autoComplete="address-level2"
                  placeholder="Enter your city"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="postalCode" className={labelClass}>
                  Postal code
                </label>
                <input
                  id="postalCode"
                  type="text"
                  name="postalCode"
                  value={shippingAddress.postalCode}
                  onChange={handleChange}
                  required
                  autoComplete="postal-code"
                  placeholder="Enter postal code"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="country" className={labelClass}>
                  Country
                </label>
                <input
                  id="country"
                  type="text"
                  name="country"
                  value={shippingAddress.country}
                  onChange={handleChange}
                  required
                  autoComplete="country-name"
                  placeholder="Enter your country"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className={cardClass}>
            <h2 className="text-lg font-semibold text-slate-950">
              Payment method
            </h2>

            <label
              className={`mt-4 flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition focus-within:ring-2 focus-within:ring-blue-600 focus-within:ring-offset-2 ${
                paymentMethod === "COD"
                  ? "border-blue-600 bg-blue-50"
                  : "border-slate-300 hover:border-slate-400"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="h-4 w-4 shrink-0 accent-blue-600"
              />

              <Banknote size={22} className="shrink-0 text-slate-600" />

              <div>
                <p className="font-medium text-slate-900">Cash on Delivery</p>
                <p className="text-sm text-slate-500">
                  Pay when your order arrives.
                </p>
              </div>
            </label>
          </div>
        </form>

        {/* Order summary */}
        <div className={`${cardClass} lg:sticky lg:top-24`}>
          <h2 className="text-lg font-semibold text-slate-950">
            Order summary
          </h2>

          {/* Products */}
          <ul className="mt-5 max-h-80 space-y-4 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <li key={item._id} className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-50 p-1.5">
                  <img
                    src={item.images?.[0]?.url || "/placeholder.png"}
                    alt={item.name}
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-medium text-slate-900">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="shrink-0 text-sm font-semibold text-slate-900">
                  Rs. {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          {/* Price details */}
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Total items</dt>
              <dd className="font-medium text-slate-900">{totalItems}</dd>
            </div>

            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Subtotal</dt>
              <dd className="font-medium text-slate-900">
                Rs. {formatPrice(totalPrice)}
              </dd>
            </div>

            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Shipping fee</dt>
              <dd className="font-medium text-slate-900">
                Rs. {formatPrice(shippingFee)}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-4">
            <span className="font-semibold text-slate-900">Total</span>
            <span className="text-xl font-bold text-slate-950">
              Rs. {formatPrice(finalTotal)}
            </span>
          </div>

          {/* Submits the form on the left */}
          <button
            type="submit"
            form="checkout-form"
            disabled={orderMutation.isPending}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {orderMutation.isPending ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Placing Order...
              </>
            ) : (
              "Place Order"
            )}
          </button>

          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={15} />
            Secure shopping
          </p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;