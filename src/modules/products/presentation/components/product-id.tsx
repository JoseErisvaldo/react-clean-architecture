import { Link, useParams } from "react-router";
import { useProductById } from "../hooks/use-products";

export default function ProductId() {
  const { id } = useParams<{ id: string }>();
  const data = useProductById(id ? parseInt(id) : 0);
  return (
    <div style={{ border: "1px solid #ccc", padding: 12, marginBottom: 10 }}>
      <Link to="/">Voltar</Link>
      <h3>Product ID: {id}</h3>
      {data && data.product && (
        <div>
          <p>Name: {data.product.name}</p>
          <p>Price: {data.product.price}</p>
        </div>
      )}
    </div>
  );
}
