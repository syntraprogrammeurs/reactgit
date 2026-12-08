import { Route, Routes } from "react-router";
import Layout from "./shared/Layout";
import CartPage from "./features/cart/CartPage";
import CheckoutPage from "./features/checkout/CheckoutPage";
import FavoritesPage from "./features/favorites/FavoritesPage";
import HomePage from "./features/products/HomePage";
import NotFoundPage from "./shared/NotFoundPage";
import ProductDetailPage from "./features/products/ProductDetailPage";
import ThankYouPage from "./features/checkout/ThankYouPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="producten/:productId" element={<ProductDetailPage />} />
        <Route path="favorieten" element={<FavoritesPage />} />
        <Route path="winkelwagen" element={<CartPage />} />
        <Route path="afrekenen" element={<CheckoutPage />} />
        <Route path="bedankt" element={<ThankYouPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
