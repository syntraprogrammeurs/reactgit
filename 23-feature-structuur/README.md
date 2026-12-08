# 23 Feature-based structuur en de afgewerkte frontend

**Leerdoel:** Na dit hoofdstuk kan je uitleggen waarom een groeiend project een feature-based mappenstructuur krijgt, en kan je bestanden verplaatsen zonder de applicatie te breken.

## Nieuwe begrippen

- **Feature-based structuur**: Bestanden groeperen per functionaliteit (producten, winkelwagen, afrekenen) in plaats van per soort (components, hooks, utils).
- **shared**: Een map voor code die door meerdere features gebruikt wordt.
- **Refactoren**: De opbouw van code verbeteren zonder dat het gedrag verandert.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\23-feature-structuur`:

```
npm ci
npm run dev
```

Tests uitvoeren:

```
npm test
```

## Verwacht resultaat

De map `src` bevat nog `features`, `shared`, `test`, `App.tsx`, `main.tsx` en `index.css`.
Build, lint en tests slagen.
De webshop werkt op http://localhost:4173/ exact zoals voorheen.

## Nieuwe bestanden

- `src/features/cart/Cart.tsx`
- `src/features/cart/CartContext.ts`
- `src/features/cart/CartItemRow.tsx`
- `src/features/cart/CartPage.tsx`
- `src/features/cart/CartProvider.tsx`
- `src/features/cart/cartReducer.test.ts`
- `src/features/cart/cartReducer.ts`
- `src/features/cart/cartStorage.ts`
- `src/features/cart/cartTotals.ts`
- `src/features/cart/types.ts`
- `src/features/cart/useCart.ts`
- `src/features/checkout/CheckoutPage.tsx`
- `src/features/checkout/ThankYouPage.tsx`
- `src/features/checkout/validateCheckout.ts`
- `src/features/products/HomePage.tsx`
- `src/features/products/ProductCard.tsx`
- `src/features/products/ProductDetailPage.tsx`
- `src/features/products/ProductFilters.tsx`
- `src/features/products/ProductGrid.tsx`
- `src/features/products/StockBadge.test.tsx`
- `src/features/products/StockBadge.tsx`
- `src/features/products/filterProducts.test.ts`
- `src/features/products/filterProducts.ts`
- `src/features/products/products.ts`
- `src/features/products/types.ts`
- `src/shared/Header.tsx`
- `src/shared/Layout.tsx`
- `src/shared/NotFoundPage.tsx`
- `src/shared/TextField.tsx`
- `src/shared/formatPrice.test.ts`
- `src/shared/formatPrice.ts`

## Gewijzigde bestanden

- `src/App.tsx`
- `src/main.tsx`

## Verwijderde bestanden

- `src/components/Cart.tsx`
- `src/components/CartItemRow.tsx`
- `src/components/Header.tsx`
- `src/components/Layout.tsx`
- `src/components/ProductCard.tsx`
- `src/components/ProductFilters.tsx`
- `src/components/ProductGrid.tsx`
- `src/components/StockBadge.test.tsx`
- `src/components/StockBadge.tsx`
- `src/components/TextField.tsx`
- `src/context/CartContext.ts`
- `src/context/CartProvider.tsx`
- `src/context/cartReducer.test.ts`
- `src/context/cartReducer.ts`
- `src/data/products.ts`
- `src/hooks/useCart.ts`
- `src/pages/CartPage.tsx`
- `src/pages/CheckoutPage.tsx`
- `src/pages/HomePage.tsx`
- `src/pages/NotFoundPage.tsx`
- `src/pages/ProductDetailPage.tsx`
- `src/pages/ThankYouPage.tsx`
- `src/types/cart.ts`
- `src/types/product.ts`
- `src/utils/cartStorage.ts`
- `src/utils/cartTotals.ts`
- `src/utils/filterProducts.test.ts`
- `src/utils/filterProducts.ts`
- `src/utils/formatPrice.test.ts`
- `src/utils/formatPrice.ts`
- `src/utils/validateCheckout.ts`

## Bekende foutmeldingen

- **Cannot find module '../types/product' or its corresponding type declarations.** Oorzaak: Een importpad is niet bijgewerkt na het verplaatsen. Oplossing: Open het bestand uit de foutmelding en pas het pad aan. Vergelijk met hetzelfde bestand in de map `23-feature-structuur`.
- **VS Code vroeg niet om de imports bij te werken.** Oorzaak: De instelling staat uit. Oplossing: Open **Bestand**, **Voorkeuren**, **Instellingen**, zoek op `update imports on file move` en kies bij TypeScript **always**.

## Controle

- [ ] De zeven oude mappen zijn weg.
- [ ] Build, lint en tests slagen.
- [ ] De preview werkt.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Niets, alleen de opbouw van de code is veranderd.
