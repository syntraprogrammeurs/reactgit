import { Link, NavLink } from "react-router";
import { useAuth } from "../features/auth/useAuth";
import { useCart } from "../features/cart/useCart";

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return isActive
    ? "text-sm font-semibold text-indigo-600"
    : "text-sm font-medium text-slate-600 hover:text-slate-900";
}

function Header() {
  const cart = useCart();
  const auth = useAuth();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="text-xl font-extrabold tracking-tight text-slate-900"
        >
          TECH<span className="text-indigo-600">STORE</span>
        </Link>
        <nav className="flex items-center gap-6" aria-label="Hoofdnavigatie">
          <NavLink to="/" end className={navLinkClass}>
            Producten
          </NavLink>
          <NavLink to="/winkelwagen" className={navLinkClass}>
            Winkelwagen
            <span className="ml-2 rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
              {cart.totalQuantity}
            </span>
          </NavLink>
          {auth.user === null ? (
            <NavLink to="/aanmelden" className={navLinkClass}>
              Aanmelden
            </NavLink>
          ) : (
            <>
              {auth.user.role === "admin" && (
                <NavLink to="/beheer/producten" className={navLinkClass}>
                  Beheer
                </NavLink>
              )}
              <NavLink to="/account" className={navLinkClass}>
                {auth.user.fullName}
              </NavLink>
              <button
                type="button"
                onClick={auth.logout}
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Afmelden
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
