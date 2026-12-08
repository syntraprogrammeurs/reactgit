import { useState } from "react";
import { Link } from "react-router";
import ErrorState from "../../shared/ErrorState";
import LoadingState from "../../shared/LoadingState";
import { formatPrice } from "../../shared/formatPrice";
import { useNotifications } from "../../shared/notifications/useNotifications";
import type { Product } from "../products/types";
import { useProducts } from "../products/useProducts";
import { useDeleteProduct } from "./useProductMutations";

function AdminProductsPage() {
  const productsQuery = useProducts();
  const deleteMutation = useDeleteProduct();
  const { notify } = useNotifications();
  const [confirmingId, setConfirmingId] = useState<number | null>(null);

  function handleDelete(product: Product) {
    setConfirmingId(null);
    deleteMutation.mutate(product.id, {
      onSuccess: () => notify("success", `${product.name} is verwijderd.`),
      onError: (error) => notify("error", error.message),
    });
  }

  if (productsQuery.isPending) {
    return <LoadingState label="Producten laden..." />;
  }

  if (productsQuery.isError) {
    return (
      <ErrorState
        message={productsQuery.error.message}
        onRetry={() => productsQuery.refetch()}
      />
    );
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Producten beheren</h1>
        <Link
          to="/beheer/producten/nieuw"
          className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Nieuw product
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th scope="col" className="px-4 py-3">Naam</th>
              <th scope="col" className="px-4 py-3">Categorie</th>
              <th scope="col" className="px-4 py-3 text-right">Prijs</th>
              <th scope="col" className="px-4 py-3 text-right">Voorraad</th>
              <th scope="col" className="px-4 py-3 text-right">Acties</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {productsQuery.data.map((product) => (
              <tr key={product.id}>
                <td className="px-4 py-3 font-medium text-slate-900">
                  {product.name}
                </td>
                <td className="px-4 py-3 text-slate-600">{product.category}</td>
                <td className="px-4 py-3 text-right">
                  {formatPrice(product.priceInCents)}
                </td>
                <td className="px-4 py-3 text-right">{product.stock}</td>
                <td className="px-4 py-3 text-right">
                  {confirmingId === product.id ? (
                    <span className="inline-flex items-center gap-3">
                      <span className="text-slate-600">Zeker?</span>
                      <button
                        type="button"
                        onClick={() => handleDelete(product)}
                        className="font-semibold text-red-600 hover:underline"
                      >
                        Ja, verwijder
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingId(null)}
                        className="font-medium text-slate-600 hover:underline"
                      >
                        Annuleer
                      </button>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-4">
                      <Link
                        to={`/beheer/producten/${product.id}/bewerken`}
                        className="font-medium text-indigo-600 hover:underline"
                      >
                        Bewerken
                      </Link>
                      <button
                        type="button"
                        onClick={() => setConfirmingId(product.id)}
                        className="font-medium text-red-600 hover:underline"
                        aria-label={`${product.name} verwijderen`}
                      >
                        Verwijderen
                      </button>
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default AdminProductsPage;
