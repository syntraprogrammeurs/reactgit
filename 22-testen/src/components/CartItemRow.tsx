import type { CartItem } from "../types/cart";
import { formatPrice } from "../utils/formatPrice";

type CartItemRowProps = {
  item: CartItem;
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
};

function CartItemRow({ item, onChangeQuantity, onRemove }: CartItemRowProps) {
  const { product, quantity } = item;

  return (
    <li className="flex flex-col gap-2 py-3">
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm font-medium text-slate-900">
          {product.name}
        </span>
        <span className="text-sm font-semibold text-slate-900">
          {formatPrice(product.priceInCents * quantity)}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeQuantity(product.id, quantity - 1)}
            disabled={quantity === 1}
            aria-label={`Eén ${product.name} minder`}
            className="h-8 w-8 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            -
          </button>
          <span className="w-6 text-center text-sm font-semibold">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => onChangeQuantity(product.id, quantity + 1)}
            disabled={quantity === product.stock}
            aria-label={`Eén ${product.name} meer`}
            className="h-8 w-8 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={() => onRemove(product.id)}
          className="text-sm font-medium text-red-600 hover:underline"
        >
          Verwijderen
        </button>
      </div>
    </li>
  );
}

export default CartItemRow;
