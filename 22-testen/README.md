# 22 Testen met Vitest en React Testing Library

**Leerdoel:** Na dit hoofdstuk kan je automatische tests schrijven voor een functie, een reducer en een component, en ze uitvoeren met één commando.

## Nieuwe begrippen

- **Automatische test**: Code die andere code uitvoert en controleert of het resultaat klopt.
- **Vitest**: Een testprogramma dat samenwerkt met Vite.
- **React Testing Library**: Een library die een component tekent in een testomgeving en ze laat doorzoeken zoals een gebruiker dat doet: op zichtbare tekst en op rol.
- **jsdom**: Een nagebootste browser die in Node.js draait.
- **jest-dom**: Een verzameling extra controles, zoals `toBeInTheDocument()`.
- **describe, it en expect**: `describe` groepeert tests, `it` is één test, `expect` controleert één verwachting.
- **Testbare structuur**: Logica in zuivere functies, los van de componenten.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\22-testen`:

```
npm ci
npm run dev
```

Tests uitvoeren:

```
npm test
```

## Verwacht resultaat

De terminal toont in het groen: Test Files 4 passed (4) en Tests 15 passed (15).

## Nieuwe bestanden

- `src/components/StockBadge.test.tsx`
- `src/context/cartReducer.test.ts`
- `src/test/setup.ts`
- `src/utils/filterProducts.test.ts`
- `src/utils/formatPrice.test.ts`

## Gewijzigde bestanden

- `package.json`
- `vite.config.ts`

## Bekende foutmeldingen

- **ReferenceError: document is not defined** Oorzaak: De testomgeving is niet ingesteld op jsdom. Oplossing: Controleer het blok `test` in `vite.config.ts`.
- **Property 'toBeInTheDocument' does not exist ... of: Invalid Chai property: toBeInTheDocument** Oorzaak: Het setupbestand wordt niet geladen. Oplossing: Controleer de naam en plaats van `src/test/setup.ts` en de regel `setupFiles`.
- **Missing script: "test"** Oorzaak: Het script staat niet in package.json. Oplossing: Voeg `"test": "vitest run",` toe aan het blok scripts.

## Controle

- [ ] `npm test` toont 15 geslaagde tests.
- [ ] Ik heb een test zien mislukken en kon de foutmelding lezen.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Omdat je ze zo kan testen zonder de component te tekenen.
