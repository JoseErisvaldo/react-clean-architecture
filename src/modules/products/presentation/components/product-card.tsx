import { Link } from "react-router";
import type { Product } from "../../domain/entities/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 12, marginBottom: 10 }}>
      <h3>{product.name}</h3>
      <p>R$ {product.price}</p>
      <Link to={`/products/${product.id}`}>Ver detalhes</Link>
    </div>
  );
}
