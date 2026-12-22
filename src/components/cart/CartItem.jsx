import { Trash2 } from "../../components/ui/icons";

import QuantitySelector from "../products/QuantitySelector";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

const CartItem = ({
  item,
  onQuantityChange,
  onRemove,
  disabled = false,
}) => {
  const product = item.product || {};

  const productId =
    typeof item.product === "string"
      ? item.product
      : product._id || item.productId;

  const image =
    product.images?.[0]?.url ||
    product.images?.[0] ||
    product.image ||
    item.productImage ||
    "";

  const name =
    product.name || item.productName || "Product";

  const price = Number(
    item.unitPrice ?? product.price ?? item.price ?? 0
  );

  const quantity = Number(item.quantity || 1);

  const stock = Number(product.stock ?? item.stock ?? 99);

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-300">
            Product
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-bold text-gray-900">{name}</h3>

        <p className="mt-1 text-sm text-gray-500">
          Store: {product.store?.name || item.store?.name || item.storeName || "GreenBasket Store"}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          {formatPrice(price)}
          {product.unit ? ` / ${product.unit}` : ""}
        </p>

        <p className="mt-2 text-sm font-bold text-brand-800">
          Subtotal: {formatPrice(price * quantity)}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <QuantitySelector
          quantity={quantity}
          onChange={(nextQuantity) =>
            onQuantityChange(productId, nextQuantity)
          }
          max={Math.max(stock, quantity)}
          disabled={disabled}
        />

        <button
          type="button"
          onClick={() => onRemove(productId)}
          disabled={disabled}
          className="inline-flex items-center gap-2 text-xs font-semibold text-red-600 transition hover:text-red-800 disabled:opacity-50"
        >
          <Trash2 size={15} />
          Remove
        </button>
      </div>
    </article>
  );
};

export default CartItem;
