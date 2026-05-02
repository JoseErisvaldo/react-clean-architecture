// modules/products/application/use-cases/GetProducts.ts
import type { ProductRepository } from "../../domain/repositories/products-repositories";

export class GetProducts {
  private repository: ProductRepository;

  constructor(repository: ProductRepository) {
    this.repository = repository;
  }

  async execute() {
    return this.repository.getAll();
  }

  async executeById(id: number) {
    return this.repository.getById(id);
  }
}
