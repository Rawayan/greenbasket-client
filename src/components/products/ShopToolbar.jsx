import { Search, SlidersHorizontal } from "../../components/ui/icons";

const ShopToolbar = ({
  search,
  onSearchChange,
  sort,
  onSortChange,
  total,
  onOpenFilters,
}) => {
  return (
    <div className="mb-6 flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="search"
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search groceries, fruits, vegetables..."
            className="min-h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100"
          />
        </div>

        <button
          type="button"
          onClick={onOpenFilters}
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 lg:hidden"
        >
          <SlidersHorizontal size={17} />
          Filters
        </button>

        <select
          value={sort}
          onChange={(event) =>
            onSortChange(event.target.value)
          }
          className="min-h-12 rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 outline-none focus:border-brand-600"
          aria-label="Sort products"
        >
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="name_asc">Name: A to Z</option>
          <option value="name_desc">Name: Z to A</option>
        </select>
      </div>

      <p className="text-sm text-gray-500">
        Showing{" "}
        <span className="font-bold text-gray-800">
          {total}
        </span>{" "}
        products
      </p>
    </div>
  );
};

export default ShopToolbar;
