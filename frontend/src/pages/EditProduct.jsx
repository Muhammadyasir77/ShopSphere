
import { useState, useEffect } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { ArrowLeft } from "lucide-react";
import { UploadCloud, X } from "lucide-react";
function EditProduct() {
  const { productId } = useParams();
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    stock: "",
    category: "",
  })

  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: async () => {
      const response = await api.get(`/products/${productId}`);
      return response.data;
    },
    enabled: Boolean(productId),
  });

  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useQuery({
    queryKey: ["categories"],

    queryFn: async () => {
      const response = await api.get("/categories");
      return response.data;
    },
  });



  const updateMutation = useMutation({
    mutationFn: async (updatedData) => {
      const response = await api.patch(
        `/products/${productId}`,
        updatedData,
        {
          headers: {
            "Content-Type": undefined,
          },
        }
      );

      return response.data;
    },

    onSuccess: () => {
      toast.success("Product updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["admin-products"],
      });

      queryClient.invalidateQueries({
        queryKey: ["product", productId],
      });

      queryClient.invalidateQueries({
        queryKey: ["products"],
      });

      navigate("/admin/products");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to update product"
      );
    },
  });

  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    const remainingSlots = 2 - images.length;

    if (selectedFiles.length > remainingSlots) {
      toast.error(`You can upload only ${remainingSlots} more image(s).`);
    }

    const newFiles = selectedFiles.slice(0, remainingSlots);

    const validTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    const validFiles = newFiles.filter((file) => {
      if (!validTypes.includes(file.type)) {
        toast.error(`${file.name} is not a supported image format.`);
        return false;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} exceeds the 5MB size limit.`);
        return false;
      }

      return true;
    });

    setImages((prev) => [...prev, ...validFiles]);

    e.target.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Product name is required");
      return;
    }

    if (
      formData.price === "" ||
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) < 0
    ) {
      toast.error("Please enter a valid price");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Product description is required");
      return;
    }

    if (
      formData.stock === "" ||
      !Number.isInteger(Number(formData.stock)) ||
      Number(formData.stock) < 0
    ) {
      toast.error("Stock must be a non-negative whole number");
      return;
    }

    if (!formData.category) {
      toast.error("Please select a category");
      return;
    }

    const data = new FormData();

    data.append("name", formData.name.trim());
    data.append("price", Number(formData.price));
    data.append("description", formData.description.trim());
    data.append("stock", Number(formData.stock));
    data.append("category", formData.category);

    images.forEach((image) => {
      data.append("images", image);
    });

    updateMutation.mutate(data);
  };


  const categories = categoriesData?.data || [];
  const product = data?.data;

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        price: product.price ?? "",
        description: product.description || "",
        stock: product.stock ?? "",
        category: product.category?._id || "",
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (isLoading) return <p>Loading product details...</p>;

  if (isError) {
    return (
      <p className="text-red-600">
        {error.response?.data?.message || "Failed to load product"}
      </p>
    );
  }

  if (!product) return <p>Product not found.</p>;


  return (
    <div>
      <button onClick={() => navigate("/admin/products")}
        className="mb-6 flex items-center bg-gray-200 rounded-lg px-3 gap-1 py-2 hover:bg-gray-300"
      >
        <ArrowLeft size={18} />
        Back to Products
      </button>
      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Edit Product
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5  rounded-xl bg-white p-6 shadow">

        <div>
          <label className="mb-2 block font-medium">Product Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">Stock</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Category
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            disabled={categoriesLoading || categoriesError}
            className="w-full rounded-lg border p-3"
          >

            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>

          {categoriesError && (
            <p className="mt-2 text-sm text-red-600">
              Failed to load categories.
            </p>
          )}
        </div>
        {/* Product Images */}
        <div>
          <label className="mb-2 block font-medium text-gray-700">
            Product Images
          </label>

          <label
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition
      ${images.length >= 2
                ? "cursor-not-allowed border-gray-200 bg-gray-50"
                : "border-blue-300 bg-blue-50/40 hover:border-blue-500 hover:bg-blue-50"
              }`}
          >
            <div className="mb-3 rounded-full bg-blue-100 p-4">
              <UploadCloud className="h-8 w-8 text-blue-600" />
            </div>

            <p className="font-semibold text-gray-800">
              {images.length >= 2
                ? "Maximum images selected"
                : "Click to upload images"}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              JPEG, PNG or WebP · Maximum 5MB each
            </p>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleImageChange}
              disabled={images.length >= 2}
              className="hidden"
            />
          </label>

          {/* Image Previews */}
          {images.length > 0 && (
            <div className="mt-5 grid grid-cols-2 gap-4">

              {images.map((image, index) => (
                <div
                  key={`${image.name}-${index}`}
                  className="group relative overflow-hidden rounded-xl border"
                >
                  <img
                    src={URL.createObjectURL(image)}
                    alt={`Product ${index + 1}`}
                    className="h-44 w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute right-2 top-2 rounded-full bg-red-600 p-2 text-white opacity-100 transition hover:bg-red-700 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <X size={16} />
                  </button>

                  <div className="bg-white px-3 py-2">
                    <p className="truncate text-sm font-medium text-gray-700">
                      {image.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(image.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              ))}

            </div>
          )}
        </div>
        <button
          type="submit"
          disabled={updateMutation.isPending}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {updateMutation.isPending ? "Updating..." : "Update Product"}
        </button>

      </form>
    </div>
  );
}

export default EditProduct;
