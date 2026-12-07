
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import api from "../services/api";

function AdminProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["admin-product", productId],
    queryFn: async () => {
      const response = await api.get(`/products/${productId}`);
      return response.data;
    },
  });

  const product = data?.data?.product || data?.data;

  if (isLoading) {
    return <p className="text-gray-600">Loading product details...</p>;
  }

  if (isError) {
    return (
      <p className="text-red-600">
        {error.response?.data?.message || "Failed to load product details"}
      </p>
    );
  }

  if (!product) {
    return <p className="text-gray-600">Product not found.</p>;
  }

  return (
    <div>
      <button
        onClick={() => navigate("/admin/products")}
        className="mb-6 flex items-center gap-2 bg-gray-200 px-3 rounded-md py-2 hover:bg-gray-300"
      >
        <ArrowLeft size={18} />
        Back to Products
      </button>

      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        {product.name}
      </h1>

      <p className="mb-6 text-gray-500">
        Complete product information
      </p>


      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

          {/* Product Images */}
          <div>
            <h2 className="mb-4 text-xl font-bold text-gray-800">
              Product Images
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {product.images?.length > 0 ? (
                product.images.map((image, index) => (
                  <img
                    key={image.publicId || index}
                    src={image.url}
                    alt={`${product.name} ${index + 1}`}
                    className="h-48 w-full rounded-xl border object-cover"
                  />
                ))
              ) : (
                <p className="col-span-2 text-gray-500">
                  No product images available.
                </p>
              )}
            </div>
          </div>

          {/* Product Information */}
          <div>
            <h2 className="mb-4 text-xl font-bold text-gray-800">
              Product Information
            </h2>

            <div className="space-y-4">
              <p>
                <strong>Name:</strong> {product.name}
              </p>

              <p>
                <strong>Price:</strong> Rs. {product.price}
              </p>

              <p>
                <strong>Stock:</strong> {product.stock}
              </p>

              <p>
                <strong>Category:</strong>{" "}
                {product.category?.name || "Uncategorized"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    product.isActive
                      ? "font-semibold text-green-600"
                      : "font-semibold text-red-600"
                  }
                >
                  {product.isActive ? "Active" : "Inactive"}
                </span>
              </p>

              <div>
                <strong>Description:</strong>
                <p className="mt-2 leading-7 text-gray-600">
                  {product.description}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default AdminProductDetails;
