import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  ArrowRight,
  ChevronRight,
  Smartphone,
  Laptop,
  Cpu,
  Headphones,
  Watch,
  Shirt,
  Footprints,
  Sofa,
  Sparkles,
  Dumbbell,
  BookOpen,
  Baby,
  Gamepad2,
  Camera,
  ShoppingBasket,
  LayoutGrid,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService.js";
import { getCategories } from "../services/categoryService.js";

// Picks an icon from the category name. Order matters: "headphone" must be
// checked before "phone". Falls back to a generic grid icon.
const CATEGORY_ICONS = [
  { keys: ["audio", "headphone", "earphone", "speaker"], icon: Headphones },
  { keys: ["phone", "mobile"], icon: Smartphone },
  { keys: ["laptop", "computer"], icon: Laptop },
  { keys: ["electronic", "gadget", "tech"], icon: Cpu },
  { keys: ["watch"], icon: Watch },
  { keys: ["shoe", "footwear"], icon: Footprints },
  { keys: ["fashion", "cloth", "apparel", "men", "wear"], icon: Shirt },
  { keys: ["home", "furniture", "kitchen", "decor"], icon: Sofa },
  { keys: ["beauty", "cosmetic", "skin", "makeup"], icon: Sparkles },
  { keys: ["sport", "fitness", "gym"], icon: Dumbbell },
  { keys: ["book", "stationery"], icon: BookOpen },
  { keys: ["toy", "kid", "baby"], icon: Baby },
  { keys: ["game", "gaming"], icon: Gamepad2 },
  { keys: ["camera", "photo"], icon: Camera },
  { keys: ["grocery", "food"], icon: ShoppingBasket },
];

function getCategoryIcon(name = "") {
  const lower = name.toLowerCase();
  const match = CATEGORY_ICONS.find(({ keys }) =>
    keys.some((key) => lower.includes(key))
  );
  return match ? match.icon : LayoutGrid;
}

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? value.toLocaleString("en-PK") : price;
}

function Home() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["featured-products"],
    queryFn: () => getProducts({ limit: 4, sort: "newest" }),
  });

  const { data: categoriesData, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const categories =
    categoriesData?.data?.categories || categoriesData?.data || [];

  const products = data?.data?.products || [];
  const heroProduct = products[0];
  const secondProduct = products[1];
  const promoProducts = products.slice(2, 4);

  return (
    <div className="space-y-20 pb-8">
      {/* Hero Section */}
      <section className="overflow-hidden rounded-3xl bg-slate-100">
        <div className="grid grid-cols-1 items-center gap-10 px-4 py-10 sm:gap-12 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-20">
          {/* Left: message + actions */}
          <div className="min-w-0">
            <h1 className="max-w-xl break-words text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1] lg:text-6xl">
              Everything you need, all in one place.
            </h1>

            <p className="mt-4 max-w-md text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
              Shop everyday essentials from one store. Browse by category, find
              your favorites, and order with ease.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/products"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto sm:px-7 sm:py-4"
              >
                Shop now
                <ArrowRight size={18} />
              </Link>

              <a
                href="#categories"
                className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto sm:px-7 sm:py-4"
              >
                Browse categories
              </a>
            </div>

            {categories.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2 sm:mt-10">
                <span className="mr-1 text-sm text-slate-500">Jump to:</span>
                {categories.slice(0, 4).map((category) => (
                  <Link
                    key={category._id}
                    to={`/products?category=${category._id}`}
                    className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 transition hover:bg-blue-600 hover:text-white hover:ring-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right: product stage */}
          <div className="relative mx-auto w-full min-w-0 max-w-sm sm:max-w-md">
            {isLoading ? (
              <div className="h-96 animate-pulse rounded-3xl bg-slate-200 sm:h-[28rem]" />
            ) : heroProduct ? (
              <>
                {/* Tilted backing panel */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rotate-2 rounded-3xl bg-blue-600 sm:rotate-3"
                />

                <Link
                  to={`/products/${heroProduct._id}`}
                  className="group relative block overflow-hidden rounded-3xl bg-white shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <div className="flex h-64 items-center justify-center bg-gray-50 p-6 sm:h-80 sm:p-8 lg:h-96">
                    <img
                      src={heroProduct.images?.[0]?.url || "/placeholder.png"}
                      alt={heroProduct.name}
                      className="h-full w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 p-4 sm:gap-4 sm:p-5">
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 sm:text-sm">
                        New arrival
                      </p>
                      <h2 className="truncate font-semibold text-slate-900">
                        {heroProduct.name}
                      </h2>
                    </div>

                    <span className="shrink-0 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white sm:px-4 sm:py-2 sm:text-sm">
                      Rs. {formatPrice(heroProduct.price)}
                    </span>
                  </div>
                </Link>

                {/* Floating second product (desktop only) */}
                {secondProduct && (
                  <Link
                    to={`/products/${secondProduct._id}`}
                    className="absolute -bottom-6 -left-6 hidden w-60 items-center gap-3 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-200 transition hover:-translate-y-0.5 lg:flex"
                  >
                    <img
                      src={secondProduct.images?.[0]?.url || "/placeholder.png"}
                      alt={secondProduct.name}
                      className="h-14 w-14 shrink-0 rounded-xl bg-gray-50 object-contain p-1 mix-blend-multiply"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {secondProduct.name}
                      </p>
                      <p className="text-sm text-slate-500">
                        Rs. {formatPrice(secondProduct.price)}
                      </p>
                    </div>
                  </Link>
                )}
              </>
            ) : (
              <div className="flex h-64 items-center justify-center rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 sm:h-80">
                <ShoppingBag
                  size={90}
                  strokeWidth={1}
                  className="text-slate-300"
                />
              </div>
            )}
          </div>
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
      <section id="categories" className="scroll-mt-24">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Shop by category
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Pick a category to see what's available.
            </p>
          </div>

          <Link
            to="/products"
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
          >
            All products
            <ChevronRight size={18} />
          </Link>
        </div>

        {categoriesLoading ? (
          <div className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 md:grid-cols-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="flex flex-col items-center gap-3">
                <div className="h-20 w-20 animate-pulse rounded-full bg-slate-100 sm:h-24 sm:w-24" />
                <div className="h-3 w-16 animate-pulse rounded bg-slate-100" />
              </div>
            ))}
          </div>
        ) : categories.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No categories available.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 md:grid-cols-6">
            {categories.slice(0, 12).map((category) => {
              const Icon = getCategoryIcon(category.name);

              return (
                <Link
                  key={category._id}
                  to={`/products?category=${category._id}`}
                  className="group flex flex-col items-center gap-3 text-center focus:outline-none"
                >
                  <span className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-slate-100 text-slate-700 ring-1 ring-slate-200 transition duration-200 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600 group-focus-visible:ring-2 group-focus-visible:ring-blue-600 sm:h-24 sm:w-24">
                    {category.image?.url ? (
                      <img
                        src={category.image.url}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Icon size={30} strokeWidth={1.5} />
                    )}
                  </span>

                  <span className="line-clamp-2 text-sm font-medium text-slate-800 transition group-hover:text-blue-700">
                    {category.name}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* New Arrivals */}
      <section>

        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              New Arrivals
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
      <section className="overflow-hidden rounded-3xl bg-slate-950">
        <div className="grid items-center gap-10 px-6 py-12 sm:px-12 md:grid-cols-2 lg:px-16 lg:py-16">
          <div>
            <h2 className="max-w-md text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Find something you'll love at ShopSphere.
            </h2>

            <p className="mt-4 max-w-md text-base leading-7 text-slate-400">
              Browse every category, look through the latest products, and
              order in a few clicks.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Start shopping
                <ArrowRight size={18} />
              </Link>

              <a
                href="#categories"
                className="inline-flex items-center rounded-xl border border-slate-700 px-7 py-4 font-semibold text-slate-200 transition hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Browse categories
              </a>
            </div>
          </div>

          {promoProducts.length > 0 && (
            <div className="relative mx-auto hidden h-80 w-full max-w-sm md:block">
              {promoProducts.map((product, index) => (
                <Link
                  key={product._id}
                  to={`/products/${product._id}`}
                  className={`absolute w-48 rounded-2xl bg-white p-3 shadow-xl transition duration-300 hover:z-10 hover:rotate-0 hover:scale-105 ${index === 0
                      ? "left-0 top-2 -rotate-6"
                      : "bottom-2 right-0 rotate-6"
                    }`}
                >
                  <div className="flex h-36 items-center justify-center rounded-xl bg-gray-50 p-3">
                    <img
                      src={product.images?.[0]?.url || "/placeholder.png"}
                      alt={product.name}
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </div>

                  <p className="mt-3 truncate text-sm font-semibold text-slate-900">
                    {product.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    Rs. {formatPrice(product.price)}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}

export default Home;