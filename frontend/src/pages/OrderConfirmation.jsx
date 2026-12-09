import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Banknote, CheckCircle2, SearchX } from "lucide-react";

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? value.toLocaleString("en-PK") : price;
}

const cardClass = "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6";

const STATUS_STYLES = {
  pending: "bg-amber-50 text-amber-700",
  processing: "bg-blue-50 text-blue-700",
  shipped: "bg-blue-50 text-blue-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700",
};

function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl bg-slate-50 px-6 py-16 text-center sm:py-24">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
          <SearchX size={34} strokeWidth={1.5} />
        </div>

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          No order information found
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-slate-500">
          Place an order and its confirmation will show up here.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Continue Shopping
          <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  const isCOD = order.paymentMethod === "COD";
  const paymentLabel = isCOD ? "Cash on Delivery" : order.paymentMethod;
  const statusStyle =
    STATUS_STYLES[String(order.status).toLowerCase()] ||
    "bg-slate-100 text-slate-700";
  const address = order.shippingAddress;

  return (
    <div className="mx-auto max-w-3xl">
      {/* Success header */}
      <div className="text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle2 size={44} strokeWidth={1.75} />
        </div>

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Order placed successfully!
        </h1>

        <p className="mx-auto mt-3 max-w-md text-slate-600">
          Thank you for your purchase. Your order has been received.
        </p>
      </div>

      <div className="mt-10 space-y-6">
        {/* Cash on delivery reminder */}
        {isCOD && (
          <div className="flex items-start gap-3 rounded-2xl bg-blue-50 p-4 text-sm text-blue-900 sm:items-center sm:p-5">
            <Banknote size={22} className="mt-0.5 shrink-0 sm:mt-0" />
            <p>
              Please keep{" "}
              <span className="font-semibold">
                Rs. {formatPrice(order.totalPrice)}
              </span>{" "}
              ready. You'll pay when your order arrives.
            </p>
          </div>
        )}

        {/* Order details */}
        <div className={cardClass}>
          <h2 className="text-lg font-semibold text-slate-950">
            Order details
          </h2>

          <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-sm text-slate-500">Order ID</dt>
              <dd className="mt-1 break-all font-mono text-sm font-medium text-slate-900">
                {order._id}
              </dd>
            </div>

            <div>
              <dt className="text-sm text-slate-500">Status</dt>
              <dd className="mt-1">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle}`}
                >
                  {order.status}
                </span>
              </dd>
            </div>

            <div>
              <dt className="text-sm text-slate-500">Payment</dt>
              <dd className="mt-1 font-medium text-slate-900">
                {paymentLabel}
              </dd>
            </div>
          </dl>
        </div>

        {/* Ordered products */}
        <div className={cardClass}>
          <h2 className="text-lg font-semibold text-slate-950">
            Ordered products
          </h2>

          <ul className="mt-5 space-y-4">
            {order.orderItems?.map((item) => (
              <li
                key={item._id || item.product}
                className="flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="break-words font-medium text-slate-900">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Qty: {item.quantity} · Rs. {formatPrice(item.price)} each
                  </p>
                </div>

                <p className="shrink-0 font-semibold text-slate-900">
                  Rs. {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-4">
            <span className="font-semibold text-slate-900">Total</span>
            <span className="text-xl font-bold text-slate-950">
              Rs. {formatPrice(order.totalPrice)}
            </span>
          </div>
        </div>

        {/* Shipping address */}
        <div className={cardClass}>
          <h2 className="text-lg font-semibold text-slate-950">
            Shipping address
          </h2>

          <address className="mt-4 break-words not-italic leading-7 text-slate-600">
            {address?.street}
            <br />
            {address?.city}, {address?.postalCode}
            <br />
            {address?.country}
          </address>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/products"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto"
        >
          Continue Shopping
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}

export default OrderConfirmation;