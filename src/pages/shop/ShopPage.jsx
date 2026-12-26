import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { RefreshCw, ShoppingBag, X } from "../../components/ui/icons";
import toast from "react-hot-toast";

import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";
import Button from "../../components/ui/Button";

import ProductGrid from "../../components/products/ProductGrid";
import ShopFilters from "../../components/products/ShopFilters";
import ShopToolbar from "../../components/products/ShopToolbar";
import ProductPagination from "../../components/products/ProductPagination";

import { productService } from "../../services/product.service";

const initialFilters = {
  category: "",
  store: "",
  minPrice: "",
  maxPrice: "",
  availability: "",
};

const PAGE_SIZE = 12;

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category") || "";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stores, setStores] = useState([]);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sort, setSort] = useState("newest");

  const [filters, setFilters] = useState({
    ...initialFilters,
    category: categoryFromUrl,
  });

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, sort, filters]);

  useEffect(() => {
    setFilters((prev) => {
      if (prev.category === categoryFromUrl) return prev;
      return { ...prev, category: categoryFromUrl };
    });
  }, [categoryFromUrl]);

  useEffect(() => {
    let active = true;

    const loadOptions = async () => {
      try {
        const [categoryResult, storeResult] = await Promise.allSettled([
          productService.getCategories(),
          productService.getStores(),
        ]);

        if (!active) return;

        if (categoryResult.status === "fulfilled") {
          setCategories(
            categoryResult.value?.data?.categories || []
          );
        }

        if (storeResult.status === "fulfilled") {
          setStores(
            storeResult.value?.data?.stores || []
          );
        }
      } catch {
        // Filter options are optional; product listing can still load.
      }
    };

    loadOptions();

    return () => {
      active = false;
    };
  }, []);

  const queryParams = useMemo(() => {
    const params = {
      page,
      limit: PAGE_SIZE,
      sort,
    };

    if (debouncedSearch) {
      params.search = debouncedSearch;
    }

    if (filters.category) {
      params.category = filters.category;
    }

    if (filters.store) {
      params.store = filters.store;
    }

    if (filters.minPrice !== "") {
      params.minPrice = filters.minPrice;
    }

    if (filters.maxPrice !== "") {
      params.maxPrice = filters.maxPrice;
    }

    if (filters.availability !== "") {
      params.availability = filters.availability;
    }

    return params;
  }, [page, sort, debouncedSearch, filters]);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await productService.getProducts(queryParams);

      const data = result?.data || {};

      const nextProducts = Array.isArray(data.products)
        ? data.products
        : [];

      const pagination = data.pagination || data.meta || {};

      setProducts(nextProducts);

      const nextTotal = Number(
        pagination.total ??
        pagination.totalProducts ??
        data.total ??
        nextProducts.length
      );

      const nextTotalPages = Number(
        pagination.totalPages ??
        data.totalPages ??
        Math.max(1, Math.ceil(nextTotal / PAGE_SIZE))
      );

      setTotal(nextTotal);
      setTotalPages(Math.max(1, nextTotalPages));
    } catch (requestError) {
      setProducts([]);
      setTotal(0);
      setTotalPages(1);

      setError(
        requestError.response?.data?.message ||
          requestError.message ||
          "Unable to load products."
      );
    } finally {
      setLoading(false);
    }
  }, [queryParams]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleFilterChange = (nextFilters) => {
    if (
      nextFilters.minPrice !== "" &&
      Number(nextFilters.minPrice) < 0
    ) {
      toast.error("Minimum price cannot be negative.");
      return;
    }

    if (
      nextFilters.maxPrice !== "" &&
      Number(nextFilters.maxPrice) < 0
    ) {
      toast.error("Maximum price cannot be negative.");
      return;
    }

    if (
      nextFilters.minPrice !== "" &&
      nextFilters.maxPrice !== "" &&
      Number(nextFilters.minPrice) > Number(nextFilters.maxPrice)
    ) {
      toast.error("Minimum price cannot exceed maximum price.");
      return;
    }

    setFilters(nextFilters);

    if (nextFilters.category !== categoryFromUrl) {
      const nextParams = new URLSearchParams(searchParams);
      if (nextFilters.category) {
        nextParams.set("category", nextFilters.category);
      } else {
        nextParams.delete("category");
      }
      setSearchParams(nextParams);
    }
  };

  const clearFilters = () => {
    setFilters(initialFilters);
    setSearch("");
    setSort("newest");
    setPage(1);

    if (searchParams.has("category")) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("category");
      setSearchParams(nextParams);
    }
  };

  const changePage = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages) return;

    setPage(nextPage);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-transparent py-10 sm:py-14">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="mb-9 rounded-3xl bg-gradient-to-r from-brand-900 to-brand-700 px-6 py-10 text-white sm:px-10">
            <div className="flex items-center gap-2 text-sm font-semibold text-green-100">
              <ShoppingBag size={17} />
              GREENBASKET MARKETPLACE
            </div>

            <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
              Shop Fresh & Quality Groceries
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-green-50 sm:text-base">
              Discover fresh fruits, vegetables, daily essentials
              and more. Find what you need at great prices.
            </p>
          </div>

          <SectionHeading
            eyebrow="EXPLORE OUR COLLECTION"
            title="All Products"
            description="Browse our products and find your everyday essentials."
          />

          <div className="mt-7">
            <ShopToolbar
              search={search}
              onSearchChange={setSearch}
              sort={sort}
              onSortChange={setSort}
              total={total}
              onOpenFilters={() => setMobileFiltersOpen(true)}
            />
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[260px_minmax(0,1fr)]">
            <div className="hidden lg:block">
              <div className="sticky top-24">
                <ShopFilters
                  categories={categories}
                  stores={stores}
                  filters={filters}
                  onChange={handleFilterChange}
                  onClear={clearFilters}
                />
              </div>
            </div>

            <div className="min-w-0">
              {error ? (
                <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
                  <h2 className="text-lg font-bold text-gray-900">
                    Could not load products
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    {error}
                  </p>

                  <Button
                    className="mt-5"
                    onClick={loadProducts}
                    leftIcon={RefreshCw}
                  >
                    Try Again
                  </Button>
                </div>
              ) : (
                <>
                  <ProductGrid
                    products={products}
                    loading={loading}
                  />

                  {!loading && products.length > 0 && (
                    <ProductPagination
                      page={page}
                      totalPages={totalPages}
                      onPageChange={changePage}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </motion.div>
      </Container>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close filter overlay"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          <div className="absolute inset-y-0 right-0 w-full max-w-sm overflow-y-auto bg-gray-50 p-4 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-gray-900">
                Product Filters
              </h2>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-200"
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>

            <ShopFilters
              categories={categories}
              stores={stores}
              filters={filters}
              onChange={handleFilterChange}
              onClear={clearFilters}
              onClose={() => setMobileFiltersOpen(false)}
              mobile
            />

            <Button
              fullWidth
              className="mt-4"
              onClick={() => setMobileFiltersOpen(false)}
            >
              Apply Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopPage;
