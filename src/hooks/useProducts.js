import { useState, useEffect, useCallback } from "react";
import { fetchProducts } from "../services/api";
import { PRODUCTS_PER_PAGE } from "../utils/constants";

/**
 * Custom hook that manages product fetching, client-side filtering,
 * brand extraction, and pagination.
 *
 * @param {Object} filters - { category, search, minPrice, maxPrice, brands[] }
 * @param {number} page    - current page (1-based)
 * @returns {{ products, totalProducts, allBrands, loading, error }}
 */
export function useProducts(filters, page) {
  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [allBrands, setAllBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchProducts({ search: filters.search, category: filters.category })
      .then((data) => {
        if (cancelled) return;

        let items = data.products || [];

        // ── Extract brands before further filtering ──
        const brands = [
          ...new Set(items.map((p) => p.brand).filter(Boolean)),
        ].sort();
        setAllBrands(brands);

        // ── Client-side price filter ──
        if (filters.minPrice) {
          items = items.filter((p) => p.price >= Number(filters.minPrice));
        }
        if (filters.maxPrice) {
          items = items.filter((p) => p.price <= Number(filters.maxPrice));
        }

        // ── Client-side brand filter ──
        if (filters.brands?.length > 0) {
          items = items.filter((p) => filters.brands.includes(p.brand));
        }

        setTotalProducts(items.length);

        // ── Paginate ──
        const start = (page - 1) * PRODUCTS_PER_PAGE;
        setProducts(items.slice(start, start + PRODUCTS_PER_PAGE));
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [
    filters.category,
    filters.search,
    filters.minPrice,
    filters.maxPrice,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    JSON.stringify(filters.brands),
    page,
  ]);

  return { products, totalProducts, allBrands, loading, error };
}
