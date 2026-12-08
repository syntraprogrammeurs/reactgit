# 07 Props begrijpen

**Leerdoel:** Na dit hoofdstuk kan je gegevens doorgeven aan een component met props, en kan je dezelfde component gebruiken voor verschillende producten.

## Nieuwe begrippen

- **Props**: De gegevens die een component ontvangt van de component die haar gebruikt. Props is kort voor properties.
- **Type**: Een beschrijving van de vorm van gegevens. `name: string` betekent: er is een eigenschap name en dat is tekst.
- **Destructuring**: Een korte schrijfwijze om eigenschappen uit een object te halen. `{ name, price }` haalt name en price uit het props-object.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\07-props`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Drie kaarten naast elkaar op een breed scherm: Gaming Mouse (€ 49,99), Mechanical Keyboard (€ 89,99) en Wireless Headset (€ 79,99), elk met een eigen afbeelding.

## Gewijzigde bestanden

- `src/App.tsx`
- `src/components/ProductCard.tsx`

## Bekende foutmeldingen

- **Property 'price' is missing in type ... but required in type 'ProductCardProps'.** Oorzaak: Je gebruikt ProductCard zonder alle verplichte props. Oplossing: Geef de ontbrekende prop mee, bijvoorbeeld `price="€ 49,99"`.
- **Elke kaart toont dezelfde naam.** Oorzaak: In ProductCard.tsx staat nog vaste tekst in plaats van `{name}`. Oplossing: Vervang de vaste tekst door de prop tussen accolades.

## Controle

- [ ] ProductCard bevat geen vaste productnaam meer.
- [ ] Ik kan uitleggen wat `{ name, price, image }: ProductCardProps` betekent.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Om gegevens aan een component door te geven.
