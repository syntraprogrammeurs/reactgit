# 38 AI als leerhulp en terugblik

**Leerdoel:** Na dit hoofdstuk kan je een AI-assistent gericht inzetten om code te begrijpen, fouten te zoeken en je werk te laten beoordelen, kan je het antwoord kritisch controleren en kan je de volledige architectuur van TECHSTORE uitleggen.

## Nieuwe begrippen

- **AI-assistent**: Een programma dat op basis van een taalmodel tekst en code schrijft als antwoord op een vraag.
- **Prompt**: De vraag of opdracht die je aan een AI-assistent geeft.
- **Hallucinatie**: Een antwoord dat overtuigend klinkt maar niet klopt: een functie die niet bestaat, een optie die anders werkt.
- **Context geven**: De AI de nodige informatie meegeven: de code, de volledige foutmelding, wat je al probeerde, welke versies je gebruikt.

## Benodigde voorkennis

Alle vorige hoofdstukken.

## Verwacht resultaat

Je hebt de zeven prompts uitgeprobeerd en bij elk antwoord gecontroleerd of het klopt.
Je kan de vijf lagen van TECHSTORE benoemen en uitleggen.

## Verwijderde bestanden

- `backend/.env.example`
- `backend/.gitattributes`
- `backend/.gitignore`
- `backend/.oxlintrc.json`
- `backend/.prettierrc`
- `backend/nest-cli.json`
- `backend/package-lock.json`
- `backend/package.json`
- `backend/prisma/migrations/20261206150000_init/migration.sql`
- `backend/prisma/migrations/20261206160000_add_shipping_address/migration.sql`
- `backend/prisma/migrations/migration_lock.toml`
- `backend/prisma/schema.prisma`
- `backend/prisma/seed.ts`
- `backend/prisma7.config.ts`
- `backend/src/app.controller.ts`
- `backend/src/app.module.ts`
- `backend/src/app.setup.ts`
- `backend/src/auth/auth.controller.ts`
- `backend/src/auth/auth.guard.ts`
- `backend/src/auth/auth.module.ts`
- `backend/src/auth/auth.service.ts`
- `backend/src/auth/auth.types.ts`
- `backend/src/auth/dto/login.dto.ts`
- `backend/src/auth/dto/register.dto.ts`
- `backend/src/auth/roles.decorator.ts`
- `backend/src/auth/roles.guard.ts`
- `backend/src/categories/categories.controller.ts`
- `backend/src/categories/categories.module.ts`
- `backend/src/main.ts`
- `backend/src/orders/dto/create-order.dto.ts`
- `backend/src/orders/order.ts`
- `backend/src/orders/orders.controller.ts`
- `backend/src/orders/orders.module.ts`
- `backend/src/orders/orders.service.ts`
- `backend/src/prisma/prisma.module.ts`
- `backend/src/prisma/prisma.service.ts`
- `backend/src/products/dto/create-product.dto.ts`
- `backend/src/products/dto/update-product.dto.ts`
- `backend/src/products/product.ts`
- `backend/src/products/products.controller.ts`
- `backend/src/products/products.module.ts`
- `backend/src/products/products.repository.ts`
- `backend/src/products/products.service.spec.ts`
- `backend/src/products/products.service.ts`
- `backend/src/users/users.module.ts`
- `backend/src/users/users.repository.ts`
- `backend/test/app.e2e-spec.ts`
- `backend/tsconfig.build.json`
- `backend/tsconfig.json`
- `backend/vitest.config.e2e.ts`
- `backend/vitest.config.ts`
- `database/01-database-aanmaken.sql`
- `database/02-eerste-tabel.sql`
- `database/03-tabellen.sql`
- `database/04-gegevens.sql`
- `database/05-queries.sql`
- `database/06-index.sql`
- `frontend/.env.example`
- `frontend/.gitignore`
- `frontend/.oxlintrc.json`
- `frontend/index.html`
- `frontend/package-lock.json`
- `frontend/package.json`
- `frontend/public/favicon.svg`
- `frontend/public/images/gaming-laptop.svg`
- `frontend/public/images/gaming-mouse.svg`
- `frontend/public/images/mechanical-keyboard.svg`
- `frontend/public/images/monitor-27.svg`
- `frontend/public/images/usb-c-hub.svg`
- `frontend/public/images/wireless-headset.svg`
- `frontend/src/App.tsx`
- `frontend/src/features/admin/AdminProductsPage.tsx`
- `frontend/src/features/admin/EditProductPage.tsx`
- `frontend/src/features/admin/NewProductPage.tsx`
- `frontend/src/features/admin/ProductForm.tsx`
- `frontend/src/features/admin/useProductMutations.ts`
- `frontend/src/features/auth/AccountPage.tsx`
- `frontend/src/features/auth/AuthContext.ts`
- `frontend/src/features/auth/AuthProvider.tsx`
- `frontend/src/features/auth/LoginPage.test.tsx`
- `frontend/src/features/auth/LoginPage.tsx`
- `frontend/src/features/auth/ProtectedRoute.tsx`
- `frontend/src/features/auth/RegisterPage.tsx`
- `frontend/src/features/auth/authApi.ts`
- `frontend/src/features/auth/types.ts`
- `frontend/src/features/auth/useAuth.ts`
- `frontend/src/features/cart/Cart.tsx`
- `frontend/src/features/cart/CartContext.ts`
- `frontend/src/features/cart/CartItemRow.tsx`
- `frontend/src/features/cart/CartPage.tsx`
- `frontend/src/features/cart/CartProvider.tsx`
- `frontend/src/features/cart/cartReducer.test.ts`
- `frontend/src/features/cart/cartReducer.ts`
- `frontend/src/features/cart/cartStorage.ts`
- `frontend/src/features/cart/cartTotals.ts`
- `frontend/src/features/cart/types.ts`
- `frontend/src/features/cart/useCart.ts`
- `frontend/src/features/checkout/CheckoutPage.tsx`
- `frontend/src/features/checkout/ThankYouPage.tsx`
- `frontend/src/features/checkout/validateCheckout.ts`
- `frontend/src/features/orders/OrdersPage.tsx`
- `frontend/src/features/orders/ordersApi.ts`
- `frontend/src/features/orders/types.ts`
- `frontend/src/features/orders/useOrders.ts`
- `frontend/src/features/products/HomePage.test.tsx`
- `frontend/src/features/products/HomePage.tsx`
- `frontend/src/features/products/ProductCard.tsx`
- `frontend/src/features/products/ProductDetailPage.tsx`
- `frontend/src/features/products/ProductFilters.tsx`
- `frontend/src/features/products/ProductGrid.tsx`
- `frontend/src/features/products/StockBadge.test.tsx`
- `frontend/src/features/products/StockBadge.tsx`
- `frontend/src/features/products/filterProducts.test.ts`
- `frontend/src/features/products/filterProducts.ts`
- `frontend/src/features/products/productsApi.ts`
- `frontend/src/features/products/types.ts`
- `frontend/src/features/products/useProducts.ts`
- `frontend/src/index.css`
- `frontend/src/main.tsx`
- `frontend/src/shared/ErrorState.tsx`
- `frontend/src/shared/Header.tsx`
- `frontend/src/shared/Layout.tsx`
- `frontend/src/shared/LoadingState.tsx`
- `frontend/src/shared/NotFoundPage.tsx`
- `frontend/src/shared/TextField.tsx`
- `frontend/src/shared/api/apiClient.ts`
- `frontend/src/shared/api/queryClient.ts`
- `frontend/src/shared/api/tokenStorage.ts`
- `frontend/src/shared/formatPrice.test.ts`
- `frontend/src/shared/formatPrice.ts`
- `frontend/src/shared/notifications/NotificationContext.ts`
- `frontend/src/shared/notifications/NotificationList.tsx`
- `frontend/src/shared/notifications/NotificationProvider.tsx`
- `frontend/src/shared/notifications/useNotifications.ts`
- `frontend/src/shared/parsePrice.test.ts`
- `frontend/src/shared/parsePrice.ts`
- `frontend/src/test/fixtures.ts`
- `frontend/src/test/renderWithProviders.tsx`
- `frontend/src/test/server.ts`
- `frontend/src/test/setup.ts`
- `frontend/tsconfig.app.json`
- `frontend/tsconfig.json`
- `frontend/tsconfig.node.json`
- `frontend/vite.config.ts`

## Controle

- [ ] Ik heb minstens vijf van de zeven prompts uitgeprobeerd.
- [ ] Ik heb minstens één fout of zwak punt in een AI-antwoord gevonden.
- [ ] Ik kan één product volgen van de database tot op het scherm.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Opzoeken of die functie echt bestaat in de officiële documentatie van de versie die je gebruikt.
