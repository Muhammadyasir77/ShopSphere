import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice,
  } = useCart()

  const shippingFee = 200;
  const finalTotal = totalPrice + shippingFee;

  if (cartItems.length === 0) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold">
          Your Cart is Empty
        </h1>

        <p className="mt-3 text-gray-500">
          Add some products to get started.
        </p>

        <Link
          to="/products"
          className="mt-6 inline-block rounded-lg bg-gray-900 px-6 py-3 text-white"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

        {/* Cart Items */}
        <div className="space-y-5 lg:col-span-2">

          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center"
            >
              <img
                src={item.images?.[0]?.url || "/placeholder.png"}
                alt={item.name}
                className="h-28 w-28 rounded-lg bg-gray-100 object-cover"
              />

              <div className="flex-1">
                <h2 className="text-lg font-semibold">
                  {item.name}
                </h2>

                <p className="mt-2 font-bold">
                  Rs. {item.price}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Quantity: {item.quantity}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={() =>
                  updateQuantity(item._id, item.quantity - 1)
                }
                  disabled={item.quantity <= 1}
                  className="rounded border px-3 py-1 disabled:opacity-40"
                >
                  -
                </button>

                <span className="font-semibold">
                  {item.quantity}
                </span>

                <button onClick={() =>
                  updateQuantity(item._id, item.quantity + 1)
                }
                  disabled={item.quantity >= item.stock}
                  className="rounded border px-3 py-1 disabled:opacity-40"
                >
                  +
                </button>
              </div>

              <button onClick={() => removeFromCart(item._id)}
                className="text-sm font-medium text-red-500 hover:text-red-700"
              >
                Remove
              </button>

            </div>
          ))}

        </div>

        <div className="h-fit rounded-xl border p-6">
          <h2 className="text-xl font-bold">
            Order Summary
          </h2>

          <div className="mt-5 flex justify-between">
            <span className="text-gray-500">
              Subtotal
            </span>

            <span className="font-semibold">
              Rs. {totalPrice}
            </span>
          </div>

          <div className="mt-4 flex justify-between">
            <span className="text-gray-500">Shipping</span>
            <span className="font-semibold">Rs. {shippingFee}</span>
          </div>

          <div className="my-5 border-t" />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>Rs. {finalTotal}</span>
          </div>

          <Link to="/checkout"
            className="mt-6 block w-full rounded-lg bg-gray-900 py-3 text-center font-semibold text-white transition hover:bg-gray-700"
          >
            Proceed to Checkout
          </Link>

        </div>

      </div>
    </div>
  )
}

export default Cart