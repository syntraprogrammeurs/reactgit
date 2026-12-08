# 02 Je eerste React-project

**Leerdoel:** Na dit hoofdstuk kan je met Vite een nieuw React-project aanmaken, starten in de browser en een eerste herstelpunt maken met Git.

## Nieuwe begrippen

- **React**: Een JavaScript-library waarmee je een webpagina opbouwt uit kleine, herbruikbare stukken die componenten heten.
- **Vite**: Een hulpmiddel dat je project start tijdens het ontwikkelen en het later omzet naar bestanden die een browser begrijpt.
- **TypeScript**: JavaScript met types. Een type zegt welk soort waarde iets is, bijvoorbeeld tekst of een getal.
- **Developmentserver**: Een klein programma dat jouw project aanbiedt aan je browser, alleen op jouw computer.
- **localhost en poort**: `localhost` is de naam van je eigen computer. Het getal erachter, zoals `5173`, is de poort: het loket waarop een programma luistert.
- **node_modules**: De map waarin npm alle packages van je project zet.
- **Repository en commit**: Een repository is een projectmap die door Git gevolgd wordt. Een commit is een herstelpunt met een korte beschrijving.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\02-eerste-react-project`:

```
npm ci
npm run dev
```

## Verwacht resultaat

De browser toont de startpagina van Vite met een teller. In de terminal staat geen rode tekst.

## Nieuwe bestanden

- `.gitignore`
- `.oxlintrc.json`
- `index.html`
- `package.json`
- `public/favicon.svg`
- `public/icons.svg`
- `src/App.css`
- `src/App.tsx`
- `src/assets/hero.png`
- `src/assets/react.svg`
- `src/assets/vite.svg`
- `src/index.css`
- `src/main.tsx`
- `tsconfig.app.json`
- `tsconfig.json`
- `tsconfig.node.json`
- `vite.config.ts`

## Bekende foutmeldingen

- **npm error could not determine executable to run, of het project krijgt een verkeerde template.** Oorzaak: Het dubbele streepje `--` voor `--template` ontbreekt. Oplossing: Verwijder de map `techstore` en typ het commando opnieuw, exact zoals in de cursus.
- **Port 5173 is in use, trying another one...** Oorzaak: Er draait al een developmentserver in een ander terminalvenster. Oplossing: Dit is geen fout. Gebruik het adres dat Vite nu toont, of stop de andere server met Ctrl + C.
- **De pagina blijft leeg of de browser meldt dat de site niet bereikbaar is.** Oorzaak: De developmentserver draait niet meer. Oplossing: Kijk in de terminal. Typ opnieuw `npm run dev` in de map `C:\react\techstore`.

## Controle

- [ ] De map `C:\react\techstore` bestaat en is geopend in VS Code.
- [ ] `npm run dev` start zonder fouten.
- [ ] De teller op de pagina werkt.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Het installeert de packages die in package.json staan in de map node_modules.
