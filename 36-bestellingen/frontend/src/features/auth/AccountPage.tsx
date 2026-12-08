import { Link } from "react-router";
import { useAuth } from "./useAuth";

function AccountPage() {
  const auth = useAuth();

  // Deze pagina staat achter ProtectedRoute, dus er is altijd een gebruiker.
  if (auth.user === null) {
    return null;
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Mijn account</h1>
      <dl className="grid grid-cols-[140px_1fr] gap-y-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-sm">
        <dt className="font-medium text-slate-500">Naam</dt>
        <dd className="text-slate-900">{auth.user.fullName}</dd>
        <dt className="font-medium text-slate-500">E-mailadres</dt>
        <dd className="text-slate-900">{auth.user.email}</dd>
        <dt className="font-medium text-slate-500">Rol</dt>
        <dd className="text-slate-900">
          {auth.user.role === "admin" ? "Beheerder" : "Klant"}
        </dd>
      </dl>

      <Link
        to="/bestellingen"
        className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline"
      >
        Mijn bestellingen bekijken
      </Link>

      {auth.user.role === "admin" && (
        <p className="mt-4 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-900">
          Je bent aangemeld als beheerder.{" "}
          <Link to="/beheer/producten" className="font-semibold underline">
            Naar het productbeheer
          </Link>
        </p>
      )}
    </div>
  );
}

export default AccountPage;
