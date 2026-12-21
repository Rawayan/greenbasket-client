
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingCart,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import toast from "react-hot-toast";

import { getProductById, getProducts } from "../../services/product.service";
import { useCart } from "../../contexts/CartContext";

import {
  Button,
  Container,
  LoadingSpinner,
  Badge,
} from "../../components/ui";

import {
  ProductImageGallery,
  QuantitySelector,
  RelatedProducts,
} from "../../components/products";

const ProductDetailsPage = () => {
  const { productId } = useParams();
  const { addToCart, cartActionLoading } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getProductById(productId);
        const productData =
          response?.data?.product ||
          response?.data?.data?.product ||
          response?.data?.data ||
          response?.data;

        if (!productData) {
          throw new Error("Product information could not be loaded.");
        }

        if (isMounted) {
          setProduct(productData);
          setQuantity(1);
        }

        const categoryId =
          productData.category?._id || productData.category;

        if (categoryId) {
          try {
            const relatedResponse = await getProducts({
              category: categoryId,
              limit: 5,
            });

            const relatedData =
              relatedResponse?.data?.products ||
              relatedResponse?.data?.data?.products ||
              relatedResponse?.data?.data ||
              [];

            if (isMounted) {
              setRelatedProducts(
                (Array.isArray(relatedData) ? relatedData : [])
                  .filter((item) => item._id !== productData._id)
                  .slice(0, 4)
              );
            }
          } catch {
            if (isMounted) setRelatedProducts([]);
          }
        } else if (isMounted) {
          setRelatedProducts([]);
        }
      } catch (fetchError) {
        if (isMounted) {
          setError(
            fetchError?.response?.data?.message ||
              fetchError.message ||
              "Failed to load product."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProductDetails();

    return () => {
      isMounted = false;
    };
  }, [productId]);

  const stock = Number(product?.stock ?? 0);
  const isAvailable =
    product?.isAvailable !== false && stock > 0;

  const price = Number(product?.price ?? 0);
  const compareAtPrice = Number(product?.compareAtPrice ?? 0);

  const discountPercentage =
    product?.discountPercentage ||
    (compareAtPrice > price && compareAtPrice > 0
      ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
      : 0);

  const formatPrice = (amount) =>
    new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: "BDT",
      maximumFractionDigits: 2,
    }).format(amount);

  const handleQuantityChange = (nextQuantity) => {
    const value = Math.max(1, Math.min(Number(nextQuantity), stock || 1));
    setQuantity(value);
  };

  const handleAddToCart = async () => {
    if (!product?._id) {
      toast.error("Product information is missing.");
      return;
    }

    if (!isAvailable) {
      toast.error("This product is currently unavailable.");
      return;
    }

    try {
      setAddingToCart(true);

      await addToCart(product._id, quantity);

      toast.success(`${product.name} added to cart!`);
    } catch (addError) {
      toast.error(
        addError?.response?.data?.message ||
          addError?.message ||
          "Could not add this product to your cart."
      );
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !product) {
    return (
      <Container className="py-20">
        <div className="mx-auto max-w-lg rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            Product Not Found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {error || "The requested product could not be found."}
          </p>

          <Link to="/shop" className="mt-6 inline-block">
            <Button>
              <ArrowLeft size={17} className="mr-2" />
              Back to Shop
            </Button>
          </Link>
        </div>
      </Container>
    );
  }

  const productImages =
    product.images?.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

  const categoryName =
    product.category?.name || product.categoryName || "Grocery";

  const storeName =
    product.store?.name || product.storeName || "GreenBasket Store";

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
      <Container>
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-emerald-600"
          >
            <ArrowLeft size={17} />
            Back to Shop
          </Link>
        </div>

        {/* Product Details */}
        <div className="grid grid-cols-1 gap-8 rounded-2xl bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-10">
          {/* Product Images */}
          <div>
            <ProductImageGallery images={productImages} />
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge>{categoryName}</Badge>

              {discountPercentage > 0 && (
                <Badge variant="success">
                  {discountPercentage}% OFF
                </Badge>
              )}

              <Badge variant={isAvailable ? "success" : "danger"}>
                {isAvailable ? "In Stock" : "Out of Stock"}
              </Badge>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              {product.name}
            </h1>

            {product.sku && (
              <p className="mt-2 text-sm text-gray-400">
                SKU: {product.sku}
              </p>
            )}

            {/* Price */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-emerald-600">
                {formatPrice(price)}
              </span>

              {compareAtPrice > price && (
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(compareAtPrice)}
                </span>
              )}

              {discountPercentage > 0 && (
                <span className="rounded-md bg-red-50 px-2 py-1 text-sm font-semibold text-red-600">
                  Save {discountPercentage}%
                </span>
              )}
            </div>

            {/* Unit */}
            {product.unit && (
              <p className="mt-2 text-sm text-gray-500">
                Price per {product.unit}
              </p>
            )}

            {/* Description */}
            <div className="mt-7 border-t border-gray-100 pt-6">
              <h2 className="mb-2 text-base font-semibold text-gray-900">
                Product Description
              </h2>

              <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
                {product.description ||
                  "Fresh and quality grocery product from GreenBasket."}
              </p>
            </div>

            {/* Stock */}
            <div className="mt-5 text-sm text-gray-600">
              <span className="font-medium text-gray-900">Availability:</span>{" "}
              {isAvailable
                ? `${stock} ${product.unit || "items"} available`
                : "Currently unavailable"}
            </div>

            {/* Store */}
            <div className="mt-2 text-sm text-gray-600">
              <span className="font-medium text-gray-900">Store:</span>{" "}
              {storeName}
            </div>

            {/* Quantity Selector */}
            <div className="mt-7">
              <label className="mb-3 block text-sm font-semibold text-gray-900">
                Select Quantity
              </label>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1 || !isAvailable}
                    className="p-3 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>

                  <span className="min-w-12 text-center text-sm font-semibold text-gray-900">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= stock || !isAvailable}
                    className="p-3 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <span className="text-sm text-gray-500">
                  Total:{" "}
                  <strong className="text-gray-900">
                    {formatPrice(price * quantity)}
                  </strong>
                </span>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-8">
              <Button
                block
                size="lg"
                disabled={
                  !isAvailable ||
                  addingToCart ||
                  cartActionLoading
                }
                loading={addingToCart || cartActionLoading}
                onClick={handleAddToCart}
              >
                <ShoppingCart size={19} className="mr-2" />
                {isAvailable ? "Add to Cart" : "Out of Stock"}
              </Button>
            </div>

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-gray-100 pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-emerald-50 p-2 text-emerald-600">
                  <Truck size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Fast Delivery
                  </p>
                  <p className="text-xs text-gray-500">
                    Delivered to your doorstep
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-full bg-emerald-50 p-2 text-emerald-600">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Quality Assured
                  </p>
                  <p className="text-xs text-gray-500">
                    Fresh and trusted products
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-14">
            <RelatedProducts products={relatedProducts} />
          </div>
        )}
      </Container>
    </div>
  );
};

export default ProductDetailsPage;

