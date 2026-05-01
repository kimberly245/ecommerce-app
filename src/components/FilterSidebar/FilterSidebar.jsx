import { useState, useEffect } from "react";
import "./FilterSidebar.css";

export default function FilterSidebar({
  categories,
  brands,
  filters,
  onFilterChange,
  onReset,
}) {
  const [minPrice, setMinPrice] = useState(filters.minPrice || "");
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice || "");

  // Sync local price inputs when filters are cleared externally
  useEffect(() => {
    setMinPrice(filters.minPrice || "");
    setMaxPrice(filters.maxPrice || "");
  }, [filters.minPrice, filters.maxPrice]);

  const handleApplyPrice = () => {
    onFilterChange({ minPrice: minPrice, maxPrice: maxPrice });
  };

  const handleBrandToggle = (brand) => {
    const current = filters.brands || [];
    const updated = current.includes(brand)
      ? current.filter((b) => b !== brand)
      : [...current, brand];
    onFilterChange({ brands: updated });
  };

  return (
    <aside className="filter-sidebar">
      <div className="filter-sidebar__inner">
        {/* Header */}
        <div className="filter-sidebar__header">
          <span className="filter-sidebar__title">Filters</span>
          <button className="filter-sidebar__clear" onClick={onReset}>
            Clear all
          </button>
        </div>

        {/* Search */}
        <div className="filter-section">
          <label className="filter-section__label">Search</label>
          <div className="filter-search-wrap">
            <svg
              className="filter-search-wrap__icon"
              width={14}
              height={14}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <circle cx={11} cy={11} r={8} />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              className="filter-input filter-input--with-icon"
              placeholder="Search products..."
              value={filters.search || ""}
              onChange={(e) => onFilterChange({ search: e.target.value })}
            />
          </div>
        </div>

        {/* Categories */}
        <div className="filter-section">
          <label className="filter-section__label">Category</label>
          <div className="filter-section__list">
            {categories.map((cat) => {
              const slug = typeof cat === "string" ? cat : cat.slug;
              const name = typeof cat === "string" ? cat : cat.name;
              const isActive = filters.category === slug;
              return (
                <label
                  key={slug}
                  className={`filter-checkbox ${isActive ? "filter-checkbox--active" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={() =>
                      onFilterChange({ category: isActive ? "" : slug })
                    }
                  />
                  <span className="filter-checkbox__text">
                    {name.replace(/-/g, " ")}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Price Range */}
        <div className="filter-section">
          <label className="filter-section__label">Price Range</label>
          <div className="filter-price-row">
            <input
              type="number"
              className="filter-input"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <input
              type="number"
              className="filter-input"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
          <button className="filter-apply-btn" onClick={handleApplyPrice}>
            Apply
          </button>
        </div>

        {/* Brands */}
        {brands.length > 0 && (
          <div className="filter-section">
            <label className="filter-section__label">Brand</label>
            <div className="filter-section__list">
              {brands.map((brand) => {
                const isActive = (filters.brands || []).includes(brand);
                return (
                  <label
                    key={brand}
                    className={`filter-checkbox ${isActive ? "filter-checkbox--active" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={() => handleBrandToggle(brand)}
                    />
                    <span className="filter-checkbox__text">{brand}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
