import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Header() {
  const cart = useContext(CartContext);

  if (cart === null) {
    throw new Error("Geen CartProvider gevonden rond deze component.");
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <span className="text-xl font-extrabold tracking-tight text-slate-900">
          TECH<span className="text-indigo-600">STORE</span>
        </span>
        <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
          Winkelwagen
          <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
            {cart.totalQuantity}
          </span>
        </span>
      </div>
    </header>
  );
}

export default Header;
