import { Link } from "react-router-dom";
import "./Header.css";

export default function Header({ searchValue, onSearchChange }) {
  return (
    <header className="header">
      <Link to="/" className="header__logo">
        <svg
          width={22}
          height={22}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f59e0b"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1={3} y1={6} x2={21} y2={6} />
          <path d="M16 10a4 4 0 01-8 0" />
        </svg>
        <span className="header__brand">ShopHub</span>
      </Link>

      {onSearchChange && (
        <div className="header__search">
          <svg
            className="header__search-icon"
            width={16}
            height={16}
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
            className="header__search-input"
            placeholder="Search products..."
            value={searchValue || ""}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      )}

      <div className="header__icons">
        <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth={2}>
          <circle cx={9} cy={21} r={1} />
          <circle cx={20} cy={21} r={1} />
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
        </svg>
        <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth={2}>
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
          <circle cx={12} cy={7} r={4} />
        </svg>
      </div>
    </header>
  );
}
