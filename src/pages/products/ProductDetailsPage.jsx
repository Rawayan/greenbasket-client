
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ChevronRight,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Store,
  Truck,
} from "../../components/ui/icons";
import toast from "react-hot-toast";

import { getProductById, getProducts } from "../../services/product.service";
import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";

import {
  Badge,
  Button,
  Container,
  LoadingSpinner,
} from "../../components/ui";

import {
  ProductImageGallery,
  QuantitySelector,
  RelatedProducts,
} from "../../components/products";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

const extractProduct = (response) => {
  const payload = response?.data ?? response;
  return payload?.product ?? payload?.data?.product ?? payload ?? null;
};

const extractRelatedProducts = (response) => {
  const payload = response?.data ?? response;
  const list = payload?.products ?? payload?.data?.products ?? payload?.data;
  return Array.isArray(list) ? list : [];
};

const formatAddress = (address) => {
  if (!address) return "";
  if (typeof address === "string") return address;

  return [address.street, address.city, address.district, address.postalCode]
    .filter(Boolean)
    .join(", ");
};

const ProductDetailsPage = () => {
  const { productId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { isAuthenticated, user } = useAuth();
  const { addToCart, cartActionLoading, itemCount } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [relatedLoading, setRelatedLoading] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProductDetails = async () => {
      setLoading(true);
      setRelatedLoading(true);
      setError("");
      setProduct(null);
      setRelatedProducts([]);
      setQuantity(1);

      try {
        const response = await getProductById(productId);
        const productData = extractProduct(response);

        if (!productData || !productData._id) {
          throw new Error("Product information could not be loaded.");
        }

        if (!isMounted) return;
        setProduct(productData);

        const categoryId =
          productData.category?._id || productData.category;

        if (categoryId) {
          try {
            const relatedResponse = await getProducts({
              category: categoryId,
              limit: 5,
            });

            if (!isMounted) return;

            setRelatedProducts(
              extractRelatedProducts(relatedResponse)
                .filter((item) => item._id !== productData._id)
                .slice(0, 4)
            );
          } catch {
            if (isMounted) setRelatedProducts([]);
          }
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
        if (isMounted) {
          setLoading(false);
          setRelatedLoading(false);
        }
      }
    };

    fetchProductDetails();

    return () => {
      isMounted = false;
    };
  }, [productId]);

  const stock = Number(product?.stock ?? 0);
  const isAvailable =
    product?.isActive !== false &&
    product?.isAvailable !== false &&
    stock > 0;

  const price = Number(product?.price ?? 0);
  const compareAtPrice = Number(product?.compareAtPrice ?? 0);
  const hasDiscount = compareAtPrice > price && compareAtPrice > 0;

  const discountPercentage =
    Number(product?.discountPercentage) ||
    (hasDiscount
      ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
      : 0);

  const categoryName =
    product?.category?.name || product?.categoryName || "Grocery";

  const store = product?.store;
  const storeName = store?.name || product?.storeName || "GreenBasket Store";
  const storeAddress = formatAddress(store?.address);
  const storePhone = store?.contactPhone;

  const handleQuantityChange = (nextQuantity) => {
    const value = Math.max(1, Math.min(Number(nextQuantity), stock || 1));
    setQuantity(value);
  };

  const handleAddToCart = async () => {
    if (!product?._id) {
      toast.error("Product information is missing.");
      return;
    }

    if (!isAuthenticated) {
      navigate("/login", {
        state: { from: { pathname: location.pathname, search: location.search } },
      });
      return;
    }

    if (user?.role !== "customer") {
      toast.error("Only customers can add products to cart.");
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
        <LoadingSpinner size="large" label="Loading product details..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <Container className="py-20">
        <div className="mx-auto max-w-lg rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <Package size={28} />
          </div>

          <h2 className="text-xl font-bold text-gray-900">
            Product Not Found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {error || "The requested product could not be found."}
          </p>

          <Link to="/shop" className="mt-6 inline-block">
            <Button leftIcon={ArrowLeft}>Back to Shop</Button>
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <div className="min-h-screen bg-transparent py-8 sm:py-12">
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500"
        >
          <Link to="/" className="transition hover:text-brand-700">
            Home
          </Link>
          <ChevronRight size={15} className="text-gray-400" />
          <Link to="/shop" className="transition hover:text-brand-700">
            Shop
          </Link>
          <ChevronRight size={15} className="text-gray-400" />
          <span className="font-medium text-brand-800">
            {product.name}
          </span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 gap-8 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-10"
        >
          <div>
            <ProductImageGallery product={product} />
          </div>

          <div className="flex flex-col">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge variant="primary">{categoryName}</Badge>

              {discountPercentage > 0 && (
                <Badge variant="danger">
                  {discountPercentage}% OFF
                </Badge>
              )}

              <Badge variant={isAvailable ? "success" : "danger"}>
                {isAvailable ? "In Stock" : "Out of Stock"}
              </Badge>
            </div>

            <h1 className="font-display text-2xl font-semibold text-gray-900 sm:text-3xl">
              {product.name}
            </h1>

            {(product.brand || product.sku) && (
              <p className="mt-2 text-sm text-gray-500">
                {product.brand ? `Brand: ${product.brand}` : ""}
                {product.brand && product.sku ? " • " : ""}
                {product.sku ? `SKU: ${product.sku}` : ""}
              </p>
            )}

            <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
              {hasDiscount ? (
                <>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="text-sm font-medium text-gray-500">
                      Regular Price:
                    </span>
                    <span className="text-lg font-semibold text-gray-400 line-through">
                      {formatPrice(compareAtPrice)}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-baseline gap-3">
                    <span className="text-sm font-semibold text-brand-800">
                      Discounted Price:
                    </span>
                    <span className="text-3xl font-extrabold text-brand-700">
                      {formatPrice(price)}
                    </span>
                    <span className="rounded-md bg-red-100 px-2 py-1 text-xs font-bold text-red-700">
                      Save {discountPercentage}%
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-sm font-medium text-gray-500">
                    Regular Price:
                  </span>
                  <span className="text-3xl font-extrabold text-brand-700">
                    {formatPrice(price)}
                  </span>
                </div>
              )}

              <p className="mt-2 text-sm text-gray-600">
                Unit: <span className="font-semibold">{product.unit || "piece"}</span>
              </p>
            </div>

            <div className="mt-7 border-t border-gray-100 pt-6">
              <h2 className="mb-2 text-base font-bold text-gray-900">
                Product Description
              </h2>
              <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
                {product.description ||
                  "Fresh and quality grocery product from GreenBasket."}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl bg-gray-50 p-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-brand-100 p-2 text-brand-700">
                  <Package size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Stock Availability
                  </p>
                  <p
                    className={`mt-1 text-sm font-bold ${
                      isAvailable ? "text-brand-800" : "text-red-600"
                    }`}
                  >
                    {isAvailable
                      ? `${stock} ${product.unit || "items"} available`
                      : "Currently unavailable"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-full bg-brand-100 p-2 text-brand-700">
                  <Store size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Store
                  </p>
                  <p className="mt-1 truncate text-sm font-bold text-gray-900">
                    {storeName}
                  </p>
                </div>
              </div>

              {storeAddress && (
                <div className="flex items-start gap-3 sm:col-span-2">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-brand-700" />
                  <p className="text-sm text-gray-600">{storeAddress}</p>
                </div>
              )}

              {storePhone && (
                <div className="flex items-start gap-3 sm:col-span-2">
                  <Phone size={17} className="mt-0.5 shrink-0 text-brand-700" />
                  <p className="text-sm text-gray-600">{storePhone}</p>
                </div>
              )}
            </div>

            {isAvailable && (
              <div className="mt-7">
                <label className="mb-3 block text-sm font-bold text-gray-900">
                  Select Quantity
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  <QuantitySelector
                    quantity={quantity}
                    onChange={handleQuantityChange}
                    min={1}
                    max={stock}
                  />
                  <span className="text-sm text-gray-600">
                    Total:{" "}
                    <strong className="text-base text-gray-900">
                      {formatPrice(price * quantity)}
                    </strong>
                  </span>
                </div>
              </div>
            )}

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Button
                fullWidth
                size="lg"
                disabled={!isAvailable || addingToCart || cartActionLoading}
                loading={addingToCart || cartActionLoading}
                leftIcon={ShoppingCart}
                onClick={handleAddToCart}
              >
                {isAvailable ? "Add to Cart" : "Out of Stock"}
              </Button>

              {user?.role === "customer" && (
                <Link to="/cart" className="block">
                  <Button
                    fullWidth
                    size="lg"
                    variant="outline"
                    disabled={itemCount === 0}
                  >
                    View Cart ({itemCount})
                  </Button>
                </Link>
              )}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-gray-100 pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-brand-100 p-2 text-brand-700">
                  <Truck size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Fast Delivery
                  </p>
                  <p className="text-xs text-gray-500">
                    Delivered to your doorstep
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-full bg-brand-100 p-2 text-brand-700">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Quality Assured
                  </p>
                  <p className="text-xs text-gray-500">
                    Fresh and trusted products
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-900"
          >
            <ArrowLeft size={17} />
            Back to Shop
          </Link>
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
