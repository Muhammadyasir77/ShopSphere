import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext.jsx"
import { toast } from "sonner"
import { useState } from "react";

function ProductDetails() {
  const [selectedImage, setSelectedImage] = useState(0);
  const { productId } = useParams()
  const { addToCart } = useCart()

  const { data, isLoading, isError, error, } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProductById(productId),
  })

  if (isLoading) {
    return <p className="p-6">Loading product details...</p>;
  }

  if (isError) {
    return (
      <p className="p-6 text-red-500">
        Error: {error.message}
      </p>
    );
  }

  const product = data?.data;

  if (!product) {
    return <p className="p-6">Product not found.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">


      <div>
        {/* Main Image */}
        <div className="h-96 overflow-hidden rounded-xl bg-gray-100">
          <img
            src={product.images?.[selectedImage]?.url || "/placeholder.png"}
            alt={product.name}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Image Thumbnails */}
        {product.images?.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-3">
            {product.images.map((image, index) => (
              <button
                key={image.publicId || index}
                onClick={() => setSelectedImage(index)}
                className={`h-20 w-20 overflow-hidden rounded-lg border-2 ${selectedImage === index
                    ? "border-gray-900"
                    : "border-gray-200"
                  }`}
              >
                <img
                  src={image.url}
                  alt={`${product.name} ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>


      <div class="pt-5">
        <h1 className="text-3xl font-bold">
          {product.name}
        </h1>

        <p className="mt-4 text-xl font-bold text-gray-900">
          Rs. {product.price}
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Category: {product.category?.name || "Uncategorized"}
        </p>
        <p className="mt-6 leading-7 text-gray-600">
          {product.description}
        </p>

        <p className={`mt-4 font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-600"
          }`}
        >
          {product.stock > 0
            ? `In Stock (${product.stock} available)`
            : "Out of Stock"}
        </p>

        <button onClick={() => {
          addToCart(product);
          toast.success("Product added to cart!")
        }}
          disabled={product.stock <= 0}
          className="mt-8 rounded-lg bg-gray-900 px-8 py-3 font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          Add to Cart
        </button>
      </div>

    </div>
  )
}

export default ProductDetails;