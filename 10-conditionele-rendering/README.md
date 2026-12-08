# 10 Conditionele rendering

**Leerdoel:** Na dit hoofdstuk kan je een component iets anders laten tonen afhankelijk van een voorwaarde, met if, met de ternary operator en met &&.

## Nieuwe begrippen

- **Conditionele rendering**: Iets tonen of niet tonen afhankelijk van een voorwaarde.
- **if met vroege return**: Een component mag op meerdere plaatsen `return` gebruiken. De eerste return die bereikt wordt, bepaalt wat getoond wordt.
- **Ternary operator**: `voorwaarde ? A : B`. Is de voorwaarde waar, dan krijg je A, anders B.
- **Logische EN (&&)**: `voorwaarde && <p>...</p>`. Het element wordt alleen getoond als de voorwaarde waar is.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\10-conditionele-rendering`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Gaming Mouse, Mechanical Keyboard en USB-C Hub: groen label Op voorraad.
27 inch Monitor: oranje label Nog maar 3 op voorraad. Gaming Laptop: Nog maar 2 op voorraad.
Wireless Headset: rood label Uitverkocht, vage afbeelding en de zin Binnenkort opnieuw verkrijgbaar.

## Nieuwe bestanden

- `src/components/StockBadge.tsx`

## Gewijzigde bestanden

- `src/components/ProductCard.tsx`

## Bekende foutmeldingen

- **Op de pagina staat een losse 0.** Oorzaak: Je schreef `{product.stock && ...}`. Bij 0 toont React het getal 0. Oplossing: Gebruik links van && altijd een echte vergelijking, zoals `product.stock > 0 &&`.
- **Alle producten tonen Uitverkocht.** Oorzaak: Je schreef `stock = 0` (toekennen) in plaats van `stock === 0` (vergelijken). Oplossing: Gebruik drie gelijkheidstekens.

## Controle

- [ ] Ik zie de drie soorten voorraadlabels.
- [ ] Ik ken het verschil tussen een ternary en &&.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Wanneer je iets alleen wil tonen als een voorwaarde waar is.
