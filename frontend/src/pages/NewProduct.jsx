
import { useState } from "react";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { getCategories } from "../services/categoryService.js";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { UploadCloud, X } from "lucide-react";

function NewProduct() {
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        stock: "",
        category: "",
    });
    const [images, setImages] = useState([]);
    const navigate = useNavigate();

    const {
        data: categories,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["categories"],
        queryFn: getCategories,
    });

    const queryClient = useQueryClient();

    const createProductMutation = useMutation({

        mutationFn: async (productData) => {
            const response = await api.post("/products", productData);

            return response.data;
        },

        onSuccess: () => {
            toast.success("Product created successfully!");

            queryClient.invalidateQueries({
                queryKey: ["products"],
            });

            navigate("/admin/products");
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message ||
                "Failed to create product"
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

    const validateForm = () => {

        if (!formData.name.trim()) {
            toast.error("Product name is required");
            return false;
        }

        if (!formData.price || Number(formData.price) <= 0) {
            toast.error("Please enter a valid product price");
            return false;
        }

        if (!formData.stock || Number(formData.stock) < 0) {
            toast.error("Please enter a valid stock quantity");
            return false;
        }

        if (!formData.description.trim()) {
            toast.error("Product description is required");
            return false;
        }

        if (!formData.category) {
            toast.error("Please select a category");
            return false;
        }

        if (images.length === 0) {
            toast.error("Please upload at least one product image");
            return false;
        }

        return true;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Selected Images:", images);
        console.log("Images Length:", images.length);

        if (!validateForm()) {
            return;
        }

        const productData = new FormData();

        productData.append("name", formData.name.trim());
        productData.append("price", formData.price);
        productData.append("description", formData.description.trim());
        productData.append("stock", formData.stock);
        productData.append("category", formData.category);

        images.forEach((image) => {
            productData.append("images", image);
        });

        console.log("FormData contents:");

        for (const [key, value] of productData.entries()) {
            console.log(key, value);
        }
        createProductMutation.mutate(productData);
    };

    return (
        <div className="max-w-4xl">

            <button onClick={() => navigate("/admin/products")}
                className="mb-6 flex items-center bg-gray-200 rounded-lg px-3 gap-1 py-2 hover:bg-gray-300"
            >
                <ArrowLeft size={18} />
                Back to Products
            </button>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">
                    Add New Product
                </h1>

                <p className="mt-2 text-gray-600">
                    Add a new product to your ShopSphere store.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 rounded-xl bg-white p-6 shadow-sm">

                {/* Product Name */}
                <div>
                    <label className="mb-2 block font-medium text-gray-700">
                        Product Name
                    </label>

                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                name: e.target.value
                            })
                        }
                        placeholder="Enter product name"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                    />
                </div>

                {/* Price and Stock */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Price (Rs.)
                        </label>

                        <input
                            type="number"
                            value={formData.price}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    price: e.target.value
                                })
                            }
                            placeholder="Enter price"
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Stock Quantity
                        </label>

                        <input
                            type="number"
                            value={formData.stock}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    stock: e.target.value
                                })
                            }
                            placeholder="Enter quantity"
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                        />
                    </div>

                </div>

                {/* Description */}
                <div>
                    <label className="mb-2 block font-medium text-gray-700">
                        Description
                    </label>

                    <textarea
                        rows="5"
                        value={formData.description}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                description: e.target.value
                            })
                        }
                        placeholder="Enter product description"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="mb-2 block font-medium text-gray-700">
                        Category
                    </label>

                    <select
                        value={formData.category}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                category: e.target.value,
                            })
                        }
                        disabled={isLoading || isError}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                    >
                        <option value="">
                            {isLoading
                                ? "Loading categories..."
                                : isError
                                    ? "Failed to load categories"
                                    : "Select a category"}
                        </option>

                        {categories?.data?.map((category) => (
                            <option key={category._id} value={category._id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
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
                    disabled={createProductMutation.isPending}
                    className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                    {createProductMutation.isPending
                        ? "Creating Product..."
                        : "Create Product"}
                </button>
            </form>

        </div>
    );
}

export default NewProduct;
