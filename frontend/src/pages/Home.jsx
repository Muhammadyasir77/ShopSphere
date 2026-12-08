
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  LayoutGrid,
  ChevronRight,
} from "lucide-react";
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
    <div className="space-y-20 pb-8">

      

{/* Hero Section */}
<section className="grid overflow-hidden rounded-2xl border border-gray-200 bg-white md:grid-cols-2">

  {/* Left Content */}
  <div className="flex flex-col justify-center px-7 py-12 sm:px-10 md:py-16 lg:px-14">

    <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-700">
      Welcome to ShopSphere
    </p>

    <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl">
      Everything You Need,
      <span className="block text-gray-500">
        All in One Place.
      </span>
    </h1>

    <p className="mt-6 max-w-md text-base leading-8 text-gray-600">
      Discover products for your everyday needs.
      Explore our collection, find your favorites,
      and enjoy a convenient online shopping experience.
    </p>

    <div className="mt-8 flex flex-wrap items-center gap-4">

      <Link
        to="/products"
        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
      >
        Shop Now
        <ArrowRight size={18} />
      </Link>

      <Link
        to="/about"
        className="font-semibold text-gray-700 transition hover:text-blue-700"
      >
        Discover ShopSphere
      </Link>

    </div>

    <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-gray-200 pt-6 text-sm text-gray-500">

      <div className="flex items-center gap-2">
        <ShoppingBag size={17} className="text-gray-700" />
        Explore Products
      </div>

      <div className="flex items-center gap-2">
        <ShieldCheck size={17} className="text-gray-700" />
        Easy Shopping
      </div>

    </div>

  </div>

  {/* Right Product Visual */}
  <div className="flex min-h-[320px] items-center justify-center bg-gray-50 p-4 sm:p-12 md:min-h-[480px]">

    {products[0]?.images?.[0]?.url ? (
      <div className="flex h-full w-full max-w-md flex-col items-center justify-center">

        <div className="flex h-64 w-full items-center justify-center sm:h-80">
          <img
            src={products[0].images[0].url}
            alt={products[0].name}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="mt-6 w-full border-t border-gray-200 pt-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            Explore Our Collection
          </p>

          <div className="mt-2 flex items-center justify-between gap-4">
            <h2 className="truncate font-semibold text-gray-900">
              {products[0].name}
            </h2>

            <span className="shrink-0 font-bold text-gray-900">
              Rs. {products[0].price}
            </span>
          </div>
        </div>

      </div>
    ) : (
      <div className="flex h-64 w-full max-w-md items-center justify-center rounded-xl border border-gray-200 bg-white">
        <ShoppingBag size={90} strokeWidth={1} className="text-gray-300" />
      </div>
    )}

  </div>

</section>



      {/* Shopping Benefits */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <ShoppingBag size={25} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Quality Products</h3>
            <p className="mt-1 text-sm text-gray-500">Explore our collection</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-green-50 p-3 text-green-600">
            <Truck size={25} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Easy Ordering</h3>
            <p className="mt-1 text-sm text-gray-500">Simple checkout process</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
            <ShieldCheck size={25} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Secure Shopping</h3>
            <p className="mt-1 text-sm text-gray-500">Shop with confidence</p>
          </div>
        </div>

      </section>

      
{/* Shop By Category */}
<section>

  <div className="mb-8 flex items-end justify-between gap-4">

    <div>
      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
        Browse Collections
      </p>

      <h2 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
        Explore Categories
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Find what you're looking for.
      </p>
    </div>

    <Link
      to="/products"
      className="hidden items-center gap-1 text-sm font-semibold text-gray-700 transition hover:text-blue-700 sm:flex"
    >
      View All Products
      <ArrowRight size={16} />
    </Link>

  </div>

  {categoriesLoading ? (
    <p className="py-10 text-center text-gray-500">
      Loading categories...
    </p>
  ) : categories.length === 0 ? (
    <p className="py-10 text-center text-gray-500">
      No categories available.
    </p>
  ) : (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

      {categories.map((category) => (
        <Link
          key={category._id}
          to={`/products?category=${category._id}`}
          className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-5 transition hover:border-gray-400 hover:bg-gray-50"
        >

          <div>
            <h3 className="font-semibold text-gray-900 transition group-hover:text-blue-700">
              {category.name}
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Explore collection
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition group-hover:bg-gray-900 group-hover:text-white">
            <ArrowRight size={17} />
          </div>

        </Link>
      ))}

    </div>
  )}

</section>


      {/* Featured Products */}
      <section>

        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
              Recently Added
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Featured Products
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Discover our latest additions.
            </p>
          </div>

          <Link
            to="/products"
            className="flex items-center gap-1 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
          >
            View All
            <ChevronRight size={18} />
          </Link>
        </div>

        {isLoading ? (
          <p className="py-10 text-center text-gray-500">
            Loading featured products...
          </p>
        ) : isError ? (
          <p className="py-10 text-center text-red-500">
            Failed to load featured products.
          </p>
        ) : products.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No products available.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {products.map((product) => (
              <Link
                key={product._id}
                to={`/products/${product._id}`}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative flex h-60 items-center justify-center overflow-hidden bg-gray-50 p-5">

                  <img
                    src={product.images?.[0]?.url || "/placeholder.png"}
                    alt={product.name}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-600 shadow-sm">
                    New Arrival
                  </span>

                </div>

                <div className="p-5">

                  <h3 className="truncate font-semibold text-gray-800 transition group-hover:text-blue-600">
                    {product.name}
                  </h3>

                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-lg font-bold text-gray-900">
                      Rs. {product.price}
                    </p>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition group-hover:bg-blue-600 group-hover:text-white">
                      <ArrowRight size={17} />
                    </span>
                  </div>

                </div>
              </Link>
            ))}

          </div>
        )}

      </section>

      
{/* Promotional Section */}
<section className="rounded-2xl bg-gray-950 px-6 py-12 text-center text-white sm:px-12 md:py-14">

  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gray-400">
    ShopSphere
  </p>

  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
    Ready to find something you love?
  </h2>

  <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
    Explore our collection and discover products that fit
    your everyday needs.
  </p>

  <Link
    to="/products"
    className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-gray-950 transition hover:bg-gray-200"
  >
    Start Shopping
    <ArrowRight size={18} />
  </Link>

</section>


    </div>
  );
}

export default Home;
