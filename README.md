# ShopHub — E-Commerce Product Listing App

An Amazon-style product listing and detail application built with React, Vite, and React Router, powered by the [DummyJSON Products API](https://dummyjson.com/docs/products).

---

## Setup Instructions

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd ecommerce-app

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header/           # Sticky navigation bar with search
│   ├── ProductCard/      # Product grid card + skeleton loader
│   ├── FilterSidebar/    # Left-side filters panel
│   ├── Pagination/       # Page navigation controls
│   ├── StarRating/       # Star rating display
│   ├── ImageGallery/     # Product image viewer with thumbnails
│   └── Loader/           # Spinner component
├── pages/                # Route-level page components
│   ├── ProductListing/   # Main listing page with grid + filters
│   └── ProductDetail/    # Single product detail page
├── hooks/                # Custom React hooks
│   ├── useProducts.js    # Fetch + filter + paginate products
│   ├── useProductDetail.js  # Fetch single product
│   └── useCategories.js  # Fetch category list
├── services/
│   └── api.js            # Centralized API functions
├── styles/
│   └── index.css         # Global styles, CSS variables, animations
├── utils/
│   └── constants.js      # API base URL, page size
├── App.jsx               # Route definitions
└── main.jsx              # App entry point
```

Each component follows a **co-located pattern**: its `.jsx`, `.css`, and `index.js` barrel export live in the same folder.

---

## Assumptions

1. **Client-side filtering for price & brand** — The DummyJSON API does not support server-side price or brand filtering. Products are fetched in bulk (limit=100) and filtered on the client. Category and search use dedicated API endpoints.

2. **Single category selection** — Only one category can be active at a time (matching the API's `/products/category/{slug}` endpoint). Brand filtering supports multi-select.

3. **URL-based filter persistence** — Filter state is synced to URL search params (`?category=smartphones&q=iphone&page=2`). This means filters survive browser back/forward navigation and page refreshes.

4. **No external UI library** — As instructed, the app avoids heavy UI frameworks. All components are custom-built with plain CSS.

5. **8 products per page** — A reasonable default for a 4-column grid (2 rows).

---

## Architectural Decisions

### Separation of Concerns

- **`services/api.js`** — All API calls are isolated here. Components never call `fetch` directly. This makes it easy to swap the data source or add caching later.
- **`hooks/`** — Custom hooks encapsulate data-fetching logic and side effects, keeping page components focused on layout and user interaction.
- **`components/`** — Each component is self-contained with co-located styles. No component depends on page-level CSS.

### State Management

- **React built-in hooks only** (`useState`, `useEffect`, `useCallback`) — the app's state is simple enough that Context or Redux would be over-engineering.
- **URL as state** — Filter parameters are synced to `useSearchParams`, acting as a lightweight "store" that also gives us deep-linking and browser history for free.

### Filtering Strategy

| Filter    | Method       | Reason                                         |
| --------- | ------------ | ---------------------------------------------- |
| Category  | Server-side  | API has a dedicated endpoint                   |
| Search    | Server-side  | API has a `/search` endpoint                   |
| Price     | Client-side  | No API support; filtered after fetch           |
| Brand     | Client-side  | Brands are extracted from the response payload |

Filters combine — changing any filter resets pagination to page 1.

### Routing

- `/` — Product Listing Page
- `/product/:id` — Product Detail Page
- Browser back button returns to the listing with filters intact (via URL params).

---

## Improvements if Given More Time

1. **Debounced search** — Add a 300ms debounce to the search input to reduce unnecessary API calls while typing.

2. **Sort functionality** — Add sort options (price low→high, high→low, rating, newest) with a dropdown above the product grid.

3. **Responsive filter drawer** — On mobile, collapse the sidebar into a slide-out drawer with a "Filters" toggle button.

4. **Infinite scroll** — Replace pagination with infinite scroll for a more modern browsing experience.

5. **Wishlist / Cart** — Add local-state (or localStorage-backed) wishlist and cart functionality with a count badge in the header.

6. **Server-side rendering** — Migrate to Next.js or Remix for SEO and faster initial load.

7. **Unit & integration tests** — Add Jest + React Testing Library tests for hooks and key components; Cypress for end-to-end flows.

8. **Skeleton placeholders for detail page** — Show content-shaped skeletons on the detail page while loading, not just a spinner.

9. **Image zoom** — Add hover-to-zoom on the main product image on the detail page.

10. **Error retry** — Add a "Try Again" button on error states instead of requiring a manual page refresh.
