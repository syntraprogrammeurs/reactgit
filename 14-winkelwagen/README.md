# 14 De winkelwagen

**Leerdoel:** Na dit hoofdstuk kan je een array van objecten in state beheren zonder ze rechtstreeks te wijzigen, en kan je totalen afleiden uit die state.

## Nieuwe begrippen

- **Immutability**: State nooit rechtstreeks wijzigen. Je maakt altijd een nieuwe array of een nieuw object met de gewenste wijziging.
- **Spread syntax**: Drie puntjes die de inhoud van een array of object kopiëren. `[...items, nieuw]` is een nieuwe array met alle oude elementen plus één nieuw.
- **filter()**: Een arrayfunctie die een nieuwe array maakt met alleen de elementen waarvoor een voorwaarde waar is.
- **find()**: Een arrayfunctie die het eerste element teruggeeft waarvoor een voorwaarde waar is, of `undefined` als er geen is.
- **reduce()**: Een arrayfunctie die alle elementen samenvoegt tot één waarde, bijvoorbeeld een som.
- **Derived state**: Een waarde die je berekent uit bestaande state in plaats van ze apart te bewaren.
- **Generiek type**: `useState<CartItem[]>([])` De punthaken zeggen welk type de state heeft.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\14-winkelwagen`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Bij een lege winkelwagen staat: Je winkelwagen is nog leeg.
Na twee keer Gaming Mouse en één keer Gaming Laptop: twee regels, de teller in de kopbalk toont 3 en het totaal is € 1.399,97.
Het aantal kan niet onder 1 en niet boven de voorraad.

## Nieuwe bestanden

- `src/components/Cart.tsx`
- `src/components/CartItemRow.tsx`
- `src/types/cart.ts`
- `src/utils/cartTotals.ts`

## Gewijzigde bestanden

- `src/App.tsx`
- `src/components/ProductCard.tsx`
- `src/components/ProductGrid.tsx`

## Bekende foutmeldingen

- **Ik klik op de knop maar de winkelwagen verandert niet.** Oorzaak: De state wordt ter plaatse gewijzigd, bijvoorbeeld met push. Oplossing: Gebruik de spread syntax zoals in de cursus.
- **Type 'CartItem[]' is not assignable to type 'never[]'.** Oorzaak: useState kreeg een lege array zonder type. Oplossing: Schrijf `useState<CartItem[]>([])`.

## Controle

- [ ] Toevoegen, verhogen, verlagen en verwijderen werken.
- [ ] De totaalprijs klopt.
- [ ] Ik kan uitleggen waarom we het totaal niet in state bewaren.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. setItems([...items, nieuw]).
