Estructura y pasos para usar SQLite en la app móvil

Resumen:
- Se añadió un helper SQLite en `src/database/sqlite.ts` que expone `initDB`, `addProduct`, `getProducts`, `deleteProduct`.
- El modelo `Product` está en `src/models/product.ts`.
- Componentes de ejemplo:
  - `src/components/ImageUrlInput.tsx` — input para URL de imagen.
  - `src/features/products/ProductList.tsx` — lista productos.
  - `src/features/products/AddProduct.tsx` — formulario para agregar productos (incluye URL de imagen).

Instalación (Expo):
1. Instalar dependencia:
```
expo install expo-sqlite
```
2. Incluir las pantallas en tu navegación (React Navigation) o importarlas donde uses tus rutas.
3. Llamar `initDB()` al inicio de la app (por ejemplo en la pantalla raíz o en `_layout.tsx`).

Notas:
- Las imágenes se guardan como URLs en el campo `imageUrl` de la tabla `products`.
- Si necesitas almacenar imágenes locales, deberías copiar/almacenar los archivos en el FS y guardar la ruta local.
