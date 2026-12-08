import { Link } from "react-router";

function ThankYouPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold text-slate-900">
        Bedankt voor je bestelling
      </h1>
      <p className="mt-2 text-slate-600">
        Je oefenbestelling is bewaard in de database. Je winkelwagen is opnieuw
        leeg.
      </p>
      <div className="mt-6 flex items-center justify-center gap-4">
        <Link
          to="/bestellingen"
          className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Mijn bestellingen
        </Link>
        <Link
          to="/"
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          Verder winkelen
        </Link>
      </div>
    </div>
  );
}

export default ThankYouPage;
