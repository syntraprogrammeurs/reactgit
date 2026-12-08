import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";
import CartItemRow from "./CartItemRow";

function Cart() {
  const cart = useContext(CartContext);

  if (cart === null) {
    throw new Error("Geen CartProvider gevonden rond deze component.");
  }

  return (
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Winkelwagen</h2>

      {cart.items.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">
          Je winkelwagen is nog leeg.
        </p>
      ) : (
        <>
          <ul className="mt-2 divide-y divide-slate-200">
            {cart.items.map((item) => (
              <CartItemRow
                key={item.product.id}
                item={item}
                onChangeQuantity={cart.changeQuantity}
                onRemove={cart.removeFromCart}
              />
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
            <span className="text-sm font-medium text-slate-600">Totaal</span>
            <span className="text-lg font-bold text-indigo-600">
              {formatPrice(cart.totalInCents)}
            </span>
          </div>
        </>
      )}
    </aside>
  );
}

export default Cart;
