import { http } from "../../../../infrastructure/api/http";

export const productsApi = {
  getAll: () => http.get("/products"),
  getById: (id: number) => http.get(`/products/${id}`),
};
