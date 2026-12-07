import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { registerUser } from "../services/authService";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const registerMutation = useMutation({
    mutationFn: registerUser,

    onSuccess: (data) => {
      toast.success(data.message || "Registration successful!");
      setFormData({
        name: "",
        email: "",
        password: "",
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    },
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    registerMutation.mutate(formData);
  }

  return (
    <div className="mx-auto max-w-md rounded-xl border p-8 shadow-sm">

      <h1 className="mb-2 text-center text-3xl font-bold">
        Create Account
      </h1>

      <p className="mb-8 text-center text-gray-500">
        Join ShopSphere today
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="mb-2 block font-medium">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
            minLength={2}
            maxLength={50}
            className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Password
          </label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            required
            minLength={8}
            className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

        <button
          type="submit"
          disabled={registerMutation.isPending}
          className="w-full rounded-lg bg-gray-900 py-3 font-semibold text-white hover:bg-gray-700 disabled:opacity-50"
        >
          {registerMutation.isPending
            ? "Creating Account..."
            : "Register"}
        </button>

      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-gray-900 underline"
        >
          Login
        </Link>
      </p>

    </div>
  );
}

export default Register;