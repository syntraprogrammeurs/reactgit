# 24 Eindopdracht: favorieten

**Leerdoel:** In deze opdracht bouw je zelfstandig een nieuwe feature en pas je alles toe wat je geleerd hebt: componenten, props, events, state, Context, een custom hook, localStorage, routing en een test.

## Benodigde voorkennis

Hoofdstuk 01 tot en met 23.

## Installeren en starten

In de map `C:\react\24-eindopdracht-favorieten`:

```
npm ci
npm run dev
```

Tests uitvoeren:

```
npm test
```

## Verwacht resultaat

Elke kaart heeft een favorietenknop.
De kopbalk toont het aantal favorieten.
`/favorieten` toont alleen de gekozen producten.
Na F5 zijn de favorieten er nog.
`npm test` toont 16 geslaagde tests in 5 bestanden bij de referentieoplossing.

## Nieuwe bestanden

- `src/features/favorites/FavoriteButton.tsx`
- `src/features/favorites/FavoritesContext.ts`
- `src/features/favorites/FavoritesPage.tsx`
- `src/features/favorites/FavoritesProvider.tsx`
- `src/features/favorites/favorites.test.tsx`
- `src/features/favorites/favoritesStorage.ts`
- `src/features/favorites/useFavorites.ts`

## Gewijzigde bestanden

- `src/App.tsx`
- `src/features/products/ProductCard.tsx`
- `src/main.tsx`
- `src/shared/Header.tsx`

## Bekende foutmeldingen

- **Error: useFavorites moet binnen een FavoritesProvider gebruikt worden.** Oorzaak: De provider staat niet rond de applicatie. Oplossing: Voeg `<FavoritesProvider>` toe in `main.tsx`.

## Controle

- [ ] Alle zeven onderdelen van de opdracht werken.
- [ ] Alle beoordelingscriteria zijn afgevinkt.
- [ ] Ik heb mijn oplossing vergeleken met de referentieoplossing.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.
