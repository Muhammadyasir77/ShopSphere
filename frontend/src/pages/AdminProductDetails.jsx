import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ImageOff, Pencil } from "lucide-react";
import api from "../services/api";

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? value.toLocaleString("en-PK") : price;
}

function BackButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
    >
      <ArrowLeft size={18} />
      Back to Products
    </button>
  );
}

function AdminProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin-product", productId],
    queryFn: async () => {
      const response = await api.get(`/products/${productId}`);
      return response.data;
    },
  });

  const product = data?.data?.product || data?.data;

  const goBack = () => navigate("/admin/products");

  if (isLoading) {
    return (
      <div className="space-y-6 pb-8">
        <BackButton onClick={goBack} />

        <div className="space-y-3">
          <div className="h-8 w-72 max-w-full animate-pulse rounded-lg bg-slate-100" />
          <div className="h-4 w-48 animate-pulse rounded bg-slate-100" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="aspect-square animate-pulse rounded-2xl bg-slate-100 lg:col-span-2" />
          <div className="h-80 animate-pulse rounded-2xl bg-slate-100 lg:col-span-3" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6">
        <BackButton onClick={goBack} />

        <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-12 text-center">
          <p className="font-medium text-red-700">
            {error.response?.data?.message || "Failed to load product details"}
          </p>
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

  if (!product) {
    return (
      <div className="space-y-6">
        <BackButton onClick={goBack} />

        <div className="rounded-2xl bg-slate-50 px-6 py-16 text-center">
          <p className="text-lg font-semibold text-slate-800">
            Product not found.
          </p>
        </div>
      </div>
    );
  }

  const images = product.images || [];

  return (
    <div className="space-y-6 pb-8">
      <BackButton onClick={goBack} />

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="break-words text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            {product.name}
          </h1>

          <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
            Complete product information
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            navigate(`/admin/products/edit/${product._id || productId}`)
          }
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto"
        >
          <Pencil size={18} />
          Edit Product
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Product images */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-2">
          <h2 className="text-lg font-bold tracking-tight text-slate-950">
            Product Images
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
            {images.length > 0 ? (
              images.map((image, index) => (
                <div
                  key={image.publicId || index}
                  className={`aspect-square overflow-hidden rounded-xl bg-gray-50 p-3 ring-1 ring-slate-100 ${images.length === 1 ? "col-span-2" : ""
                    }`}
                >
                  <img
                    src={image.url}
                    alt={`${product.name} ${index + 1}`}
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
              ))
            ) : (
              <div className="col-span-2 flex flex-col items-center justify-center rounded-xl bg-slate-50 px-4 py-12 text-center">
                <ImageOff
                  size={32}
                  strokeWidth={1.5}
                  className="text-slate-300"
                />
                <p className="mt-3 text-sm text-slate-500">
                  No product images available.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Product information */}
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-3">
          <h2 className="text-lg font-bold tracking-tight text-slate-950">
            Product Information
          </h2>

          <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4">
              <dt className="text-sm text-slate-500">Price</dt>
              <dd className="mt-1 text-xl font-bold text-slate-950">
                Rs. {formatPrice(product.price)}
              </dd>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <dt className="text-sm text-slate-500">Stock</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-2">
                <span className="text-xl font-bold text-slate-950">
                  {product.stock}
                </span>

                {product.stock === 0 ? (
                  <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700">
                    Out of stock
                  </span>
                ) : product.stock <= 5 ? (
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                    Low
                  </span>
                ) : null}
              </dd>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <dt className="text-sm text-slate-500">Category</dt>
              <dd className="mt-1 break-words font-semibold text-slate-900">
                {product.category?.name || "Uncategorized"}
              </dd>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <dt className="text-sm text-slate-500">Status</dt>
              <dd className="mt-1">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${product.isActive
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                    }`}
                >
                  {product.isActive ? "Active" : "Inactive"}
                </span>
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <h3 className="font-semibold text-slate-900">Description</h3>
            <p className="mt-2 whitespace-pre-line break-words leading-7 text-slate-600">
              {product.description}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AdminProductDetails;