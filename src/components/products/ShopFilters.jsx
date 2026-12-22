import { SlidersHorizontal, X } from "../../components/ui/icons";

const ShopFilters = ({
  categories = [],
  stores = [],
  filters,
  onChange,
  onClear,
  onClose,
  mobile = false,
}) => {
  const update = (key, value) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <aside className="rounded-2xl border border-gray-100 bg-white p-5">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            size={18}
            className="text-brand-700"
          />
          <h2 className="font-bold text-gray-900">
            Filters
          </h2>
        </div>

        {mobile && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close filters"
          >
            <X size={19} />
          </button>
        )}
      </div>

      <div className="space-y-6">
        <section>
          <h3 className="mb-3 text-sm font-bold text-gray-800">
            Category
          </h3>

          <select
            value={filters.category || ""}
            onChange={(event) =>
              update("category", event.target.value)
            }
            className="min-h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-brand-600"
          >
            <option value="">All Categories</option>

            {categories.map((category) => (
              <option
                key={category._id}
                value={category._id}
              >
                {category.name}
              </option>
            ))}
          </select>
        </section>

        <section>
          <h3 className="mb-3 text-sm font-bold text-gray-800">
            Store
          </h3>

          <select
            value={filters.store || ""}
            onChange={(event) =>
              update("store", event.target.value)
            }
            className="min-h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-brand-600"
          >
            <option value="">All Stores</option>

            {stores.map((store) => (
              <option
                key={store._id}
                value={store._id}
              >
                {store.name}
              </option>
            ))}
          </select>
        </section>

        <section>
          <h3 className="mb-3 text-sm font-bold text-gray-800">
            Price Range (BDT)
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              min="0"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(event) =>
                update("minPrice", event.target.value)
              }
              className="min-h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-brand-600"
            />

            <input
              type="number"
              min="0"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(event) =>
                update("maxPrice", event.target.value)
              }
              className="min-h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-brand-600"
            />
          </div>
        </section>

        <section>
          <h3 className="mb-3 text-sm font-bold text-gray-800">
            Availability
          </h3>

          <div className="space-y-3">
            <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-600">
              <input
                type="radio"
                name="availability"
                checked={filters.availability === ""}
                onChange={() => update("availability", "")}
                className="accent-green-700"
              />
              All Products
            </label>

            <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-600">
              <input
                type="radio"
                name="availability"
                checked={filters.availability === "true"}
                onChange={() =>
                  update("availability", "true")
                }
                className="accent-green-700"
              />
              In Stock
            </label>

            <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-600">
              <input
                type="radio"
                name="availability"
                checked={filters.availability === "false"}
                onChange={() =>
                  update("availability", "false")
                }
                className="accent-green-700"
              />
              Out of Stock
            </label>
          </div>
        </section>

        <button
          type="button"
          onClick={onClear}
          className="w-full rounded-xl border border-brand-200 px-4 py-3 text-sm font-bold text-brand-800 transition hover:bg-brand-50"
        >
          Clear All Filters
        </button>
      </div>
    </aside>
  );
};

export default ShopFilters;
