# 08 TypeScript-types en het Product-object

**Leerdoel:** Na dit hoofdstuk kan je samenhangende gegevens groeperen in één object met een eigen type, en dat object als één prop doorgeven.

## Nieuwe begrippen

- **Object**: Een verzameling van eigenschappen die bij elkaar horen, tussen accolades. Bijvoorbeeld `{ id: 1, name: "Gaming Mouse" }`.
- **Eigen type**: Een type dat je zelf een naam geeft, zoals `Product`.
- **import type**: Een import die alleen een type ophaalt.
- **Geldbedragen in centen**: We bewaren € 49,99 als het gehele getal `4999`.
- **Hulpfunctie (utility)**: Een kleine functie die één taak doet en niets met React te maken heeft.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\08-typescript-types`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Twee kaarten: Gaming Mouse voor € 49,99 en Mechanical Keyboard voor € 89,99.

## Nieuwe bestanden

- `src/types/product.ts`
- `src/utils/formatPrice.ts`

## Gewijzigde bestanden

- `src/App.tsx`
- `src/components/ProductCard.tsx`

## Bekende foutmeldingen

- **'Product' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.** Oorzaak: Je schreef `import { Product }` zonder het woord type. Oplossing: Schrijf `import type { Product } from "../types/product";`.
- **Property 'stock' is missing in type ...** Oorzaak: Een product-object mist een eigenschap uit het type. Oplossing: Voeg de ontbrekende eigenschap toe aan het object.

## Controle

- [ ] `src/types/product.ts` en `src/utils/formatPrice.ts` bestaan.
- [ ] ProductCard ontvangt één prop `product`.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Omdat rekenen met kommagetallen afrondingsfouten geeft.
