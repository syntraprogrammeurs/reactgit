# 32 TanStack Query: server state beheren

**Leerdoel:** Na dit hoofdstuk kan je het verschil uitleggen tussen client state en server state, en kan je met TanStack Query gegevens ophalen, cachen en opnieuw opvragen.

## Nieuwe begrippen

- **Client state**: State die alleen in de browser bestaat: de zoekterm, de filters, de winkelwagen.
- **Server state**: Een kopie in de browser van gegevens die op de server wonen.
- **TanStack Query**: Een library die server state beheert: ophalen, cachen, verversen, opnieuw proberen.
- **Cache**: Een tijdelijk geheugen met antwoorden die al opgehaald zijn.
- **Query en queryKey**: Een query is een vraag om gegevens. De queryKey is een unieke naam voor die vraag, als een array: `["products"]` of `["products", 4]`.
- **queryFn**: De functie die de gegevens echt ophaalt. Bij ons zijn dat de functies uit de API-servicelaag.
- **staleTime**: Hoe lang gegevens als vers gelden. Daarna zijn ze verouderd (stale) en worden ze bij de volgende gelegenheid op de achtergrond ververst.
- **QueryClientProvider**: De Provider die de cache beschikbaar maakt voor de hele applicatie.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\32-tanstack-query\backend`:

```
copy .env.example .env
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

In de map `C:\react\32-tanstack-query\frontend`:

```
copy .env.example .env
npm ci
npm run dev
```

## Verwacht resultaat

De webshop werkt zoals voorheen.
Terugkeren naar de productlijst binnen 30 seconden veroorzaakt geen nieuwe request.
`useApiData.ts` bestaat niet meer.
15 tests slagen.

## Nieuwe bestanden

- `frontend/src/features/products/useProducts.ts`
- `frontend/src/shared/api/queryClient.ts`

## Gewijzigde bestanden

- `frontend/package-lock.json`
- `frontend/package.json`
- `frontend/src/features/products/HomePage.tsx`
- `frontend/src/features/products/ProductDetailPage.tsx`
- `frontend/src/main.tsx`

## Verwijderde bestanden

- `frontend/src/shared/useApiData.ts`

## Bekende foutmeldingen

- **No QueryClient set, use QueryClientProvider to set one** Oorzaak: `QueryClientProvider` staat niet rond de applicatie. Oplossing: Controleer `main.tsx`.
- **De foutmelding verschijnt pas na enkele seconden wanneer de backend uit staat.** Oorzaak: TanStack Query probeert het eerst één keer opnieuw, na een korte wachttijd. Oplossing: Dat is bedoeld. Bij een kortstondig netwerkprobleem merkt de gebruiker dan niets.

## Controle

- [ ] De producten worden opgehaald met useQuery.
- [ ] Ik kan het verschil tussen client state en server state uitleggen met een voorbeeld uit TECHSTORE.
- [ ] De cache werkt bij heen en weer navigeren.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Om te herkennen welke gegevens in de cache bij elkaar horen.
