# 04 JSX en TSX

**Leerdoel:** Na dit hoofdstuk kan je JSX schrijven, JavaScript-waarden tonen met accolades en de belangrijkste verschillen met HTML opnoemen.

## Nieuwe begrippen

- **JSX**: Een schrijfwijze waarmee je HTML-achtige code rechtstreeks in JavaScript zet.
- **TSX**: JSX in een TypeScript-bestand. Zulke bestanden eindigen op `.tsx`.
- **Accolades in JSX**: Tussen `{` en `}` staat JavaScript: een variabele, een berekening of een functie-aanroep.
- **className**: Het JSX-woord voor het HTML-attribuut `class`.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\04-jsx-en-tsx`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Titel: TECHSTORE
Welkom bij onze webshop voor technologieproducten.
Vandaag staan er 6 producten in de kijker.
Twee keer zoveel zou 12 producten zijn.

## Gewijzigde bestanden

- `src/App.tsx`

## Bekende foutmeldingen

- **JSX expressions must have one parent element.** Oorzaak: Je return bevat twee elementen naast elkaar. Oplossing: Zet er één omhullend element rond, bijvoorbeeld `<main>` ... `</main>`.
- **De pagina toont letterlijk {productCount}.** Oorzaak: De accolades staan binnen aanhalingstekens. Oplossing: Haal de aanhalingstekens weg. Tekst tussen aanhalingstekens is gewone tekst.

## Controle

- [ ] Ik kan drie verschillen tussen HTML en JSX opnoemen.
- [ ] Ik weet waarom een component één omhullend element teruggeeft.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Je zet de naam tussen accolades.
