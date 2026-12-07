import { useState } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { toast } from "sonner";
import { Tags, Plus, X } from "lucide-react";
import api from "../services/api";

function AdminCategories() {

  const queryClient = useQueryClient();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });
  const [editingCategory, setEditingCategory] = useState(null);

  const { data, isLoading, isError, error } = useQuery({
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
  })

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
  })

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
  })

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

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
    }

    if (editingCategory) {
      updateMutation.mutate({
        categoryId: editingCategory._id,
        updatedCategory: categoryData,
      })
    } else {
      createMutation.mutate(categoryData);
    }
  }

  const handleEdit = (category) => {
    setEditingCategory(category);

    setFormData({
      name: category.name || "",
      description: category.description || "",
    });

    setShowForm(true);
  }

  const handleDelete = (category) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );

    if (!confirmed) return;

    deleteMutation.mutate(category._id);
  }
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
    });

    setEditingCategory(null);
  };
  const categories = data?.data?.categories || data?.data || [];

  if (isLoading) {
    return <p>Loading categories...</p>;
  }

  if (isError) {
    return (
      <p className="text-red-600">
        {error.response?.data?.message ||
          "Failed to load categories"}
      </p>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Categories
          </h1>

          <p className="mt-2 text-gray-600">
            View and manage your product categories.
          </p>
        </div>

        <button
          onClick={() => {
            if (showForm) {
              setShowForm(false);
              resetForm();
            } else {
              resetForm();
              setShowForm(true);
            }
          }}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
        >
          {showForm ? <X size={20} /> : <Plus size={20} />}
          {showForm ? "Close" : "Add Category"}
        </button>

      </div>

      {showForm && (
        <form onSubmit={handleSubmit}
          className="mb-6 space-y-4 rounded-xl bg-white p-6 shadow"
        >
          <h2 className="text-xl font-bold text-gray-800">
            {editingCategory
              ? `Edit Category: ${editingCategory.name}`
              : "Create New Category"}
          </h2>

          <div>
            <label className="mb-2 block font-medium">
              Category Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter category name"
              maxLength={50}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter category description"
              maxLength={300}
              rows={3}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <button
            type="submit"
            disabled={createMutation.isPending || updateMutation.isPending}
            className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
          >
            {createMutation.isPending || updateMutation.isPending
              ? "Saving..."
              : editingCategory
                ? "Update Category"
                : "Create Category"}
          </button>
        </form>
      )}

      {/* Categories table */}
      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Description</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.length > 0 ? (
              categories.map((category) => (
                <tr
                  key={category._id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-5 py-4 font-medium">
                    {category.name}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {category.description || "No description"}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-sm ${category.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                        }`}
                    >
                      {category.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(category)}
                        className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                      >
                        Edit
                      </button>

                      <button onClick={() => handleDelete(category)} className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="px-5 py-8 text-center text-gray-500"
                >
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminCategories;
