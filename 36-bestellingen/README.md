# 36 Bestellingen plaatsen en bekijken

**Leerdoel:** Na dit hoofdstuk kan je een datamodel uitbreiden met een nieuwe migratie, meerdere databasewijzigingen bundelen in een transactie, prijzen betrouwbaar op de server berekenen en de bestelgeschiedenis van een gebruiker tonen.

## Nieuwe begrippen

- **Transactie**: Een reeks databasewijzigingen die samen slagen of samen mislukken.
- **Prijs berekenen op de server**: De client stuurt alleen welke producten hij wil en hoeveel. De server zoekt de prijzen op in de database en berekent het totaal.
- **Voorwaardelijke update**: Een UPDATE die alleen rijen wijzigt die aan een voorwaarde voldoen: verlaag de voorraad, maar alleen als er genoeg is.
- **Geneste validatie**: Een DTO dat een lijst van andere DTO's bevat. `@ValidateNested` controleert ook elk element van de lijst.
- **Eigen gegevens afschermen**: Het adres `/orders/mine` gebruikt het id uit het token, niet een id uit het adres.
- **Schema-evolutie**: Een bestaand datamodel wijzigen met een nieuwe migratie.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\36-bestellingen\backend`:

```
copy .env.example .env
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

In de map `C:\react\36-bestellingen\frontend`:

```
copy .env.example .env
npm ci
npm run dev
```

## Verwacht resultaat

Bestellen zonder aanmelden leidt naar de aanmeldpagina en daarna terug naar Afrekenen.
Na een bestelling: lege winkelwagen, melding, lagere voorraad.
Mijn bestellingen toont de bestelling met de juiste prijs, ook wanneer de winkelwagen in de browser gemanipuleerd werd.
Een bestelling met een uitverkocht product geeft: Er is niet genoeg voorraad van ...
21 e2e-tests in de backend en 20 tests in de frontend slagen.

## Nieuwe bestanden

- `backend/prisma/migrations/20261206160000_add_shipping_address/migration.sql`
- `backend/src/orders/dto/create-order.dto.ts`
- `backend/src/orders/order.ts`
- `backend/src/orders/orders.controller.ts`
- `backend/src/orders/orders.module.ts`
- `backend/src/orders/orders.service.ts`
- `frontend/src/features/orders/OrdersPage.tsx`
- `frontend/src/features/orders/ordersApi.ts`
- `frontend/src/features/orders/types.ts`
- `frontend/src/features/orders/useOrders.ts`

## Gewijzigde bestanden

- `backend/prisma/schema.prisma`
- `backend/src/app.module.ts`
- `backend/test/app.e2e-spec.ts`
- `frontend/src/App.tsx`
- `frontend/src/features/auth/AccountPage.tsx`
- `frontend/src/features/checkout/CheckoutPage.tsx`
- `frontend/src/features/checkout/ThankYouPage.tsx`
- `frontend/src/features/checkout/validateCheckout.ts`

## Bekende foutmeldingen

- **The column Order.fullName does not exist** Oorzaak: De nieuwe migratie is niet uitgevoerd. Oplossing: Voer `npx prisma migrate dev` uit.
- **Property 'fullName' is missing in type ... bij order.create** Oorzaak: De Prisma Client is niet opnieuw gegenereerd na de schemawijziging. Oplossing: Voer `npx prisma generate` uit.
- **409 Er is niet genoeg voorraad van Gaming Laptop.** Oorzaak: De winkelwagen in de browser bevat meer stuks dan er nog zijn, bijvoorbeeld na eerdere testbestellingen. Oplossing: Voer `npx prisma db seed` uit om de voorraad te herstellen. Let op: dat wist ook de bestellingen en de zelf aangemaakte accounts.

## Controle

- [ ] De tweede migratie is uitgevoerd.
- [ ] Een bestelling verlaagt de voorraad en verschijnt onder Mijn bestellingen.
- [ ] Een gemanipuleerde prijs in de browser heeft geen effect op het aangerekende bedrag.
- [ ] Ik kan uitleggen waarom de bestelling in een transactie gebeurt.
- [ ] Alle tests slagen.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Omdat de server de prijzen zelf uit de database haalt en een client niet te vertrouwen is.
