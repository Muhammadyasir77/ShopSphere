import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext.jsx";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ShoppingCart,
  Truck,
  ShieldCheck,
  SearchX,
} from "lucide-react";

// Show "Only N left" when stock is at or below this number
const LOW_STOCK_LIMIT = 5;

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? value.toLocaleString("en-PK") : price;
}

function BackLink({ className = "" }) {
  return (
    <Link
      to="/products"
      className={`items-center gap-2 rounded-lg py-1 pr-2 text-sm font-medium text-slate-600 transition hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${className}`}
    >
      <ArrowLeft size={18} />
      Back to products
    </Link>
  );
}

function ProductDetails() {
  const [selectedImage, setSelectedImage] = useState(0);
  const { productId } = useParams();
  const { addToCart } = useCart();

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProductById(productId),
  });

  // Start from the first image whenever a different product is opened
  useEffect(() => {
    setSelectedImage(0);
  }, [productId]);

  if (isLoading) {
    return (
      <div>
        <BackLink className="mb-5 inline-flex md:hidden" />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div className="aspect-square animate-pulse rounded-2xl bg-slate-100" />
          <div className="flex flex-col gap-4">
            <BackLink className="hidden md:inline-flex" />
            <div className="h-9 w-3/4 animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
            <div className="h-8 w-40 animate-pulse rounded bg-slate-100" />
            <div className="h-24 animate-pulse rounded bg-slate-100" />
            <div className="h-14 animate-pulse rounded-xl bg-slate-100" />
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div>
        <BackLink className="mb-6 inline-flex" />
        <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-12 text-center">
          <p className="font-medium text-red-700">
            We couldn't load this product.
          </p>
          <p className="mt-1 text-sm text-red-600">Error: {error.message}</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const product = data?.data;

  if (!product) {
    return (
      <div>
        <BackLink className="mb-6 inline-flex" />
        <div className="rounded-2xl bg-slate-50 px-6 py-16 text-center">
          <SearchX
            size={44}
            strokeWidth={1.25}
            className="mx-auto text-slate-300"
          />
          <p className="mt-4 text-lg font-semibold text-slate-800">
            Product not found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            It may have been removed, or the link is incorrect.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  const inStock = product.stock > 0;
  const lowStock = inStock && product.stock <= LOW_STOCK_LIMIT;
  const categoryName = product.category?.name || "Uncategorized";
  const categoryId = product.category?._id;

  const stockLabel = !inStock
    ? "Out of stock"
    : lowStock
    ? `Only ${product.stock} left`
    : "In stock";

  const stockStyle = !inStock
    ? "bg-red-50 text-red-700"
    : lowStock
    ? "bg-amber-50 text-amber-700"
    : "bg-green-50 text-green-700";

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Product added to cart!");
  };

  return (
    <div>
      {/* Mobile: back link above the gallery */}
      <BackLink className="mb-5 inline-flex md:hidden" />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
        {/* Gallery */}
        <div className="min-w-0 md:sticky md:top-24 md:self-start">
          {/* Main image */}
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-gray-50 p-6 ring-1 ring-slate-100 sm:p-10">
            <img
              src={product.images?.[selectedImage]?.url || "/placeholder.png"}
              alt={product.name}
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </div>

          {/* Thumbnails */}
          {product.images?.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {product.images.map((image, index) => (
                <button
                  type="button"
                  key={image.publicId || index}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-gray-50 p-1.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:h-20 sm:w-20 ${
                    selectedImage === index
                      ? "border-blue-600"
                      : "border-slate-200 hover:border-slate-400"
                  }`}
                >
                  <img
                    src={image.url}
                    alt=""
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="min-w-0">
          {/* Tablet/desktop: back link at the top of the text column */}
          <BackLink className="mb-5 hidden md:inline-flex" />

          {categoryId ? (
            <Link
              to={`/products?category=${categoryId}`}
              className="mt-2 mb-1.5 block text-sm font-medium text-blue-600 transition hover:text-blue-800"
            >
              {categoryName}
            </Link>
          ) : (
            <p className="mt-2 text-sm font-medium text-slate-500">
              {categoryName}
            </p>
          )}
          <h1 className="wrap-break-word text-xl font-bold tracking-tight text-slate-950 sm:text-2xl lg:text-3xl">
            {product.name}
          </h1>

          

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-2xl font-bold text-slate-950">
              Rs. {formatPrice(product.price)}
            </p>

            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${stockStyle}`}
            >
              {stockLabel}
            </span>
          </div>

          {product.description && (
            <div className="mt-6">
              <h2 className="font-semibold text-slate-900">Description</h2>
              <p className="mt-2 whitespace-pre-line leading-7 text-slate-600">
                {product.description}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none sm:w-auto sm:min-w-64"
          >
            <ShoppingCart size={20} />
            {inStock ? "Add to Cart" : "Out of Stock"}
          </button>

          {/* Reassurance */}
          <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl bg-slate-50 p-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Truck size={20} className="mt-0.5 shrink-0 text-slate-700" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Easy ordering
                </p>
                <p className="text-xs text-slate-500">Simple checkout process</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck
                size={20}
                className="mt-0.5 shrink-0 text-slate-700"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Secure shopping
                </p>
                <p className="text-xs text-slate-500">Shop with confidence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;