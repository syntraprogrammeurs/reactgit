# 31 Frontend en backend verbinden

**Leerdoel:** Na dit hoofdstuk kan je vanuit React gegevens ophalen bij je eigen API met fetch, de aanvragen bundelen in een API-servicelaag, en loading en error states tonen.

## Nieuwe begrippen

- **fetch**: Een ingebouwde functie van de browser die een HTTP-request verstuurt en een Promise teruggeeft.
- **API-servicelaag**: Een of meer bestanden die alle aanroepen naar de backend bundelen. Componenten gebruiken functies zoals `fetchProducts()` en weten niets van adressen of headers.
- **Request abstraction**: Eén hulpfunctie, bij ons `apiRequest`, die elke request op dezelfde manier verstuurt en fouten op dezelfde manier afhandelt.
- **CORS**: Cross-Origin Resource Sharing. Een browser blokkeert standaard requests van de ene oorsprong (localhost:5173) naar een andere (localhost:3000). De server moet uitdrukkelijk zeggen welke oorsprong toegelaten is.
- **Environment variable in Vite**: Een instelling in het bestand `.env` van de frontend. Alleen namen die met `VITE_` beginnen, zijn beschikbaar in je code via `import.meta.env`.
- **Loading state**: Wat je toont terwijl het antwoord onderweg is.
- **Error state**: Wat je toont wanneer de aanvraag mislukt.
- **Generics**: Een type met een invulplek, geschreven tussen punthaken. `apiRequest<Product[]>` zegt: deze aanroep geeft een lijst van producten terug.
- **Cleanup van een effect**: De functie die je uit een effect teruggeeft. React voert ze uit wanneer de component verdwijnt of voor het effect opnieuw loopt.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\31-frontend-en-backend-verbinden\backend`:

```
copy .env.example .env
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

In de map `C:\react\31-frontend-en-backend-verbinden\frontend`:

```
copy .env.example .env
npm ci
npm run dev
```

## Verwacht resultaat

De zes producten komen uit de database.
Het tabblad Network toont een request naar `http://localhost:3000/products` met status 200.
Zonder backend: de melding De server is niet bereikbaar. Controleer of de backend draait.
`npm test` in frontend: 15 tests slagen.

## Nieuwe bestanden

- `frontend/.env.example`
- `frontend/src/features/products/productsApi.ts`
- `frontend/src/shared/ErrorState.tsx`
- `frontend/src/shared/LoadingState.tsx`
- `frontend/src/shared/api/apiClient.ts`
- `frontend/src/shared/useApiData.ts`
- `frontend/src/test/fixtures.ts`

## Gewijzigde bestanden

- `backend/.env.example`
- `backend/src/app.setup.ts`
- `frontend/.gitignore`
- `frontend/src/features/cart/cartReducer.test.ts`
- `frontend/src/features/products/HomePage.tsx`
- `frontend/src/features/products/ProductDetailPage.tsx`
- `frontend/src/features/products/filterProducts.test.ts`
- `frontend/src/features/products/types.ts`

## Verwijderde bestanden

- `frontend/src/features/products/products.ts`

## Bekende foutmeldingen

- **Access to fetch at 'http://localhost:3000/products' from origin 'http://localhost:5173' has been blocked by CORS policy** Oorzaak: De backend laat de frontend niet toe. Oplossing: Controleer `enableCors` in `app.setup.ts` en `FRONTEND_URL` in `backend/.env`. Herstart de backend.
- **De producten blijven laden of er komt een fout terwijl de backend draait.** Oorzaak: `VITE_API_URL` ontbreekt of de developmentserver is niet herstart na het aanmaken van `.env`. Oplossing: Controleer `frontend/.env`, stop de frontend met Ctrl + C en start opnieuw.
- **Vite draait op poort 5174 en de API weigert de requests.** Oorzaak: Poort 5173 was bezet, dus Vite koos een andere. CORS laat alleen 5173 toe. Oplossing: Stop de andere developmentserver en start opnieuw.

## Controle

- [ ] De producten komen uit de API.
- [ ] De loading state en de error state werken.
- [ ] Componenten gebruiken nergens rechtstreeks fetch.
- [ ] Ik kan uitleggen wat CORS is.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: A. Omdat fetch bij een 404 of 500 geen fout gooit.
