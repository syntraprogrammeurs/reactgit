import { Link } from "react-router";

function ThankYouPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold text-slate-900">
        Bedankt voor je bestelling
      </h1>
      <p className="mt-2 text-slate-600">
        Je oefenbestelling is geplaatst. Je winkelwagen is opnieuw leeg.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Verder winkelen
      </Link>
    </div>
  );
}

export default ThankYouPage;
