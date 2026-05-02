### Estrutura escalável (feature-based + clean)

---A estrutura do projeto é organizada de forma a promover a escalabilidade e a manutenção, seguindo os princípios da arquitetura limpa e baseada em features. A organização é dividida em três camadas principais: `app`, `modules` e `shared`.

```

src/
app/
router/
index.tsx
providers/
index.tsx

modules/
products/
domain/
entities/
Product.ts
repositories/
ProductRepository.ts

      application/
        use-cases/
          GetProducts.ts

      infrastructure/
        repositories/
          ProductRepositoryMock.ts

      presentation/
        pages/
          ProductsPage.tsx
        components/
          ProductCard.tsx
        hooks/
          useProducts.ts

shared/
components/
hooks/
utils/
types/

🧠 Fluxo (importante)
Page → Hook → UseCase → Repository (interface) → Mock
```

![alt text](image.png)
