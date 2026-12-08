import { useState } from "react";
import type { SubmitEvent } from "react";
import { Link } from "react-router";
import TextField from "../../shared/TextField";
import { centsToInput, parsePrice } from "../../shared/parsePrice";
import type { Category, Product, ProductInput } from "../products/types";

const IMAGES = [
  "/images/gaming-mouse.svg",
  "/images/mechanical-keyboard.svg",
  "/images/wireless-headset.svg",
  "/images/monitor-27.svg",
  "/images/gaming-laptop.svg",
  "/images/usb-c-hub.svg",
];

type FormErrors = {
  name?: string;
  price?: string;
  stock?: string;
};

type ProductFormProps = {
  categories: Category[];
  initialProduct?: Product;
  isSaving: boolean;
  serverError: string | null;
  onSubmit: (input: ProductInput) => void;
};

const selectClass =
  "rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

function ProductForm({
  categories,
  initialProduct,
  isSaving,
  serverError,
  onSubmit,
}: ProductFormProps) {
  const [name, setName] = useState(initialProduct?.name ?? "");
  const [price, setPrice] = useState(
    initialProduct !== undefined
      ? centsToInput(initialProduct.priceInCents)
      : "",
  );
  const [stock, setStock] = useState(String(initialProduct?.stock ?? 0));
  const [image, setImage] = useState(initialProduct?.image ?? IMAGES[0]);
  const [categoryId, setCategoryId] = useState(
    initialProduct?.categoryId ?? categories[0]?.id ?? 0,
  );
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const priceInCents = parsePrice(price);
    const foundErrors: FormErrors = {};

    if (name.trim() === "") {
      foundErrors.name = "Vul een naam in.";
    }

    if (priceInCents === null) {
      foundErrors.price = "Vul een bedrag in zoals 19,99.";
    }

    if (!/^\d+$/.test(stock.trim())) {
      foundErrors.stock = "Vul een geheel getal in, 0 of meer.";
    }

    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0 || priceInCents === null) {
      return;
    }

    onSubmit({
      name: name.trim(),
      priceInCents,
      image,
      stock: Number(stock),
      categoryId,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      {serverError !== null && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {serverError}
        </p>
      )}

      <TextField
        label="Naam"
        name="name"
        value={name}
        error={errors.name}
        onChange={setName}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Prijs in euro"
          name="price"
          value={price}
          error={errors.price}
          onChange={setPrice}
        />
        <TextField
          label="Voorraad"
          name="stock"
          value={stock}
          error={errors.stock}
          onChange={setStock}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="categoryId"
            className="text-sm font-medium text-slate-700"
          >
            Categorie
          </label>
          <select
            id="categoryId"
            value={categoryId}
            onChange={(event) => setCategoryId(Number(event.target.value))}
            className={selectClass}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="image" className="text-sm font-medium text-slate-700">
            Afbeelding
          </label>
          <select
            id="image"
            value={image}
            onChange={(event) => setImage(event.target.value)}
            className={selectClass}
          >
            {IMAGES.map((path) => (
              <option key={path} value={path}>
                {path.replace("/images/", "")}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {isSaving ? "Bezig met opslaan..." : "Opslaan"}
        </button>
        <Link
          to="/beheer/producten"
          className="text-sm font-medium text-slate-600 hover:underline"
        >
          Annuleren
        </Link>
      </div>
    </form>
  );
}

export default ProductForm;
