import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingCart,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useCart } from "../context/CartContext";

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? value.toLocaleString("en-PK") : price;
}

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  const shippingFee = 200;
  const finalTotal = totalPrice + shippingFee;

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
          Add some products to get started.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Continue shopping
          <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Shopping cart
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center gap-2 rounded-lg py-1 text-sm font-medium text-slate-600 transition hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          Continue shopping
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">
        {/* Cart items */}
        <div className="min-w-0 space-y-4 lg:col-span-2">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4"
            >
              <Link
                to={`/products/${item._id}`}
                className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50 p-2 sm:h-28 sm:w-28"
              >
                <img
                  src={item.images?.[0]?.url || "/placeholder.png"}
                  alt={item.name}
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                {/* Name, unit price, remove */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      to={`/products/${item._id}`}
                      className="line-clamp-2 font-medium leading-snug text-slate-900 transition hover:text-blue-600"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm text-slate-500">
                      Rs. {formatPrice(item.price)} each
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item._id)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg p-2 text-sm font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 sm:px-3"
                  >
                    <Trash2 size={17} />
                    <span className="hidden sm:inline">Remove</span>
                  </button>
                </div>

                {/* Quantity + line total */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center rounded-xl border border-slate-300 bg-white">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item._id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                        className="flex h-7 w-7 sm:h-10 sm:w-10 items-center justify-center rounded-l-xl text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                      >
                        <Minus size={16} />
                      </button>

                      <span
                        aria-live="polite"
                        className="w-7 sm:w-10 text-center text-sm font-semibold tabular-nums text-slate-900"
                      >
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item._id, item.quantity + 1)
                        }
                        disabled={item.quantity >= item.stock}
                        aria-label="Increase quantity"
                        className="flex h-7 w-7 sm:h-10 sm:w-10 items-center justify-center rounded-r-xl text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {item.quantity >= item.stock && (
                      <p className="mt-1.5 text-xs text-amber-700">
                        Maximum available quantity
                      </p>
                    )}
                  </div>

                  <p className="text-sm sm:text-lg font-bold text-slate-950">
                    Rs. {formatPrice(Number(item.price) * item.quantity)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:sticky lg:top-24">
          <h2 className="text-xl font-bold text-slate-950">Order summary</h2>

          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">
                Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
              </dt>
              <dd className="font-semibold text-slate-900">
                Rs. {formatPrice(totalPrice)}
              </dd>
            </div>

            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Shipping</dt>
              <dd className="font-semibold text-slate-900">
                Rs. {formatPrice(shippingFee)}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-4">
            <span className="font-semibold text-slate-900">Total</span>
            <span className="text-xl font-bold text-slate-950">
              Rs. {formatPrice(finalTotal)}
            </span>
          </div>

          <Link
            to="/checkout"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Proceed to checkout
            <ArrowRight size={18} />
          </Link>

          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={15} />
            Secure shopping
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cart;