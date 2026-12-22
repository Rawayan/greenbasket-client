import { Minus, Plus } from "../../components/ui/icons";

const QuantitySelector = ({
  quantity,
  onChange,
  max = 99,
  min = 1,
  disabled = false,
}) => {
  const decrease = () => {
    if (quantity > min) {
      onChange(quantity - 1);
    }
  };

  const increase = () => {
    if (quantity < max) {
      onChange(quantity + 1);
    }
  };

  return (
    <div className="inline-flex items-center overflow-hidden rounded-xl border border-gray-200">
      <button
        type="button"
        onClick={decrease}
        disabled={disabled || quantity <= min}
        className="flex h-12 w-12 items-center justify-center text-gray-600 transition hover:bg-gray-100 disabled:opacity-40"
        aria-label="Decrease quantity"
      >
        <Minus size={17} />
      </button>

      <span className="flex h-12 min-w-12 items-center justify-center border-x border-gray-200 text-sm font-bold text-gray-900">
        {quantity}
      </span>

      <button
        type="button"
        onClick={increase}
        disabled={disabled || quantity >= max}
        className="flex h-12 w-12 items-center justify-center text-gray-600 transition hover:bg-gray-100 disabled:opacity-40"
        aria-label="Increase quantity"
      >
        <Plus size={17} />
      </button>
    </div>
  );
};

export default QuantitySelector;
