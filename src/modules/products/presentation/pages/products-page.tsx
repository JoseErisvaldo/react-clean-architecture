import { ProductCard } from "../components/product-card";
import { useProducts } from "../hooks/use-products";

export function ProductsPage() {
  const { products } = useProducts();

  return (
    <div style={{ padding: 20 }}>
      <h1>Produtos</h1>

      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
