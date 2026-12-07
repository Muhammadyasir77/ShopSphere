
import { Link } from "react-router-dom";
import { ShoppingBag, Truck, ShieldCheck } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService.js";
import { getCategories } from "../services/categoryService.js";

function Home() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["featured-products"],
    queryFn: () => getProducts({ limit: 4, sort: "newest" }),
  });

  const {
    data: categoriesData,
    isLoading: categoriesLoading,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const categories =
    categoriesData?.data?.categories || categoriesData?.data || [];
  const products = data?.data?.products || [];

  return (
    <div>
      {/* Hero Section */}
      <section className="rounded-2xl bg-gray-900 px-4 py-10 text-center text-white md:px-16 md:py-20">
        <h1 className="text-2xl font-bold md:text-4xl">
          Welcome to ShopSphere
        </h1>

        <p className="mx-auto mt-5 max-w-sm text-gray-300 md:max-w-2xl">
          Discover quality products at great prices.
          Find everything you need in one place.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-block rounded-lg bg-white px-6 py-2 font-semibold text-gray-900 transition hover:bg-gray-200"
        >
          Explore Products
        </Link>
      </section>

      {/* Featured Products */}
      <section className="mt-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold md:text-3xl">
            Featured Products
          </h2>

          <Link
            to="/products"
            className="font-medium text-blue-600 hover:underline"
          >
            View All
          </Link>
        </div>

        {isLoading ? (
          <p className="text-center text-gray-500">
            Loading featured products...
          </p>
        ) : isError ? (
          <p className="text-center text-red-500">
            Failed to load featured products.
          </p>
        ) : products.length === 0 ? (
          <p className="text-center text-gray-500">
            No products available.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <Link
                key={product._id}
                to={`/products/${product._id}`}
                className="overflow-hidden rounded-xl border transition hover:shadow-lg"
              >
                <div className="h-52 bg-gray-100">
                  <img
                    src={product.images?.[0]?.url || "/placeholder.png"}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="p-4">
                  <h3 className="truncate font-semibold">
                    {product.name}
                  </h3>

                  <p className="mt-2 font-bold text-gray-900">
                    Rs. {product.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>


      {/* Promotional Banner */}
      <section className="mt-16 rounded-2xl bg-blue-50 px-6 py-12 text-center md:py-16">
        <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Find Something You'll Love
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-gray-600">
          Explore our collection and discover products that match your needs
          and style.
        </p>

        <Link
          to="/products"
          className="mt-6 inline-block rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-700"
        >
          Start Shopping
        </Link>
      </section>

      {/* Shop By Category */}
      <section className="mt-16">
        <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">
          Shop By Category
        </h2>

        {categoriesLoading ? (
          <p className="text-center text-gray-500">
            Loading categories...
          </p>
        ) : categories.length === 0 ? (
          <p className="text-center text-gray-500">
            No categories available.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category._id}
                to={`/products?category=${category._id}`}
                className="rounded-xl border p-6 text-center font-semibold transition hover:border-gray-900 hover:bg-gray-50"
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="mt-16">
        <h2 className="mb-8 text-center text-3xl font-bold">
          Why Shop With Us?
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border p-6 text-center">
            <ShoppingBag className="mx-auto mb-4 h-10 w-10" />
            <h3 className="text-xl font-semibold">Quality Products</h3>
            <p className="mt-2 text-gray-500">
              Explore our collection of carefully selected products.
            </p>
          </div>

          <div className="rounded-xl border p-6 text-center">
            <Truck className="mx-auto mb-4 h-10 w-10" />
            <h3 className="text-xl font-semibold">Easy Ordering</h3>
            <p className="mt-2 text-gray-500">
              Enjoy a simple and convenient shopping experience.
            </p>
          </div>

          <div className="rounded-xl border p-6 text-center">
            <ShieldCheck className="mx-auto mb-4 h-10 w-10" />
            <h3 className="text-xl font-semibold">Secure Shopping</h3>
            <p className="mt-2 text-gray-500">
              Shop with confidence using our secure platform.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
