import type { Product } from "../../domain/entities/products";
import type { ProductRepository } from "../../domain/repositories/products-repositories";
import { productsApi } from "../endpoints/products-api";

export class ProductRepositoryApi implements ProductRepository {
  async getAll(): Promise<Product[]> {
    const data = await productsApi.getAll();
    return data.data;
  }

  async getById(id: number): Promise<Product> {
    const data = await productsApi.getById(id);
    return data.data;
  }
}
