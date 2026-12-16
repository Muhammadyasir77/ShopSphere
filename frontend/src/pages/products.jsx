import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, SearchX } from "lucide-react";
import { getProducts } from "../services/productService.js";
import { getCategories } from "../services/categoryService.js";
import ProductCard from "../components/ProductCard.jsx";

const inputClass =
  "h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";

const labelClass = "mb-1.5 block text-xs font-medium text-slate-600";

const gridClass =
  "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4";

function PageHeader() {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        Our Products
      </h1>
      <p className="mt-1.5 text-sm text-slate-500">
        Search, filter and sort to find what you need.
      </p>
    </div>
  );
}

function ProductsSkeleton() {
  return (
    <div className={gridClass}>
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-slate-100 bg-white"
        >
          <div className="aspect-square animate-pulse bg-slate-100" />
          <div className="space-y-3 p-4">
            <div className="h-4 w-3/4 animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

function Products() {
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromUrl || ""
  );
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  // Update category when it changes in the URL.
  useEffect(() => {
    setSelectedCategory(categoryFromUrl || "");
    setPage(1);
  }, [categoryFromUrl]);

  // Convert frontend sort values into backend sort values.
  const sortValue = {
    newest: "newest",
    "price-low": "price_asc",
    "price-high": "price_desc",
    "name-asc": "name_asc",
    "name-desc": "name_desc",
  }[sort];

  // Fetch products using server-side pagination and filters.
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: [
      "products",
      page,
      search.trim(),
      selectedCategory,
      minPrice,
      maxPrice,
      sort,
    ],
    queryFn: () =>
      getProducts({
        page,
        limit: 20,
        search: search.trim() || undefined,
        category: selectedCategory || undefined,
        minPrice: minPrice !== "" ? minPrice : undefined,
        maxPrice: maxPrice !== "" ? maxPrice : undefined,
        sort: sortValue,
      }),
    placeholderData: (previousData) => previousData,
  });

  const { data: categoriesData, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const categories =
    categoriesData?.data?.categories || categoriesData?.data || [];

  if (isLoading) {
    return (
      <div className="p-4 sm:p-6">
        <PageHeader />
        <div className="mb-6 h-32 animate-pulse rounded-2xl bg-slate-100 lg:h-36" />
        <ProductsSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 sm:p-6">
        <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-12 text-center">
          <p className="font-medium text-red-700">
            We couldn't load the products.
          </p>

          <p className="mt-1 text-sm text-red-600">
            Error: {error.message}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const products = data?.data?.products || [];
  const pagination = data?.data?.pagination;

  const totalProducts = pagination?.totalProducts ?? 0;
  const currentPage = pagination?.currentPage ?? page;
  const totalPages = pagination?.totalPages ?? 1;

  const handleClearFilters = () => {
    setSearch("");
    setSelectedCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setPage(1);
  };

  // Number shown on the mobile Filters button.
  const activeFilterCount = [
    selectedCategory !== "",
    minPrice !== "",
    maxPrice !== "",
    sort !== "newest",
  ].filter(Boolean).length;

  return (
    <div className="p-4 sm:p-6">
      <PageHeader />

      {/* Filter toolbar */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        {/* Search + mobile filter toggle */}
        <div className="flex items-center gap-3">
          <div className="relative min-w-0 flex-1">
            <Search
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search products..."
              aria-label="Search products"
              className={`${inputClass} pl-10`}
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((open) => !open)}
            aria-expanded={showFilters}
            aria-controls="product-filters"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 lg:hidden"
          >
            <SlidersHorizontal size={17} />

            <span className="hidden sm:inline">Filters</span>

            {activeFilterCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs font-semibold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Filters */}
        <div
          id="product-filters"
          className={`${showFilters ? "grid" : "hidden lg:grid"
            } mt-4 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12`}
        >
          {/* Category */}
          <div className="lg:col-span-3">
            <label htmlFor="filter-category" className={labelClass}>
              Category
            </label>

            <select
              id="filter-category"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setPage(1);
              }}
              className={inputClass}
            >
              <option value="">
                {categoriesLoading ? "Loading categories..." : "All Categories"}
              </option>

              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="lg:col-span-3">
            <label htmlFor="filter-sort" className={labelClass}>
              Sort by
            </label>

            <select
              id="filter-sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className={inputClass}
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>

          {/* Price range */}
          <div className="sm:col-span-2 lg:col-span-4">
            <span className={labelClass}>Price range (Rs.)</span>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                min="0"
                inputMode="numeric"
                value={minPrice}
                onChange={(e) => {
                  setMinPrice(e.target.value);
                  setPage(1);
                }}
                placeholder="Min price"
                aria-label="Minimum price"
                className={inputClass}
              />

              <input
                type="number"
                min="0"
                inputMode="numeric"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setPage(1);
                }}
                placeholder="Max price"
                aria-label="Maximum price"
                className={inputClass}
              />
            </div>
          </div>

          {/* Clear */}
          <div className="sm:col-span-2 lg:col-span-2 lg:self-end">
            <button
              type="button"
              onClick={handleClearFilters}
              className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Result count */}
      <p className="mb-5 text-sm text-slate-600">
        Showing{" "}
        <span className="font-semibold text-slate-900">
          {products.length}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-slate-900">
          {totalProducts}
        </span>{" "}
        {totalProducts === 1 ? "product" : "products"}
      </p>

      {/* Products */}
      {products.length === 0 ? (
        <div className="rounded-2xl bg-slate-50 px-6 py-16 text-center">
          <SearchX
            size={44}
            strokeWidth={1.25}
            className="mx-auto text-slate-300"
          />

          <p className="mt-4 text-lg font-semibold text-slate-800">
            No products found
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Try a different search, or clear the filters to see everything.
          </p>

          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className={gridClass}>
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setPage((current) => current - 1)}
                disabled={currentPage <= 1 || isFetching}
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm font-medium text-slate-600">
                Page {currentPage} of {totalPages}
              </span>

              <button
                type="button"
                onClick={() => setPage((current) => current + 1)}
                disabled={currentPage >= totalPages || isFetching}
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Products;
