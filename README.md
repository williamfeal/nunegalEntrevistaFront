# SmartHub · Front-End Test

Aplicación SPA en React que permite consultar el catálogo público de dispositivos de ITX, revisar el detalle de cada modelo y gestionar un carrito persistente desde el navegador.

---

## 🎯 Objetivo del reto

Construir una interfaz responsive que cubra tres vistas principales:
- **Listado (PLP)** con buscador instantáneo por marca/modelo.
- **Detalle (PDP)** con especificaciones técnicas, selección de color/almacenamiento y CTA para añadir al carrito.
- **Carrito** con resumen de unidades, opciones elegidas y posibilidad de eliminar elementos.


---

## 🛠️ Stack técnico

- React 19 + Vite (SPA cliente).
- JavaScript moderno (ESM) y CSS modular por feature.
- Context API + `localStorage` para estado global del carrito.
- Fetch API nativa con caché ligera en `localStorage`.
- ESLint 9 con reglas para React y Hooks.

---

## 🚀 Funcionalidades clave

- Catálogo inicial cacheado una hora y filtrado en cliente.
- Detalle de producto con selectores precargados y feedback tras añadir al carrito.
- Carrito persistente que sincroniza contador e items y soporta eliminar entradas.
- Router propio basado en `history.pushState` y enlaces accesibles (`Link`).
- Breadcrumbs dinámicos y mensajes de carga/error en todas las vistas.

---

## 🧭 Flujo de navegación

```
/
├─ Listado de productos (búsqueda + grid)
├─ /product/:id → Detalle con opciones y CTA
└─ /cart → Resumen de carrito y acciones
```

`RouterProvider` escucha `popstate`, expone `path`/`navigate` vía contexto y evita dependencias externas. El componente `App` decide qué página montar y genera breadcrumbs para el `Header`.

---

## 🧱 Arquitectura de carpetas

```
src/
├─ api/            # Cliente HTTP y helpers de caché
├─ components/     # UI reutilizable (cards, header, breadcrumbs, buscador…)
├─ context/        # Proveedor y contexto del carrito
├─ hooks/          # Hooks de datos (listado, detalle, carrito)
├─ lib/            # Utilidades genéricas (caché local)
├─ pages/          # Vistas PLP, PDP y carrito + estilos
├─ router/         # Router minimalista y helper Link
└─ utils/          # Formateadores (precio, texto)
```

Cada página orquesta hooks y componentes para mantener la lógica aislada y facilitar la reutilización.

---

## 📡 Integración con el API

- `GET /api/product` → listado completo (cacheado en `localStorage`).
- `GET /api/product/:id` → detalle extendido (cache por id).
- `POST /api/cart` → añade al carrito; la respuesta se usa para sincronizar el contador.

La URL base se puede personalizar con la variable `VITE_API_BASE_URL` (trim y sin `/` final) para adaptarse a proxys o entornos restringidos.

---

## 🛒 Estado del carrito

`CartProvider` persiste `{ count, items[] }` en `localStorage` (`itx-cart-state`), migra el formato legacy (`itx-cart-count`) y garantiza identificadores únicos por item (`entryId`). `registerCartAddition` guarda la selección junto a metadatos (color, almacenamiento, timestamp) y `removeCartItem` sincroniza contador e items.

---

## 💅 UI, responsive y accesibilidad

- Grid responsivo (`auto-fit`) en el listado, PDP que colapsa a una columna < 900 px y carrito adaptado a móviles.
- Uso de etiquetas nativas, aria-live para contador y feedback de acciones.
- Imágenes con `loading="lazy"` y estados vacíos/errores visibles.

---

## ⚙️ Puesta en marcha

```bash
# Instalar dependencias
npm install

# Desarrollo con Vite (http://localhost:5173)
npm run dev

# Alias disponible (npm run start)
npm run start

# Build de producción
npm run build

# Previsualizar build
npm run preview

# Linter
npm run lint

# Placeholder de tests
npm run test
```

### Variables de entorno

```bash
VITE_API_BASE_URL="https://tu-proxy/api" npm run dev
```

---

## ✅ Calidad, pruebas y observaciones

- ESLint garantiza coherencia básica en React/Hooks.


## 📄 Licencia

Código entregado para evaluación técnica. Puedes reutilizarlo con fines educativos o como base para mejoras.

