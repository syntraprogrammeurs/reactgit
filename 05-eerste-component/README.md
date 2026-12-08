# 05 Je eerste component, imports en exports

**Leerdoel:** Na dit hoofdstuk kan je een eigen component in een apart bestand maken, exporteren en in een andere component importeren en gebruiken.

## Nieuwe begrippen

- **Component**: Een functie die JSX teruggeeft en een stukje van de pagina voorstelt. De naam begint altijd met een hoofdletter.
- **export**: Het woord waarmee een bestand iets beschikbaar maakt voor andere bestanden. `export default` duidt het belangrijkste onderdeel van het bestand aan.
- **import**: Het woord waarmee een bestand iets ophaalt uit een ander bestand.
- **Relatief importpad**: Een pad dat begint met `./` (dezelfde map) of `../` (één map hoger).

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\05-eerste-component`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Titel: TECHSTORE
Daaronder: Gaming Mouse
Daaronder: € 49,99

## Nieuwe bestanden

- `src/components/ProductCard.tsx`

## Gewijzigde bestanden

- `src/App.tsx`

## Bekende foutmeldingen

- **Failed to resolve import "./components/ProductCard".** Oorzaak: De mapnaam of bestandsnaam komt niet overeen met het importpad. Oplossing: Controleer of de map `components` heet (kleine letters, met een s) en het bestand `ProductCard.tsx`.
- **The requested module does not provide an export named 'default'.** Oorzaak: De regel `export default ProductCard;` ontbreekt. Oplossing: Voeg de regel onderaan in `ProductCard.tsx` toe en sla op.

## Controle

- [ ] Het bestand `src/components/ProductCard.tsx` bestaat.
- [ ] App.tsx importeert en gebruikt ProductCard.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Omdat React zo het verschil ziet tussen een eigen component en een HTML-element.
