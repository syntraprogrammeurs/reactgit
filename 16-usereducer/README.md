# 16 useReducer: alle winkelwagenacties op één plaats

**Leerdoel:** Na dit hoofdstuk kan je state die op meerdere manieren kan veranderen beheren met useReducer, een reducer-functie en acties.

## Nieuwe begrippen

- **Reducer**: Een functie die de huidige state en een actie ontvangt en de nieuwe state teruggeeft.
- **Actie**: Een object dat beschrijft wat er gebeurd is, bijvoorbeeld `{ type: "removed", productId: 3 }`.
- **dispatch**: De functie waarmee je een actie naar de reducer stuurt.
- **useReducer**: De hook die een reducer aan een component koppelt. Ze geeft de huidige state en de dispatch-functie terug.
- **Union type**: Een type dat één van meerdere vormen kan hebben, gescheiden door `|`.
- **switch**: Een JavaScript-structuur die één blok code kiest op basis van een waarde.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\16-usereducer`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Alles werkt zoals in hoofdstuk 15. Onder het totaal staat de knop Winkelwagen leegmaken. Een klik toont opnieuw: Je winkelwagen is nog leeg.

## Nieuwe bestanden

- `src/context/cartReducer.ts`

## Gewijzigde bestanden

- `src/components/Cart.tsx`
- `src/context/CartContext.ts`
- `src/context/CartProvider.tsx`

## Bekende foutmeldingen

- **Type '"add"' is not assignable to type '"added" | "quantityChanged" | "removed" | "cleared"'.** Oorzaak: De naam van de actie is verkeerd getypt. Oplossing: Gebruik exact een van de vier types uit CartAction. VS Code stelt ze voor wanneer je de aanhalingstekens typt.
- **Function lacks ending return statement.** Oorzaak: Een case in de switch heeft geen return. Oplossing: Elk case-blok moet eindigen met een return.

## Controle

- [ ] `cartReducer.ts` bevat vier acties.
- [ ] CartProvider gebruikt useReducer.
- [ ] Winkelwagen leegmaken werkt.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. De nieuwe state.
