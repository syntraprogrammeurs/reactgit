# 12 useState: een component die onthoudt

**Leerdoel:** Na dit hoofdstuk kan je met useState gegevens bewaren in een component en begrijp je waarom React de pagina opnieuw tekent wanneer state verandert.

## Nieuwe begrippen

- **State**: Gegevens die een component onthoudt en die kunnen veranderen terwijl de pagina open staat.
- **Hook**: Een speciale functie van React waarvan de naam begint met `use`. Met een hook geef je een component een extra mogelijkheid.
- **useState**: Een hook die een waarde bewaart en een functie geeft om die waarde te wijzigen.
- **Renderen**: React voert de functie van je component uit om te weten wat er op het scherm moet staan.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\12-usestate`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Na drie klikken bij de Gaming Mouse staat onder die knop: 3 keer toegevoegd. De andere kaarten tonen niets of hun eigen aantal.

## Gewijzigde bestanden

- `src/components/ProductCard.tsx`

## Bekende foutmeldingen

- **Cannot assign to 'count' because it is a constant.** Oorzaak: Je probeert `count` rechtstreeks te wijzigen. Oplossing: Gebruik `setCount(count + 1)`.
- **React Hook "useState" is called conditionally.** Oorzaak: useState staat binnen een if. Oplossing: Zet de regel met useState bovenaan in de component.

## Controle

- [ ] Elke kaart telt haar eigen kliks.
- [ ] Ik kan de vijf stappen van de rendercyclus uitleggen.
- [ ] De React Developer Tools tonen de state van een ProductCard.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Omdat React alleen bij een wijziging via de set-functie de pagina opnieuw tekent.
