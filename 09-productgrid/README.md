# 09 ProductGrid: lijsten tonen met map en keys

**Leerdoel:** Na dit hoofdstuk kan je een array van gegevens omzetten naar een lijst van componenten met map(), en weet je waarom elk element een key nodig heeft.

## Nieuwe begrippen

- **Array**: Een geordende lijst van waarden tussen vierkante haken. `Product[]` betekent: een lijst van producten.
- **map()**: Een functie van een array die voor elk element iets nieuws teruggeeft en zo een nieuwe array maakt.
- **Arrow function**: Een korte schrijfwijze voor een functie: `(product) => ...`. Links staat wat de functie ontvangt, rechts wat ze teruggeeft.
- **key**: Een speciale prop met een unieke waarde voor elk element van een lijst.
- **Lokale gegevens**: Gegevens die in een bestand van je project staan in plaats van in een database.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\09-productgrid`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Zes kaarten in een raster van drie kolommen op een breed scherm: Gaming Mouse, Mechanical Keyboard, Wireless Headset, 27 inch Monitor, Gaming Laptop en USB-C Hub.

## Nieuwe bestanden

- `src/components/ProductGrid.tsx`
- `src/data/products.ts`

## Gewijzigde bestanden

- `src/App.tsx`

## Bekende foutmeldingen

- **Each child in a list should have a unique "key" prop. (in de Console van de browser)** Oorzaak: De ProductCard binnen map() heeft geen key. Oplossing: Voeg `key={product.id}` toe aan `<ProductCard ... />`.
- **products.map is not a function** Oorzaak: Je geeft geen array door aan ProductGrid. Oplossing: Controleer in App.tsx of er `products={products}` staat.

## Controle

- [ ] `src/data/products.ts` bevat zes producten.
- [ ] De Console toont geen waarschuwing over keys.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Om elk element te herkennen wanneer de lijst verandert.
