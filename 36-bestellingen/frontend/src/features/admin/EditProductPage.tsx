import { useNavigate, useParams } from "react-router";
import ErrorState from "../../shared/ErrorState";
import LoadingState from "../../shared/LoadingState";
import { useNotifications } from "../../shared/notifications/useNotifications";
import type { ProductInput } from "../products/types";
import { useCategories, useProduct } from "../products/useProducts";
import ProductForm from "./ProductForm";
import { useUpdateProduct } from "./useProductMutations";

function EditProductPage() {
  const { productId } = useParams();
  const id = Number(productId);
  const productQuery = useProduct(id);
  const categoriesQuery = useCategories();
  const updateMutation = useUpdateProduct(id);
  const navigate = useNavigate();
  const { notify } = useNotifications();

  function handleSubmit(input: ProductInput) {
    updateMutation.mutate(input, {
      onSuccess: (product) => {
        notify("success", `${product.name} is gewijzigd.`);
        navigate("/beheer/producten");
      },
    });
  }

  if (productQuery.isPending || categoriesQuery.isPending) {
    return <LoadingState label="Product laden..." />;
  }

  if (productQuery.isError) {
    return <ErrorState message={productQuery.error.message} />;
  }

  if (categoriesQuery.isError) {
    return <ErrorState message={categoriesQuery.error.message} />;
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        {productQuery.data.name} bewerken
      </h1>
      <ProductForm
        key={productQuery.data.id}
        categories={categoriesQuery.data}
        initialProduct={productQuery.data}
        isSaving={updateMutation.isPending}
        serverError={updateMutation.error?.message ?? null}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default EditProductPage;
