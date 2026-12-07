import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Package } from "lucide-react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function AdminProducts() {

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [sort, setSort] = useState("newest");

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [page, setPage] = useState(1);

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
  } = useQuery({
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
      toast.error(
        error.response?.data?.message || "Failed to delete product"
      );
    },
  })

  const handleDelete = (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) return;

    deleteMutation.mutate(product._id);
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" ||
      product.category?._id === categoryFilter;

    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "in-stock" && product.stock > 0) ||
      (stockFilter === "out-of-stock" && product.stock === 0) ||
      (stockFilter === "low-stock" &&
        product.stock > 0 &&
        product.stock <= 5);

    return matchesSearch && matchesCategory && matchesStock;
  })

  if (isLoading) {
    return <p>Loading products...</p>;
  }

  if (isError) {
    return (
      <p className="text-red-600">
        {error.response?.data?.message || "Failed to load products"}
      </p>
    );
  }



  return (
    <div>

      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Products
          </h1>
          <p className="mt-2 text-gray-600">
            View and manage your ShopSphere products.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/products/new")}
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          + Add New Product
        </button>
      </div>


      <div className="mb-6 flex flex-col gap-4 md:flex-row">
        {/* Search */}
        <input
          type="text"
          placeholder="Search products by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        {/* Category Filter */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3"
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        {/* Stock Filter */}
        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3"
        >
          <option value="all">All Stock</option>
          <option value="in-stock">In Stock</option>
          <option value="low-stock">Low Stock</option>
          <option value="out-of-stock">Out of Stock</option>
        </select>
        <select value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">

        <div className="border-b p-5">
          <h2 className="text-xl font-semibold text-gray-800">
            All Products ({pagination?.totalProducts ?? products.length})
          </h2>
        </div>

        <table className="w-full text-left">

          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-5 py-4">Image</th>
              <th className="px-5 py-4">Product Name</th>
              <th className="px-5 py-4">Price</th>
              <th className="px-5 py-4">Stock</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">

            {filteredProducts.map((product) => (
              <tr key={product._id} className="hover:bg-gray-50">

                <td className="px-5 py-4">
                  <img
                    src={product.images?.[0]?.url || "/placeholder.png"}
                    alt={product.name}
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                </td>

                <td className="px-5 py-4 font-medium text-gray-800">
                  {product.name}
                </td>

                <td className="px-5 py-4">
                  Rs. {product.price}
                </td>

                <td className="px-5 py-4">
                  {product.stock}
                </td>

                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${product.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                    }`}>
                    {product.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">

                    <button onClick={() =>
                      navigate(`/admin/products/edit/${product._id}`)
                    }
                      className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product)}
                      disabled={deleteMutation.isPending}
                      className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() =>
                        navigate(`/admin/products/${product._id}`)
                      }
                      className="rounded-lg bg-gray-700 px-3 py-2 text-sm text-white hover:bg-gray-800"
                    >
                      View
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No products match your search or filters.
                </td>
              </tr>
            )}

          </tbody>

        </table>

        <div className="flex items-center justify-between border-t p-5">
          <p className="text-sm text-gray-600">
            Page {pagination?.currentPage || page} of{" "}
            {pagination?.totalPages || 1}
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => setPage((prev) => prev - 1)}
              disabled={page === 1 || isFetching}
              className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <button
              onClick={() => setPage((prev) => prev + 1)}
              disabled={
                page >= (pagination?.totalPages || 1) || isFetching
              }
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

export default AdminProducts;
