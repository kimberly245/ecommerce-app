import { useState, useEffect } from "react";
import { fetchCategories } from "../services/api";

/**
 * Fetches product categories on mount.
 * @returns {{ categories: Array, loading: boolean }}
 */
export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading };
}
