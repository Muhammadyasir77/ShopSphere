import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      
      <div className="h-56 bg-gray-100">
        <img
          src={product.images?.[0]?.url || "/placeholder.png"}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-4">

        <h2 className="truncate text-lg font-semibold">
          {product.name}
        </h2>

        <p className="mt-2 text-xl font-bold text-gray-900">
          Rs. {product.price}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          {product.stock > 0
            ? `${product.stock} items available`
            : "Out of Stock"}
        </p>

        <Link  to={`/products/${product._id}`}
          className="mt-4 block rounded-lg bg-gray-900 px-4 py-2 text-center text-white transition hover:bg-gray-700"
        >
          View Details
        </Link>

      </div>
      
    </div>
  );
}

export default ProductCard;