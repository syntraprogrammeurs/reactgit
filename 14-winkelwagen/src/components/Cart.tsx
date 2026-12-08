import type { CartItem } from "../types/cart";
import { getTotalInCents } from "../utils/cartTotals";
import { formatPrice } from "../utils/formatPrice";
import CartItemRow from "./CartItemRow";

type CartProps = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
};

function Cart({ items, onChangeQuantity, onRemove }: CartProps) {
  const totalInCents = getTotalInCents(items);

  return (
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Winkelwagen</h2>

      {items.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">
          Je winkelwagen is nog leeg.
        </p>
      ) : (
        <>
          <ul className="mt-2 divide-y divide-slate-200">
            {items.map((item) => (
              <CartItemRow
                key={item.product.id}
                item={item}
                onChangeQuantity={onChangeQuantity}
                onRemove={onRemove}
              />
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
            <span className="text-sm font-medium text-slate-600">Totaal</span>
            <span className="text-lg font-bold text-indigo-600">
              {formatPrice(totalInCents)}
            </span>
          </div>
        </>
      )}
    </aside>
  );
}

export default Cart;
