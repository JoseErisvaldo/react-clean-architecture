import { useEffect, useState } from "react";
import type { Product } from "../../domain/entities/products";
import { GetProducts } from "../../application/use-cases/get-products";
import { ProductRepositoryApi } from "../../infrastructure/repositories/products-repository-api";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const repo = new ProductRepositoryApi();
    const useCase = new GetProducts(repo);

    useCase.execute().then(setProducts);
  }, []);

  return { products };
}

export function useProductById(id: number) {
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const repo = new ProductRepositoryApi();
    const useCase = new GetProducts(repo);

    useCase.executeById(id).then(setProduct);
  }, [id]);

  return { product };
}
