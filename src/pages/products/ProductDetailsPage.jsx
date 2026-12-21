import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Package,
  ShoppingCart,
  Store,
  Truck,
} from "lucide-react";
import toast from "react-hot-toast";

import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import EmptyState from "../../components/ui/EmptyState";

import ProductImageGallery from "../../components/products/ProductImageGallery";
import QuantitySelector from "../../components/products/QuantitySelector";
import RelatedProducts from "../../components/products/RelatedProducts";

import { productService } from "../../services/product.service";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

const normalizeProduct = (result) => {
  const data = result?.data || result;

  return data?.product || data?.data || data;
};

const ProductDetailsPage = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [relatedLoading, setRelatedLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadProduct = async () => {
      setLoading(true);
      setError("");
      setProduct(null);
      setQuantity(1);

      try {
        const result = await productService.getProductById(id);
        const nextProduct = normalizeProduct(result);

        if (!nextProduct || !nextProduct._id) {
          throw new Error("Product information was not found.");
        }

        if (!active) return;

        setProduct(nextProduct);

        setRelatedLoading(true);

        try {
          const relatedResult = await productService.getProducts({
            category:
              nextProduct.category?._id ||
              nextProduct.category ||
              "",
            limit: 5,
            page: 1,
          });

          const data = relatedResult?.data || {};
          const items = Array.isArray(data.products)
            ? data.products
            : [];

          if (active) {
            setRelatedProducts(
              items.filter((item) => item._id !== nextProduct._id)
            );
          }
        } catch {
          if (active) setRelatedProducts([]);
        } finally {
          if (active) setRelatedLoading(false);
        }
      } catch (requestError) {
        if (!active) return;

        setError(
          requestError.response?.data?.message ||
            requestError.message ||
            "Unable to load product details."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProduct();

    return () => {
      active = false;
    };
  }, [id]);

  const stock = Number(product?.stock ?? 0);

  const available =
    product?.isAvailable !== false && stock > 0;

  const discountPercentage = useMemo(() => {
    if (!product) return 0;

    if (Number(product.discountPercentage) > 0) {
      return Number(product.discountPercentage);
    }

    const regularPrice = Number(
      product.compareAtPrice || product.price || 0
    );

    const currentPrice = Number(product.price || 0);

    if (regularPrice <= currentPrice || regularPrice <= 0) {
      return 0;
    }

    return Math.round(
      ((regularPrice - currentPrice) / regularPrice) * 100
    );
  }, [product]);

  const handleAddToCart = () => {
    if (!available) {
      toast.error("This product is currently unavailable.");
      return;
    }

    /*
      Cart API integration will be connected in STEP 21.
      Do not simulate a successful cart update here.
    */
    toast("Cart integration will be connected in STEP 21.");
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner
          size="large"
          label="Loading product details..."
        />
      </div>
    );
  }

  if (error || !product) {
    return (
      <Container>
        <div className="py-16">
          <EmptyState
            title="Product not found"
            description={
              error ||
              "This product may have been removed or is no longer available."
            }
            action={
              <Link
                to="/shop"
                className="inline-flex rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-white hover:bg-brand-800"
              >
                Back to Shop
              </Link>
            }
          />
        </div>
      </Container>
    );
  }

  const categoryName =
    product.category?.name ||
    product.categoryName ||
    "Grocery";

  const storeName =
    product.store?.name || "GreenBasket Store";

  const unit =
    product.unit || product.measurementUnit || "unit";

  const description =
    product.description ||
    "Fresh and quality grocery product, carefully selected for your everyday needs.";

  const regularPrice = Number(
    product.compareAtPrice || product.price || 0
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10 sm:py-14">
      <Container>
        <Link
          to="/shop"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-brand-700"
        >
          <ArrowLeft size={17} />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-2 lg:gap-14">
          <ProductImageGallery product={product} />

          <div className="rounded-3xl border border-gray-100 bg-white p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge variant="primary">
                {categoryName}
              </Badge>

              <Badge variant={available ? "success" : "danger"}>
                {available ? "In Stock" : "Out of Stock"}
              </Badge>

              {discountPercentage > 0 && (
                <Badge variant="danger">
                  {discountPercentage}% OFF
                </Badge>
              )}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              {product.name}
            </h1>

            {product.sku && (
              <p className="mt-2 text-xs text-gray-400">
                SKU: {product.sku}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-extrabold text-brand-800">
                {formatPrice(product.price)}
              </span>

              {regularPrice > Number(product.price) && (
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(regularPrice)}
                </span>
              )}

              <span className="text-sm text-gray-500">
                / {unit}
              </span>
            </div>

            <div className="my-7 h-px bg-gray-100" />

            <section>
              <h2 className="mb-2 text-sm font-bold text-gray-900">
                Product Description
              </h2>

              <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
                {description}
              </p>
            </section>

            <div className="my-7 h-px bg-gray-100" />

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Store
                  size={19}
                  className="text-brand-700"
                />

                <div>
                  <p className="text-xs text-gray-400">
                    Available From
                  </p>

                  <p className="font-semibold text-gray-800">
                    {storeName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Package
                  size={19}
                  className="text-brand-700"
                />

                <div>
                  <p className="text-xs text-gray-400">
                    Stock Availability
                  </p>

                  <p className="font-semibold text-gray-800">
                    {available
                      ? `${stock} ${unit} available`
                      : "Currently unavailable"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Truck
                  size={19}
                  className="text-brand-700"
                />

                <div>
                  <p className="text-xs text-gray-400">
                    Delivery
                  </p>

                  <p className="font-semibold text-gray-800">
                    Home delivery available
                  </p>
                </div>
              </div>
            </div>

            <div className="my-7 h-px bg-gray-100" />

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-bold text-gray-800">
                  Select Quantity
                </p>

                <QuantitySelector
                  quantity={quantity}
                  onChange={setQuantity}
                  max={Math.max(stock, 1)}
                  disabled={!available}
                />
              </div>

              <div className="text-right">
                <p className="text-xs text-gray-400">
                  Subtotal
                </p>

                <p className="text-xl font-extrabold text-gray-900">
                  {formatPrice(
                    Number(product.price || 0) * quantity
                  )}
                </p>
              </div>
            </div>

            <Button
              fullWidth
              size="lg"
              className="mt-7"
              leftIcon={ShoppingCart}
              disabled={!available}
              onClick={handleAddToCart}
            >
              {available ? "Add to Cart" : "Out of Stock"}
            </Button>

            <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-gray-500">
              <CheckCircle2
                size={15}
                className="text-brand-700"
              />
              Quality groceries from trusted stores
            </p>
          </div>
        </div>

        <RelatedProducts
          products={relatedProducts}
          loading={relatedLoading}
        />
      </Container>
    </div>
  );
};

export default ProductDetailsPage;