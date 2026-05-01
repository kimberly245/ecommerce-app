import { useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { useProducts, useCategories } from "../../hooks";
import Header from "../../components/Header";
import FilterSidebar from "../../components/FilterSidebar";
import ProductCard from "../../components/ProductCard";
import ProductSkeleton from "../../components/ProductCard/ProductSkeleton";
import Pagination from "../../components/Pagination";
import { PRODUCTS_PER_PAGE } from "../../utils/constants";
import "./ProductListing.css";

// ── Default filter state ──
const DEFAULT_FILTERS = {
  category: "",
  search: "",
  minPrice: "",
  maxPrice: "",
  brands: [],
};

export default function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial state from URL params so filters survive navigation
  const [filters, setFilters] = useState(() => ({
    category: searchParams.get("category") || "",
    search: searchParams.get("q") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    brands: searchParams.get("brands")
      ? searchParams.get("brands").split(",")
      : [],
  }));

  const [page, setPage] = useState(() => {
    const p = parseInt(searchParams.get("page"), 10);
    return p > 0 ? p : 1;
  });

  const { categories } = useCategories();
  const { products, totalProducts, allBrands, loading, error } = useProducts(
    filters,
    page
  );

  // ── Sync URL params ──
  const syncParams = useCallback(
    (newFilters, newPage) => {
      const params = {};
      if (newFilters.category) params.category = newFilters.category;
      if (newFilters.search) params.q = newFilters.search;
      if (newFilters.minPrice) params.minPrice = newFilters.minPrice;
      if (newFilters.maxPrice) params.maxPrice = newFilters.maxPrice;
      if (newFilters.brands?.length)
        params.brands = newFilters.brands.join(",");
      if (newPage > 1) params.page = String(newPage);
      setSearchParams(params, { replace: true });
    },
    [setSearchParams]
  );

  const handleFilterChange = useCallback(
    (update) => {
      setFilters((prev) => {
        const next = { ...prev, ...update };
        syncParams(next, 1);
        return next;
      });
      setPage(1);
    },
    [syncParams]
  );

  const handleResetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const handlePageChange = useCallback(
    (p) => {
      setPage(p);
      syncParams(filters, p);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [filters, syncParams]
  );

  const handleHeaderSearch = useCallback(
    (value) => {
      handleFilterChange({ search: value });
    },
    [handleFilterChange]
  );

  const totalPages = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);
  const activeFilterCount = [
    filters.category,
    filters.search,
    filters.minPrice,
    filters.maxPrice,
    ...(filters.brands || []),
  ].filter(Boolean).length;

  return (
    <>
      <Header searchValue={filters.search} onSearchChange={handleHeaderSearch} />

      <main className="listing-main">
        <div className="listing-layout">
          <FilterSidebar
            categories={categories}
            brands={allBrands}
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          <div className="listing-content">
            {/* Results header */}
            <div className="listing-content__header">
              <span className="listing-content__count">
                {loading
                  ? "Loading..."
                  : `${totalProducts} product${totalProducts !== 1 ? "s" : ""} found`}
              </span>
              {activeFilterCount > 0 && (
                <span className="listing-content__filter-badge">
                  {activeFilterCount} filter
                  {activeFilterCount !== 1 ? "s" : ""} active
                </span>
              )}
            </div>

            {/* Error state */}
            {error && (
              <div className="listing-error">Something went wrong: {error}</div>
            )}

            {/* Product grid */}
            {loading ? (
              <div className="product-grid">
                {Array.from({ length: PRODUCTS_PER_PAGE }).map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="listing-empty">
                <svg
                  width={48}
                  height={48}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <circle cx={11} cy={11} r={8} />
                  <path d="M21 21l-4.35-4.35" />
                  <path d="M8 11h6" />
                </svg>
                <div className="listing-empty__title">No products found</div>
                <div className="listing-empty__subtitle">
                  Try adjusting your filters
                </div>
              </div>
            ) : (
              <div className="product-grid product-grid--animate">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </main>
    </>
  );
}
