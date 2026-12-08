# 13 Lifting state up en callbacks

**Leerdoel:** Na dit hoofdstuk kan je state verplaatsen naar een gemeenschappelijke parent en een child via een callback laten melden dat er iets gebeurd is.

## Nieuwe begrippen

- **Lifting state up**: State verplaatsen naar de dichtste component die boven alle componenten staat die de state nodig hebben.
- **Callback**: Een functie die je als prop doorgeeft aan een child. Het child roept ze aan wanneer er iets gebeurt.
- **Functietype**: `() => void` beschrijft een functie zonder parameters die niets teruggeeft.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\13-lifting-state-up`:

```
npm ci
npm run dev
```

## Verwacht resultaat

De kopbalk toont Winkelwagen met een gekleurd bolletje. Na drie klikken op verschillende kaarten staat er 3.

## Gewijzigde bestanden

- `src/App.tsx`
- `src/components/Header.tsx`
- `src/components/ProductCard.tsx`
- `src/components/ProductGrid.tsx`

## Bekende foutmeldingen

- **onAddToCart is not a function** Oorzaak: ProductGrid geeft de prop niet door aan ProductCard. Oplossing: Controleer of in ProductGrid `onAddToCart={onAddToCart}` op de ProductCard staat.
- **De teller blijft op 0.** Oorzaak: In ProductCard wordt `onAddToCart` niet aangeroepen. Oplossing: In `handleAddToCart` moet `onAddToCart();` staan, met haakjes, want hier voer je de functie wel uit.

## Controle

- [ ] ProductCard heeft geen eigen useState meer.
- [ ] De teller in de kopbalk stijgt bij elke klik.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Door een callback aan te roepen die ze als prop kreeg.
