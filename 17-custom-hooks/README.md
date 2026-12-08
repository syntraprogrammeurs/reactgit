# 17 Custom hooks: useCart

**Leerdoel:** Na dit hoofdstuk kan je herhaalde logica met hooks onderbrengen in een eigen hook en die in meerdere componenten gebruiken.

## Nieuwe begrippen

- **Custom hook**: Een eigen functie waarvan de naam begint met `use` en die andere hooks gebruikt.
- **Returntype**: Het type van wat een functie teruggeeft, na de haakjes: `useCart(): CartContextValue`.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\17-custom-hooks`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Alles werkt zoals voorheen. In de map `src/components` komt het woord useContext niet meer voor.

## Nieuwe bestanden

- `src/hooks/useCart.ts`

## Gewijzigde bestanden

- `src/components/Cart.tsx`
- `src/components/Header.tsx`
- `src/components/ProductCard.tsx`

## Bekende foutmeldingen

- **Error: useCart moet binnen een CartProvider gebruikt worden.** Oorzaak: Een component die useCart gebruikt, staat buiten de Provider. Oplossing: Controleer `main.tsx`: `<CartProvider>` moet rond `<App />` staan.

## Controle

- [ ] `src/hooks/useCart.ts` bestaat.
- [ ] Header, ProductCard en Cart gebruiken `useCart()`.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: A. Wanneer je dezelfde logica met hooks in meerdere componenten nodig hebt.
