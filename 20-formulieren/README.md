# 20 Formulieren en validatie

**Leerdoel:** Na dit hoofdstuk kan je een formulier bouwen met controlled inputs, de invoer valideren en duidelijke foutmeldingen tonen.

## Nieuwe begrippen

- **Controlled input**: Een invoerveld waarvan de waarde uit state komt. Elke toetsaanslag wijzigt de state, en de state bepaalt wat in het veld staat.
- **Validatie**: Controleren of invoer aan de regels voldoet.
- **preventDefault**: Een functie van een event die het standaardgedrag van de browser tegenhoudt.
- **Reguliere expressie**: Een patroon waarmee je tekst controleert, geschreven tussen schuine strepen.
- **useNavigate**: Een hook van React Router waarmee je vanuit code naar een andere pagina gaat.
- **Herbruikbare formuliercomponent**: Eén component voor label, invoerveld en foutmelding samen.
- **Toegankelijkheid van formulieren**: Elk veld heeft een `<label>` dat met `htmlFor` gekoppeld is aan het `id` van het veld. Foutmeldingen zijn gekoppeld met `aria-describedby`.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\20-formulieren`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Een leeg formulier verzenden toont vijf rode meldingen en rode randen.
Een postcode van drie cijfers geeft: Een Belgische postcode bestaat uit 4 cijfers.
Na een correcte bestelling: de pagina Bedankt voor je bestelling en een lege winkelwagen.
Ga je met een lege winkelwagen naar `/afrekenen`, dan staat er: Je winkelwagen is leeg.

## Nieuwe bestanden

- `src/components/TextField.tsx`
- `src/pages/CheckoutPage.tsx`
- `src/pages/ThankYouPage.tsx`
- `src/utils/validateCheckout.ts`

## Gewijzigde bestanden

- `src/App.tsx`
- `src/components/Cart.tsx`

## Bekende foutmeldingen

- **Ik kan niet typen in een veld.** Oorzaak: Het veld heeft een `value` maar geen werkende `onChange`. Oplossing: Controleer of `onChange` de state bijwerkt.
- **De pagina herlaadt bij het verzenden.** Oorzaak: `event.preventDefault()` ontbreekt. Oplossing: Zet het als eerste regel in `handleSubmit`.

## Controle

- [ ] De vijf foutmeldingen verschijnen bij een leeg formulier.
- [ ] Een geldige bestelling leidt naar de bedankpagina.
- [ ] Ik kan met de Tab-toets door alle velden lopen.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Een veld waarvan de waarde uit React state komt.
