import { Link } from "react-router";
import Cart from "../components/Cart";

function CartPage() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        Jouw winkelwagen
      </h1>
      <Cart />
      <Link
        to="/"
        className="mt-6 inline-block text-sm font-medium text-indigo-600 hover:underline"
      >
        Verder winkelen
      </Link>
    </div>
  );
}

export default CartPage;
