import { useState } from "react";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { getCategories } from "../services/categoryService.js";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { UploadCloud, X } from "lucide-react";

const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

const cardClass = "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6";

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
                error.response?.data?.message || "Failed to create product"
            );
        },
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        const selectedFiles = Array.from(e.target.files);

        const remainingSlots = 2 - images.length;

        if (selectedFiles.length > remainingSlots) {
            toast.error(`You can upload only ${remainingSlots} more image(s).`);
        }

        const newFiles = selectedFiles.slice(0, remainingSlots);

        const validTypes = ["image/jpeg", "image/png", "image/webp"];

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
        setImages((prev) => prev.filter((_, i) => i !== index));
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

        createProductMutation.mutate(productData);
    };

    const imagesFull = images.length >= 2;

    return (
        <div className="space-y-6 pb-8">
            <button
                type="button"
                onClick={() => navigate("/admin/products")}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
                <ArrowLeft size={18} />
                Back to Products
            </button>

            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    Add New Product
                </h1>

                <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
                    Add a new product to your ShopSphere store.
                </p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
                    {/* Details */}
                    <div className="min-w-0 space-y-6 lg:col-span-2">
                        <section className={cardClass}>
                            <h2 className="text-lg font-bold tracking-tight text-slate-950">
                                Basic information
                            </h2>

                            <div className="mt-5 space-y-5">
                                <div>
                                    <label htmlFor="product-name" className={labelClass}>
                                        Product Name
                                    </label>
                                    <input
                                        id="product-name"
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter product name"
                                        className={`${inputClass} h-12`}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="product-description" className={labelClass}>
                                        Description
                                    </label>
                                    <textarea
                                        id="product-description"
                                        name="description"
                                        rows="5"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Enter product description"
                                        className={`${inputClass} resize-y py-3`}
                                    />
                                </div>
                            </div>
                        </section>

                        <section className={cardClass}>
                            <h2 className="text-lg font-bold tracking-tight text-slate-950">
                                Pricing & inventory
                            </h2>

                            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="product-price" className={labelClass}>
                                        Price (Rs.)
                                    </label>
                                    <div className="relative">
                                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500">
                                            Rs.
                                        </span>
                                        <input
                                            id="product-price"
                                            type="number"
                                            name="price"
                                            value={formData.price}
                                            onChange={handleChange}
                                            placeholder="Enter price"
                                            className={`${inputClass} h-12 pl-12`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="product-stock" className={labelClass}>
                                        Stock Quantity
                                    </label>
                                    <input
                                        id="product-stock"
                                        type="number"
                                        name="stock"
                                        value={formData.stock}
                                        onChange={handleChange}
                                        placeholder="Enter quantity"
                                        className={`${inputClass} h-12`}
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="product-category" className={labelClass}>
                                        Category
                                    </label>

                                    <select
                                        id="product-category"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        disabled={isLoading || isError}
                                        className={`${inputClass} h-12`}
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
                            </div>
                        </section>
                    </div>

                    {/* Images */}
                    <section className={`${cardClass} min-w-0`}>
                        <div className="flex items-center justify-between gap-3">
                            <h2 className="text-lg font-bold tracking-tight text-slate-950">
                                Product Images
                            </h2>
                            <span className="text-xs text-slate-400">
                                {images.length}/2 selected
                            </span>
                        </div>

                        <p className="mt-1 text-sm text-slate-500">
                            Upload at least one image.
                        </p>

                        <label
                            className={`mt-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition focus-within:ring-2 focus-within:ring-blue-600 focus-within:ring-offset-2 ${imagesFull
                                    ? "cursor-not-allowed border-slate-200 bg-slate-50"
                                    : "cursor-pointer border-blue-300 bg-blue-50/40 hover:border-blue-500 hover:bg-blue-50"
                                }`}
                        >
                            <div className="mb-3 rounded-full bg-blue-100 p-3">
                                <UploadCloud className="h-7 w-7 text-blue-600" />
                            </div>

                            <p className="font-semibold text-slate-800">
                                {imagesFull
                                    ? "Maximum images selected"
                                    : "Click to upload images"}
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                JPEG, PNG or WebP · Maximum 5MB each
                            </p>

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                onChange={handleImageChange}
                                disabled={imagesFull}
                                className="sr-only"
                            />
                        </label>

                        {/* Image previews */}
                        {images.length > 0 && (
                            <div className="mt-5 grid grid-cols-2 gap-3">
                                {images.map((image, index) => (
                                    <div
                                        key={`${image.name}-${index}`}
                                        className="group relative overflow-hidden rounded-xl border border-slate-200"
                                    >
                                        <img
                                            src={URL.createObjectURL(image)}
                                            alt={`Product ${index + 1}`}
                                            className="h-32 w-full bg-gray-50 object-cover"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => removeImage(index)}
                                            aria-label={`Remove ${image.name}`}
                                            className="absolute right-2 top-2 rounded-full bg-red-600 p-1.5 text-white opacity-100 transition hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                                        >
                                            <X size={16} />
                                        </button>

                                        <div className="bg-white px-3 py-2">
                                            <p className="truncate text-sm font-medium text-slate-700">
                                                {image.name}
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                {(image.size / (1024 * 1024)).toFixed(2)} MB
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={() => navigate("/admin/products")}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={createProductMutation.isPending}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {createProductMutation.isPending && (
                            <Loader2 size={18} className="animate-spin" />
                        )}
                        {createProductMutation.isPending
                            ? "Creating Product..."
                            : "Create Product"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default NewProduct;