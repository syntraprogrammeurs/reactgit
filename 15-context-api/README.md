# 15 Context API: gegevens delen zonder props door te geven

**Leerdoel:** Na dit hoofdstuk kan je uitleggen wat props drilling is en kan je met de Context API gegevens rechtstreeks beschikbaar maken voor elke component die ze nodig heeft.

## Nieuwe begrippen

- **Props drilling**: Een prop doorgeven via componenten die ze zelf niet gebruiken, alleen om ze dieper te krijgen.
- **Context**: Een kanaal waarmee een component gegevens beschikbaar maakt voor alle componenten eronder, hoe diep ook.
- **Provider**: De component die de waarde van een Context aanbiedt. Alles wat binnen de Provider staat, kan de waarde gebruiken.
- **useContext**: De hook waarmee een component de waarde van een Context ophaalt.
- **children**: Een speciale prop met alles wat tussen de openings- en sluittag van een component staat.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\15-context-api`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Alles werkt zoals in hoofdstuk 14. In `ProductGrid.tsx` en `App.tsx` komt het woord cart niet meer voor als prop.

## Nieuwe bestanden

- `src/context/CartContext.ts`
- `src/context/CartProvider.tsx`

## Gewijzigde bestanden

- `src/App.tsx`
- `src/components/Cart.tsx`
- `src/components/Header.tsx`
- `src/components/ProductCard.tsx`
- `src/components/ProductGrid.tsx`
- `src/main.tsx`

## Bekende foutmeldingen

- **Error: Geen CartProvider gevonden rond deze component.** Oorzaak: Een component gebruikt de context, maar staat niet binnen CartProvider. Oplossing: Controleer in `main.tsx` of `<CartProvider>` rond `<App />` staat.
- **De controle op null staat nu in drie bestanden.** Oorzaak: Dat klopt, en het is herhaling. Oplossing: In hoofdstuk 17 lossen we dat op met een eigen hook.

## Controle

- [ ] De map `src/context` bevat twee bestanden.
- [ ] `main.tsx` zet CartProvider rond App.
- [ ] De winkelwagen werkt nog volledig.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Props doorgeven via componenten die ze zelf niet nodig hebben.
