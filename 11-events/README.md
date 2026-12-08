# 11 Events: reageren op een klik

**Leerdoel:** Na dit hoofdstuk kan je een knop laten reageren op een klik met onClick en een event handler.

## Nieuwe begrippen

- **Event**: Iets wat de gebruiker doet: klikken, typen, een formulier verzenden.
- **Event handler**: Een functie die uitgevoerd wordt wanneer een event gebeurt. De naam begint volgens afspraak met `handle`.
- **onClick**: De prop waarmee je een event handler aan een element koppelt.
- **console.log**: Een functie die een bericht schrijft in de Console van de Developer Tools.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\11-events`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Zes knoppen In winkelwagen. Vijf zijn gekleurd, die van de Wireless Headset is grijs. Elke klik op een gekleurde knop geeft één regel in de Console.

## Gewijzigde bestanden

- `src/components/ProductCard.tsx`

## Bekende foutmeldingen

- **De Console toont zes berichten zodra de pagina laadt, zonder te klikken.** Oorzaak: Er staat `onClick={handleAddToCart()}` met haakjes. Oplossing: Verwijder de haakjes.
- **Er verschijnt niets in de Console.** Oorzaak: Je kijkt in de terminal van VS Code in plaats van in de browser. Oplossing: `console.log` in React-code schrijft naar de Console van de browser. Druk daar op F12.

## Controle

- [ ] Een klik geeft een bericht in de Console van de browser.
- [ ] De knop van het uitverkochte product is uitgeschakeld.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. De eerste geeft de functie door, de tweede voert ze meteen uit.
