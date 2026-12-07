import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const { login } = useAuth();

  const navigate = useNavigate()

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (response) => {
      // Update global authentication state
      login(response.data.user);

      toast.success("Login successful!");

      // FIX: Correctly clear the formData object
      setFormData({
        email: "",
        password: ""
      });

      // Navigate to home page
      navigate("/");
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Login failed"
      );
    },
  });


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loginMutation.mutate(formData);
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border p-8 shadow-sm">

      <h1 className="mb-2 text-center text-3xl font-bold">
        Welcome Back
      </h1>

      <p className="mb-8 text-center text-gray-500">
        Login to your ShopSphere account
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">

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
            placeholder="Enter your password"
            required
            className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>


        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="w-full rounded-lg bg-gray-900 py-3 font-semibold text-white transition hover:bg-gray-700 disabled:opacity-50"
        >
          {loginMutation.isPending
            ? "Logging in..."
            : "Login"}
        </button>

      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-gray-900 underline"
        >
          Register
        </Link>
      </p>

    </div>
  );
}

export default Login;