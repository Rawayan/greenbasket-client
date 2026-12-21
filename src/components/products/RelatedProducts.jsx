import { Link } from "react-router-dom";

import ProductGrid from "./ProductGrid";
import SectionHeading from "../ui/SectionHeading";

const RelatedProducts = ({
  products = [],
  loading = false,
}) => {
  if (!loading && products.length === 0) {
    return null;
  }

  return (
    <section className="mt-16">
      <SectionHeading
        eyebrow="YOU MAY ALSO LIKE"
        title="Related Products"
        description="Discover more products from our grocery collection."
      />

      <div className="mt-7">
        <ProductGrid
          products={products.slice(0, 4)}
          loading={loading}
        />
      </div>

      <div className="mt-7 text-center">
        <Link
          to="/shop"
          className="font-bold text-brand-700 hover:text-brand-900"
        >
          Explore All Products →
        </Link>
      </div>
    </section>
  );
};

export default RelatedProducts;
