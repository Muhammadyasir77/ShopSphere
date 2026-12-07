
import { Link, useLocation } from "react-router-dom";

function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="mb-4 text-2xl font-bold">
          No Order Information Found
        </h1>

        <Link
          to="/products"
          className="text-blue-600 hover:underline"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="rounded-xl bg-white p-8 text-center shadow-sm">

        <div className="mb-5 text-5xl text-green-600">
          ✓
        </div>

        <h1 className="mb-3 text-3xl font-bold text-gray-800">
          Order Placed Successfully!
        </h1>

        <p className="mb-8 text-gray-600">
          Thank you for your purchase. Your order has been received.
        </p>

        <div className="space-y-4 rounded-lg bg-gray-50 p-6 text-left">

          <div className="flex justify-between gap-4">
            <span className="text-gray-600">Order ID</span>
            <span className="break-all font-medium">
              {order._id}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Status</span>
            <span className="font-medium capitalize">
              {order.status}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Payment</span>
            <span className="font-medium">
              {order.paymentMethod}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Total</span>
            <span className="font-bold">
              Rs. {order.totalPrice}
            </span>
          </div>

          <div className="border-t pt-4">
            <h2 className="mb-4 font-semibold">
              Ordered Products
            </h2>

            <div className="space-y-4">
              {order.orderItems?.map((item) => (
                <div
                  key={item._id || item.product}
                  className="flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold">
                    Rs. {item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-4">
            <h2 className="mb-2 font-semibold">
              Shipping Address
            </h2>

            <p className="text-sm text-gray-600">
              {order.shippingAddress.street},{" "}
              {order.shippingAddress.city},{" "}
              {order.shippingAddress.postalCode},{" "}
              {order.shippingAddress.country}
            </p>
          </div>

        </div>

        <Link
          to="/products"
          className="mt-8 inline-block rounded-lg bg-gray-900 px-8 py-3 font-semibold text-white hover:bg-gray-700"
        >
          Continue Shopping
        </Link>

      </div>
    </div>
  );
}

export default OrderConfirmation;
