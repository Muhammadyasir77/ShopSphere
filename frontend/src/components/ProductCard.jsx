import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const LOW_STOCK_LIMIT = 5;

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? value.toLocaleString("en-PK") : price;
}

function ProductCard({ product }) {
  const inStock = product.stock > 0;
  const lowStock = inStock && product.stock <= LOW_STOCK_LIMIT;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group block focus:outline-none ps-5 shadow-2xl rounded-2xl py-3"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-50 ring-1 ring-slate-100 group-focus-visible:ring-2 group-focus-visible:ring-blue-600">
        <img
          src={product.images?.[0]?.url || "/placeholder.png"}
          alt={product.name}
          className={`h-full w-full object-contain p-4 mix-blend-multiply transition duration-500 group-hover:scale-105 sm:p-6 ${
            inStock ? "" : "opacity-50"
          }`}
        />

        {!inStock && (
          <span className="absolute left-3 top-3 rounded-full bg-slate-950 px-3 py-1 text-xs font-medium text-white">
            Out of stock
          </span>
        )}

        {/* Hover action (desktop only; the whole card is tappable on touch screens) */}
        <span className="absolute inset-x-3 bottom-3 hidden translate-y-2 items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-sm font-semibold text-slate-900 opacity-0 shadow-md transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 md:flex">
          View product
          <ArrowRight size={16} />
        </span>
      </div>

      {/* Details */}
      <div className="mt-3 sm:mt-4">
        {product.category?.name && (
          <p className="truncate text-xs text-slate-500">
            {product.category.name}
          </p>
        )}

        <h2 className="mt-1 line-clamp-2 min-h-10 text-sm font-medium leading-5 text-slate-900 transition group-hover:text-blue-600 sm:text-base">
          {product.name}
        </h2>

        <p className="text-base font-bold text-slate-950 sm:text-lg">
          Rs. {formatPrice(product.price)}
        </p>

        <p
          className={`flex mt-1 items-center gap-1.5 text-xs ${
            !inStock
              ? "text-slate-500"
              : lowStock
              ? "text-amber-700"
              : "text-green-700"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              !inStock
                ? "bg-slate-400"
                : lowStock
                ? "bg-amber-500"
                : "bg-green-500"
            }`}
          />
          {!inStock
            ? "Out of stock"
            : lowStock
            ? `Only ${product.stock} left`
            : "In stock"}
        </p>
      </div>
    </Link>
  );
}

export default ProductCard;