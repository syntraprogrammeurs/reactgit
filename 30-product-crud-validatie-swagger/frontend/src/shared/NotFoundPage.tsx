import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold text-slate-900">
        Deze pagina bestaat niet
      </h1>
      <p className="mt-2 text-slate-600">
        Controleer het adres of ga terug naar de producten.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Naar de producten
      </Link>
    </div>
  );
}

export default NotFoundPage;
