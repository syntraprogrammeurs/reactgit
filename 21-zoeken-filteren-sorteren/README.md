# 21 Zoeken, filteren en sorteren

**Leerdoel:** Na dit hoofdstuk kan je een lijst filteren en sorteren op basis van state, een lege toestand tonen en met useRef een element op de pagina aanspreken.

## Nieuwe begrippen

- **Filteren als derived state**: De zichtbare producten worden bij elke render berekend uit de volledige lijst en de filterwaarden.
- **Empty state**: Wat je toont wanneer er niets te tonen is.
- **useRef**: Een hook die een verwijzing bewaart naar een element op de pagina, of naar een waarde die geen render mag veroorzaken.
- **toSorted()**: Een arrayfunctie die een gesorteerde kopie teruggeeft.
- **Set**: Een verzameling waarin elke waarde maar één keer voorkomt.
- **Scheiding van UI en logica**: De regels voor filteren en sorteren staan in een gewoon TypeScript-bestand, niet in de component.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\21-zoeken-filteren-sorteren`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Zonder filters: de tekst 6 van 6 producten en zes kaarten in alfabetische volgorde.
Zoeken op mouse: 1 van 6 producten.
Zoeken op koelkast: Geen producten gevonden. Pas je zoekterm of filters aan.

## Nieuwe bestanden

- `src/components/ProductFilters.tsx`
- `src/utils/filterProducts.ts`

## Gewijzigde bestanden

- `src/pages/HomePage.tsx`

## Bekende foutmeldingen

- **De volgorde van de producten verandert op een vreemde manier na het sorteren.** Oorzaak: Je gebruikte `sort()` en wijzigde daarmee de gedeelde array. Oplossing: Gebruik `toSorted()`.
- **Type 'string' is not assignable to type 'SortOption'.** Oorzaak: De waarde van een keuzelijst is voor TypeScript gewone tekst. Oplossing: Schrijf `event.target.value as SortOption`, zoals in de cursus.

## Controle

- [ ] Zoeken, filteren op categorie en sorteren werken samen.
- [ ] De lege toestand verschijnt.
- [ ] Filters wissen zet de cursor in het zoekveld.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Omdat ze volledig te berekenen is uit de producten en de filterwaarden.
