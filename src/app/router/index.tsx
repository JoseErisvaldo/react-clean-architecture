import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProductsPage } from "../../modules/products/presentation/pages/products-page";
import ProductsIdPage from "../../modules/products/presentation/pages/products-id-page";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductsIdPage />} />
      </Routes>
    </BrowserRouter>
  );
}
