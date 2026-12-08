import { useState } from "react";
import type { SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import TextField from "../../shared/TextField";
import { formatPrice } from "../../shared/formatPrice";
import { useNotifications } from "../../shared/notifications/useNotifications";
import { useAuth } from "../auth/useAuth";
import { useCart } from "../cart/useCart";
import { useCreateOrder } from "../orders/useOrders";
import { validateCheckout } from "./validateCheckout";
import type { CheckoutErrors, CheckoutForm } from "./validateCheckout";

function CheckoutPage() {
  const cart = useCart();
  const auth = useAuth();
  const navigate = useNavigate();
  const { notify } = useNotifications();
  const createOrder = useCreateOrder();
  const [form, setForm] = useState<CheckoutForm>({
    fullName: auth.user?.fullName ?? "",
    street: "",
    postalCode: "",
    city: "",
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});

  function updateField(field: keyof CheckoutForm, value: string) {
    setForm({ ...form, [field]: value });
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const foundErrors = validateCheckout(form);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) {
      return;
    }

    createOrder.mutate(
      {
        // We sturen alleen id's en aantallen. De server zoekt zelf de prijzen op.
        items: cart.items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
        fullName: form.fullName.trim(),
        street: form.street.trim(),
        postalCode: form.postalCode.trim(),
        city: form.city.trim(),
      },
      {
        onSuccess: (order) => {
          cart.clearCart();
          notify("success", `Bestelling ${order.id} is geplaatst.`);
          navigate("/bedankt");
        },
      },
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Je winkelwagen is leeg
        </h1>
        <Link
          to="/"
          className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline"
        >
          Naar de producten
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-2 text-2xl font-bold text-slate-900">Afrekenen</h1>
      <p className="mb-6 text-sm text-slate-600">
        Dit is een oefenwinkel. Er wordt niets betaald of verstuurd.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        {createOrder.isError && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {createOrder.error.message}
          </p>
        )}

        <TextField
          label="Voornaam en naam"
          name="fullName"
          autoComplete="name"
          value={form.fullName}
          error={errors.fullName}
          onChange={(value) => updateField("fullName", value)}
        />
        <TextField
          label="Straat en huisnummer"
          name="street"
          autoComplete="street-address"
          value={form.street}
          error={errors.street}
          onChange={(value) => updateField("street", value)}
        />
        <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
          <TextField
            label="Postcode"
            name="postalCode"
            autoComplete="postal-code"
            value={form.postalCode}
            error={errors.postalCode}
            onChange={(value) => updateField("postalCode", value)}
          />
          <TextField
            label="Gemeente"
            name="city"
            autoComplete="address-level2"
            value={form.city}
            error={errors.city}
            onChange={(value) => updateField("city", value)}
          />
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-4">
          <span className="text-sm font-medium text-slate-600">
            Totaal ({cart.totalQuantity} stuks)
          </span>
          <span className="text-lg font-bold text-indigo-600">
            {formatPrice(cart.totalInCents)}
          </span>
        </div>

        <button
          type="submit"
          disabled={createOrder.isPending}
          className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {createOrder.isPending ? "Bezig met bestellen..." : "Bestelling plaatsen"}
        </button>
      </form>
    </div>
  );
}

export default CheckoutPage;
