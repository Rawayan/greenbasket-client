import ProductCard from "./ProductCard";
import LoadingSpinner from "../ui/LoadingSpinner";
import EmptyState from "../ui/EmptyState";

const ProductGrid = ({
  products = [],
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="flex min-h-72 items-center justify-center">
        <LoadingSpinner size="large" label="Loading products..." />
      </div>
    );
  }

  if (!products.length) {
    return (
      <EmptyState
        title="No products found"
        description="Try changing your search or filters to discover more groceries."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
