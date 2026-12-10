import { useState } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";
import { Tags, Plus, X, Pencil, Trash2, Loader2 } from "lucide-react";
import api from "../services/api";

// 16px text on inputs also stops iPhones from zooming in when a field is focused
const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";

const labelClass = "text-sm font-medium text-slate-700";

function StatusBadge({ active }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        active ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
      }`}
    >
      {active ? "Active" : "Inactive"}
    </span>
  );
}

function AdminCategories() {
  const queryClient = useQueryClient();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });
  const [editingCategory, setEditingCategory] = useState(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const response = await api.get("/categories");
      return response.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async (newCategory) => {
      const response = await api.post("/categories", newCategory);
      return response.data;
    },

    onSuccess: () => {
      toast.success("Category created successfully!");

      setFormData({
        name: "",
        description: "",
      });

      setShowForm(false);

      queryClient.invalidateQueries({
        queryKey: ["admin-categories"],
      });

      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to create category"
      );
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ categoryId, updatedCategory }) => {
      const response = await api.patch(
        `/categories/${categoryId}`,
        updatedCategory
      );

      return response.data;
    },

    onSuccess: () => {
      toast.success("Category updated successfully!");

      resetForm();
      setShowForm(false);

      queryClient.invalidateQueries({
        queryKey: ["admin-categories"],
      });

      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to update category"
      );
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (categoryId) => {
      const response = await api.delete(`/categories/${categoryId}`);
      return response.data;
    },

    onSuccess: () => {
      toast.success("Category deleted successfully!");

      queryClient.invalidateQueries({
        queryKey: ["admin-categories"],
      });

      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to delete category"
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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Category name is required");
      return;
    }

    if (formData.name.trim().length > 50) {
      toast.error("Category name cannot exceed 50 characters");
      return;
    }

    if (formData.description.trim().length > 300) {
      toast.error("Description cannot exceed 300 characters");
      return;
    }

    const categoryData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
    };

    if (editingCategory) {
      updateMutation.mutate({
        categoryId: editingCategory._id,
        updatedCategory: categoryData,
      });
    } else {
      createMutation.mutate(categoryData);
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);

    setFormData({
      name: category.name || "",
      description: category.description || "",
    });

    setShowForm(true);

    // The form sits at the top of the page, so bring it into view
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (category) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );

    if (!confirmed) return;

    deleteMutation.mutate(category._id);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
    });

    setEditingCategory(null);
  };

  const categories = data?.data?.categories || data?.data || [];

  if (isLoading) {
    return (
      <div className="space-y-6 pb-8">
        <div className="space-y-3">
          <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-100" />
          <div className="h-4 w-80 max-w-full animate-pulse rounded bg-slate-100" />
        </div>

        <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-4 p-5">
              <div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-slate-100" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-2/3 animate-pulse rounded bg-slate-100" />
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
          {error.response?.data?.message || "Failed to load categories"}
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

  const isSaving = createMutation.isPending || updateMutation.isPending;
  const activeCount = categories.filter((category) => category.isActive).length;

  const renderActions = (category, fullWidth = false) => (
    <div className={`flex gap-2 ${fullWidth ? "" : "justify-end"}`}>
      <button
        type="button"
        onClick={() => handleEdit(category)}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
          fullWidth ? "flex-1" : ""
        }`}
      >
        <Pencil size={15} />
        Edit
      </button>

      <button
        type="button"
        onClick={() => handleDelete(category)}
        disabled={deleteMutation.isPending}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 disabled:cursor-not-allowed disabled:opacity-50 ${
          fullWidth ? "flex-1" : ""
        }`}
      >
        <Trash2 size={15} />
        Delete
      </button>
    </div>
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Manage Categories
          </h1>

          <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
            View and manage your product categories.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (showForm) {
              setShowForm(false);
              resetForm();
            } else {
              resetForm();
              setShowForm(true);
            }
          }}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto"
        >
          {showForm ? <X size={20} /> : <Plus size={20} />}
          {showForm ? "Close" : "Add Category"}
        </button>
      </div>

      {/* Create / edit form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <div className="max-w-2xl space-y-5">
            <h2 className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
              {editingCategory
                ? `Edit Category: ${editingCategory.name}`
                : "Create New Category"}
            </h2>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <label htmlFor="category-name" className={labelClass}>
                  Category Name
                </label>
                <span className="text-xs text-slate-400">
                  {formData.name.length}/50
                </span>
              </div>

              <input
                id="category-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter category name"
                maxLength={50}
                className={`${inputClass} h-12`}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <label htmlFor="category-description" className={labelClass}>
                  Description
                </label>
                <span className="text-xs text-slate-400">
                  {formData.description.length}/300
                </span>
              </div>

              <textarea
                id="category-description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter category description"
                maxLength={300}
                rows={3}
                className={`${inputClass} resize-y py-3`}
              />
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving && <Loader2 size={18} className="animate-spin" />}
                {isSaving
                  ? "Saving..."
                  : editingCategory
                    ? "Update Category"
                    : "Create Category"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Categories */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="px-5 py-4 sm:px-6 sm:py-5">
          <h2 className="text-lg font-bold tracking-tight text-slate-950">
            All Categories
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {categories.length}{" "}
            {categories.length === 1 ? "category" : "categories"} ·{" "}
            {activeCount} active
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="px-6 pb-12 pt-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Tags size={26} strokeWidth={1.5} />
            </div>
            <p className="mt-4 font-medium text-slate-700">
              No categories found.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Use "Add Category" to create your first one.
            </p>
          </div>
        ) : (
          <>
            {/* Tablet & desktop: table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-medium text-slate-500">
                  <tr>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Description</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {categories.map((category) => (
                    <tr
                      key={category._id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          
                          <span className="font-medium text-slate-900">
                            {category.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        {category.description ? (
                          <p className="line-clamp-2 max-w-md text-slate-600">
                            {category.description}
                          </p>
                        ) : (
                          <span className="text-slate-400">No description</span>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge active={category.isActive} />
                      </td>

                      <td className="px-6 py-4">{renderActions(category)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: one card per category */}
            <ul className="divide-y divide-slate-100 md:hidden">
              {categories.map((category) => (
                <li key={category._id} className="space-y-3 px-5 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Tags size={18} />
                      </div>
                      <span className="wrap-break-word font-medium text-slate-900">
                        {category.name}
                      </span>
                    </div>

                    <StatusBadge active={category.isActive} />
                  </div>

                  <p
                    className={`text-sm ${
                      category.description
                        ? "text-slate-600"
                        : "text-slate-400"
                    }`}
                  >
                    {category.description || "No description"}
                  </p>

                  {renderActions(category, true)}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminCategories;