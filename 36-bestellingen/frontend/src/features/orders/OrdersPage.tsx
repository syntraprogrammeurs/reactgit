import { Link } from "react-router";
import ErrorState from "../../shared/ErrorState";
import LoadingState from "../../shared/LoadingState";
import { formatPrice } from "../../shared/formatPrice";
import { useMyOrders } from "./useOrders";

const dateFormatter = new Intl.DateTimeFormat("nl-BE", {
  dateStyle: "long",
  timeStyle: "short",
});

function OrdersPage() {
  const ordersQuery = useMyOrders();

  if (ordersQuery.isPending) {
    return <LoadingState label="Bestellingen laden..." />;
  }

  if (ordersQuery.isError) {
    return (
      <ErrorState
        message={ordersQuery.error.message}
        onRetry={() => ordersQuery.refetch()}
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        Mijn bestellingen
      </h1>

      {ordersQuery.data.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          Je hebt nog niets besteld.{" "}
          <Link to="/" className="font-medium text-indigo-600 hover:underline">
            Bekijk de producten
          </Link>
        </p>
      ) : (
        <ul className="flex flex-col gap-4">
          {ordersQuery.data.map((order) => (
            <li
              key={order.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-baseline justify-between">
                <h2 className="font-semibold text-slate-900">
                  Bestelling {order.id}
                </h2>
                <time dateTime={order.createdAt} className="text-sm text-slate-500">
                  {dateFormatter.format(new Date(order.createdAt))}
                </time>
              </div>
              <ul className="mt-3 divide-y divide-slate-200 text-sm">
                {order.items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex justify-between py-2"
                  >
                    <span>
                      {item.quantity} x {item.productName}
                    </span>
                    <span>
                      {formatPrice(item.unitPriceInCents * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                <span className="text-sm text-slate-600">
                  {order.fullName}, {order.street}, {order.postalCode}{" "}
                  {order.city}
                </span>
                <span className="text-lg font-bold text-indigo-600">
                  {formatPrice(order.totalInCents)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default OrdersPage;
