import { Route, Routes } from "react-router";
import AdminProductsPage from "./features/admin/AdminProductsPage";
import EditProductPage from "./features/admin/EditProductPage";
import NewProductPage from "./features/admin/NewProductPage";
import AccountPage from "./features/auth/AccountPage";
import LoginPage from "./features/auth/LoginPage";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import RegisterPage from "./features/auth/RegisterPage";
import CartPage from "./features/cart/CartPage";
import CheckoutPage from "./features/checkout/CheckoutPage";
import ThankYouPage from "./features/checkout/ThankYouPage";
import OrdersPage from "./features/orders/OrdersPage";
import HomePage from "./features/products/HomePage";
import ProductDetailPage from "./features/products/ProductDetailPage";
import Layout from "./shared/Layout";
import NotFoundPage from "./shared/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="producten/:productId" element={<ProductDetailPage />} />
        <Route path="winkelwagen" element={<CartPage />} />
        <Route path="aanmelden" element={<LoginPage />} />
        <Route path="registreren" element={<RegisterPage />} />
        <Route path="bedankt" element={<ThankYouPage />} />

        {/* Alleen voor aangemelde gebruikers */}
        <Route element={<ProtectedRoute />}>
          <Route path="afrekenen" element={<CheckoutPage />} />
          <Route path="account" element={<AccountPage />} />
          <Route path="bestellingen" element={<OrdersPage />} />
        </Route>

        {/* Alleen voor beheerders */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="beheer/producten" element={<AdminProductsPage />} />
          <Route path="beheer/producten/nieuw" element={<NewProductPage />} />
          <Route
            path="beheer/producten/:productId/bewerken"
            element={<EditProductPage />}
          />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
