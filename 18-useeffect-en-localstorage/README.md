# 18 useEffect en localStorage: de winkelwagen bewaren

**Leerdoel:** Na dit hoofdstuk kan je met useEffect je component synchroniseren met iets buiten React, en kan je gegevens bewaren in de browser met localStorage.

## Nieuwe begrippen

- **Effect**: Code die uitgevoerd wordt nadat React de pagina getekend heeft, om iets buiten React bij te werken.
- **useEffect**: De hook waarmee je een effect vastlegt. Je geeft een functie en een lijst van afhankelijkheden mee.
- **Dependency array**: De lijst tussen vierkante haken na het effect. React voert het effect opnieuw uit wanneer een waarde uit die lijst veranderd is.
- **localStorage**: Een kleine opslagruimte in de browser, per website. Wat je erin zet, blijft bewaard na herladen en afsluiten.
- **JSON**: Een tekstformaat om gegevens voor te stellen. `JSON.stringify` maakt van een object tekst, `JSON.parse` maakt van tekst weer een object.
- **try en catch**: Een structuur die een fout opvangt in plaats van het programma te laten stoppen.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\18-useeffect-en-localstorage`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Na F5 staan dezelfde producten met dezelfde aantallen in de winkelwagen. De titel van het tabblad toont het aantal tussen haakjes, of alleen TECHSTORE bij een lege winkelwagen.

## Nieuwe bestanden

- `src/utils/cartStorage.ts`

## Gewijzigde bestanden

- `src/context/CartProvider.tsx`

## Bekende foutmeldingen

- **In de Console verschijnt alles twee keer bij de start.** Oorzaak: StrictMode voert effecten tijdens het ontwikkelen opzettelijk twee keer uit om fouten op te sporen. Oplossing: Dat is normaal en gebeurt niet in de productiebuild.
- **De winkelwagen toont oude of vreemde gegevens.** Oorzaak: In localStorage staat nog een oude versie. Oplossing: Open Application, Local storage, klik met de rechtermuisknop op `techstore-cart` en kies Delete. Herlaad de pagina.

## Controle

- [ ] De winkelwagen overleeft F5.
- [ ] Ik zie `techstore-cart` in de Developer Tools.
- [ ] Ik kan uitleggen waarvoor de dependency array dient.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Alleen wanneer items veranderd is sinds de vorige render.
