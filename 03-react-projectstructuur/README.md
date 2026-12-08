# 03 De React-projectstructuur begrijpen

**Leerdoel:** Na dit hoofdstuk kan je van elk bestand in je project zeggen waarvoor het dient, en kan je uitleggen hoe React in de browser terechtkomt.

## Nieuwe begrippen

- **index.html**: De enige HTML-pagina van je project. Ze bevat een lege `<div id="root">` en een verwijzing naar `src/main.tsx`.
- **main.tsx**: Het startbestand van je React-code.
- **createRoot**: Een functie van React die een HTML-element kiest als plek waar React de pagina beheert.
- **App.tsx**: De bovenste component van je applicatie.
- **package.json**: Het paspoort van je project: de naam, de scripts (zoals `dev` en `build`) en de lijst van packages.
- **package-lock.json**: Een automatisch bestand met de exacte versie van elk geïnstalleerd package.
- **tsconfig.json**: De instellingen van TypeScript.
- **vite.config.ts**: De instellingen van Vite.
- **Hot Module Replacement**: Vite vervangt in de browser alleen het stukje code dat je net opgeslagen hebt, zonder de hele pagina te herladen.
- **StrictMode**: Een hulpcomponent van React die tijdens het ontwikkelen extra controles uitvoert.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\03-react-projectstructuur`:

```
npm ci
npm run dev
```

## Verwacht resultaat

De browser toont alleen de zwarte titel TECHSTORE op een witte achtergrond. Het tabblad heet TECHSTORE.

## Gewijzigde bestanden

- `index.html`
- `src/App.tsx`
- `src/index.css`

## Verwijderde bestanden

- `public/icons.svg`
- `src/App.css`
- `src/assets/hero.png`
- `src/assets/react.svg`
- `src/assets/vite.svg`

## Bekende foutmeldingen

- **Failed to resolve import "./App.css" from "src/App.tsx".** Oorzaak: Je verwijderde App.css, maar App.tsx importeert het bestand nog. Oplossing: Vervang de volledige inhoud van `src/App.tsx` door de code uit dit hoofdstuk.
- **De pagina toont nog de oude startpagina.** Oorzaak: Het bestand is niet opgeslagen. In VS Code zie je dan een bolletje op het tabblad. Oplossing: Klik in het bestand en druk op Ctrl + S.

## Controle

- [ ] `src/App.css`, `src/assets` en `public/icons.svg` zijn verwijderd.
- [ ] Ik kan de vijf stappen van het opstartproces opnoemen.
- [ ] `npm run build` eindigt zonder fouten.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. main.tsx
