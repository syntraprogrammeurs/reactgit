import { useNavigate } from "react-router";
import ErrorState from "../../shared/ErrorState";
import LoadingState from "../../shared/LoadingState";
import { useNotifications } from "../../shared/notifications/useNotifications";
import type { ProductInput } from "../products/types";
import { useCategories } from "../products/useProducts";
import ProductForm from "./ProductForm";
import { useCreateProduct } from "./useProductMutations";

function NewProductPage() {
  const categoriesQuery = useCategories();
  const createMutation = useCreateProduct();
  const navigate = useNavigate();
  const { notify } = useNotifications();

  function handleSubmit(input: ProductInput) {
    createMutation.mutate(input, {
      onSuccess: (product) => {
        notify("success", `${product.name} is toegevoegd.`);
        navigate("/beheer/producten");
      },
    });
  }

  if (categoriesQuery.isPending) {
    return <LoadingState label="Categorieën laden..." />;
  }

  if (categoriesQuery.isError) {
    return <ErrorState message={categoriesQuery.error.message} />;
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Nieuw product</h1>
      <ProductForm
        categories={categoriesQuery.data}
        isSaving={createMutation.isPending}
        serverError={createMutation.error?.message ?? null}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default NewProductPage;
