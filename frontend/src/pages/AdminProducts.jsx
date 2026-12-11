import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Package,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

// 16px text on small screens also stops iPhones from zooming in when a field is focused
const fieldClass =
  "h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 sm:text-sm";

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? value.toLocaleString("en-PK") : price;
}

function StatusBadge({ active }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${active ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
        }`}
    >
      {active ? "Active" : "Inactive"}
    </span>
  );
}

function StockInfo({ stock }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="font-medium text-slate-900">{stock}</span>

      {stock === 0 ? (
        <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">
          Out of stock
        </span>
      ) : stock <= 5 ? (
        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
          Low
        </span>
      ) : null}
    </span>
  );
}

function Thumb({ product }) {
  return (
    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-gray-50 p-1">
      <img
        src={product.images?.[0]?.url || "/placeholder.png"}
        alt={product.name}
        className="h-full w-full object-contain mix-blend-multiply"
      />
    </div>
  );
}

function AdminProducts() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [sort, setSort] = useState("newest");

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["admin-products", page, sort],
    queryFn: async () => {
      const response = await api.get("/products", {
        params: {
          page,
          limit: 10,
          sort,
        },
      });

      return response.data;
    },
    placeholderData: (previousData) => previousData,
  });

  const products = data?.data?.products || [];
  const pagination = data?.data?.pagination;

  const { data: categoriesData } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const response = await api.get("/categories");
      return response.data;
    },
  });

  const categories =
    categoriesData?.data?.categories || categoriesData?.data || [];

  const deleteMutation = useMutation({
    mutationFn: async (productId) => {
      const response = await api.delete(`/products/${productId}`);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Product deleted successfully!");

      queryClient.invalidateQueries({
        queryKey: ["admin-products"],
      });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to delete product");
    },
  });

  const handleDelete = (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) return;

    deleteMutation.mutate(product._id);
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || product.category?._id === categoryFilter;

    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "in-stock" && product.stock > 0) ||
      (stockFilter === "out-of-stock" && product.stock === 0) ||
      (stockFilter === "low-stock" && product.stock > 0 && product.stock <= 5);

    return matchesSearch && matchesCategory && matchesStock;
  });

  if (isLoading) {
    return (
      <div className="space-y-6 pb-8">
        <div className="space-y-3">
          <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-100" />
          <div className="h-4 w-80 max-w-full animate-pulse rounded bg-slate-100" />
        </div>

        <div className="h-24 animate-pulse rounded-2xl bg-slate-100" />

        <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex items-center gap-4 p-5">
              <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-slate-100" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-1/4 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-12 text-center">
        <p className="font-medium text-red-700">
          {error.response?.data?.message || "Failed to load products"}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
        >
          Try again
        </button>
      </div>
    );
  }

  const renderActions = (product, labeled = false) => {
    const base =
      "inline-flex items-center justify-center gap-1.5 rounded-lg border bg-white text-sm font-medium transition focus:outline-none focus-visible:ring-2";
    const size = labeled ? "flex-1 px-3 py-2" : "h-9 w-9";

    return (
      <div className={`flex gap-2 ${labeled ? "" : "justify-end"}`}>
        <button
          type="button"
          onClick={() => navigate(`/admin/products/${product._id}`)}
          aria-label={`View ${product.name}`}
          title="View"
          className={`${base} ${size} border-slate-300 text-slate-700 hover:bg-slate-50 focus-visible:ring-blue-600`}
        >
          <Eye size={16} />
          {labeled && "View"}
        </button>

        <button
          type="button"
          onClick={() => navigate(`/admin/products/edit/${product._id}`)}
          aria-label={`Edit ${product.name}`}
          title="Edit"
          className={`${base} ${size} border-blue-200 text-blue-700 hover:bg-blue-50 focus-visible:ring-blue-600`}
        >
          <Pencil size={16} />
          {labeled && "Edit"}
        </button>

        <button
          type="button"
          onClick={() => handleDelete(product)}
          disabled={deleteMutation.isPending}
          aria-label={`Delete ${product.name}`}
          title="Delete"
          className={`${base} ${size} border-red-200 text-red-600 hover:bg-red-50 focus-visible:ring-red-600 disabled:cursor-not-allowed disabled:opacity-50`}
        >
          <Trash2 size={16} />
          {labeled && "Delete"}
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Manage Products
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
            View and manage your ShopSphere products.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/products/new")}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto"
        >
          <Plus size={20} />
          Add New Product
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-12">
        <div className="relative sm:col-span-2 lg:col-span-4">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search products by name..."
            aria-label="Search products by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`${fieldClass} pl-10`}
          />
        </div>

        <div className="lg:col-span-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className={fieldClass}
          >
            <option value="all">All Categories</option>

            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            aria-label="Filter by stock"
            className={fieldClass}
          >
            <option value="all">All Stock</option>
            <option value="in-stock">In Stock</option>
            <option value="low-stock">Low Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
        </div>

        <div className="lg:col-span-3">
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            aria-label="Sort products"
            className={fieldClass}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Products */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5">
          <h2 className="text-lg font-bold tracking-tight text-slate-950">
            All Products ({pagination?.totalProducts ?? products.length})
          </h2>

          {isFetching && (
            <span className="inline-flex items-center gap-2 text-sm text-slate-500">
              <Loader2 size={16} className="animate-spin" />
              Updating...
            </span>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="px-6 pb-12 pt-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Package size={26} strokeWidth={1.5} />
            </div>
            <p className="mt-4 font-medium text-slate-700">
              No products match your search or filters.
            </p>
          </div>
        ) : (
          <>
            {/* Tablet & desktop: table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-medium text-slate-500">
                  <tr>
                    <th className="px-6 py-3">Product</th>
                    <th className="px-6 py-3">Price</th>
                    <th className="px-6 py-3">Stock</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredProducts.map((product) => (
                    <tr
                      key={product._id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <Thumb product={product} />
                          <span className="line-clamp-2 max-w-xs font-medium text-slate-900">
                            {product.name}
                          </span>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-900">
                        Rs. {formatPrice(product.price)}
                      </td>

                      <td className="whitespace-nowrap px-6 py-4">
                        <StockInfo stock={product.stock} />
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge active={product.isActive} />
                      </td>

                      <td className="px-6 py-4">{renderActions(product)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: one card per product */}
            <ul className="divide-y divide-slate-100 md:hidden">
              {filteredProducts.map((product) => (
                <li key={product._id} className="space-y-4 px-5 py-4">
                  <div className="flex items-start gap-4">
                    <Thumb product={product} />

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 font-medium text-slate-900">
                        {product.name}
                      </p>
                      <p className="mt-1 font-semibold text-slate-900">
                        Rs. {formatPrice(product.price)}
                      </p>
                    </div>

                    <StatusBadge active={product.isActive} />
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    Stock: <StockInfo stock={product.stock} />
                  </div>

                  {renderActions(product, true)}
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between gap-3 bg-slate-50 px-5 py-4 sm:px-6">
          <p className="text-sm text-slate-600">
            Page {pagination?.currentPage || page} of{" "}
            {pagination?.totalPages || 1}
          </p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setPage((prev) => prev - 1)}
              disabled={page === 1 || isFetching}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <button
              type="button"
              onClick={() => setPage((prev) => prev + 1)}
              disabled={page >= (pagination?.totalPages || 1) || isFetching}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProducts;