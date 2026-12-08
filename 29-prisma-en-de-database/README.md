# 29 Prisma: de backend praat met de database

**Leerdoel:** Na dit hoofdstuk kan je met Prisma een datamodel beschrijven, een migratie uitvoeren, de database vullen met seeddata en vanuit NestJS gegevens opvragen via een repository.

## Nieuwe begrippen

- **ORM**: Object-Relational Mapper: een hulpmiddel waarmee je rijen uit een database als gewone objecten in je code gebruikt.
- **Prisma**: De ORM die we gebruiken. Het bestaat uit een CLI (commando's), een schema-bestand en een client (de code waarmee je query's uitvoert).
- **Prisma-schema**: Het bestand `prisma/schema.prisma` waarin je met `model` beschrijft welke tabellen en kolommen er zijn.
- **Migratie**: Een SQL-bestand dat de database van de ene vorm naar de volgende brengt. Prisma schrijft het voor jou en onthoudt welke migraties al uitgevoerd zijn.
- **Prisma Client**: De gegenereerde code waarmee je query's schrijft, zoals `prisma.product.findMany()`.
- **Seeding**: De database vullen met startgegevens via een script.
- **Prisma Studio**: Een webpagina van Prisma waarmee je de gegevens in je tabellen bekijkt en aanpast.
- **Environment variable en .env**: Een instelling die buiten de code staat. Het bestand `.env` bevat ze als regels van de vorm `NAAM=waarde`.
- **Repository**: Een class die alle databasevragen voor één soort gegeven bundelt.
- **Promise, async en await**: Een Promise is een belofte dat een resultaat later komt. `await` wacht op dat resultaat. Een functie die `await` gebruikt, krijgt het woord `async`.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\29-prisma-en-de-database\backend`:

```
copy .env.example .env
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

In de map `C:\react\29-prisma-en-de-database\frontend`:

```
npm ci
npm run dev
```

## Verwacht resultaat

TablePlus toont in de database `techstore` zes tabellen plus `_prisma_migrations`.
`http://localhost:3000/products` geeft zes producten uit de database.
Een wijziging in TablePlus is meteen zichtbaar in het antwoord van de API.
3 unit-tests en 5 e2e-tests slagen.

## Nieuwe bestanden

- `backend/.env.example`
- `backend/prisma/migrations/20261206150000_init/migration.sql`
- `backend/prisma/migrations/migration_lock.toml`
- `backend/prisma/schema.prisma`
- `backend/prisma/seed.ts`
- `backend/prisma7.config.ts`
- `backend/src/prisma/prisma.module.ts`
- `backend/src/prisma/prisma.service.ts`
- `backend/src/products/products.repository.ts`

## Gewijzigde bestanden

- `backend/.gitignore`
- `backend/package-lock.json`
- `backend/package.json`
- `backend/src/app.module.ts`
- `backend/src/main.ts`
- `backend/src/products/products.controller.ts`
- `backend/src/products/products.module.ts`
- `backend/src/products/products.service.spec.ts`
- `backend/src/products/products.service.ts`
- `backend/test/app.e2e-spec.ts`

## Bekende foutmeldingen

- **Error: P1000 Authentication failed against database server** Oorzaak: De gebruiker of het wachtwoord in `.env` klopt niet. Oplossing: Controleer `DATABASE_URL`. De gebruiker `techstore` werd aangemaakt in hoofdstuk 26.
- **Error: P1001 Can't reach database server at localhost:5432** Oorzaak: PostgreSQL draait niet. Oplossing: Start de dienst `postgresql-x64-...` in de app Services.
- **Error: P1000 Authentication failed** Oorzaak: De poort in `.env` wijst naar een andere PostgreSQL dan die waarin je de gebruiker `techstore` hebt gemaakt, of het wachtwoord klopt niet. Oplossing: Voer in TablePlus `SHOW port;` uit en zet dat getal in `DATABASE_URL`.
- **Error: P3014 Prisma Migrate could not create the shadow database** Oorzaak: De gebruiker mist het recht om databases aan te maken. Oplossing: Voer in TablePlus als `postgres` uit: `ALTER USER techstore CREATEDB;`
- **Cannot find module '../generated/prisma/client.js'** Oorzaak: De Prisma Client is nog niet gegenereerd. Oplossing: Voer `npx prisma generate` uit.
- **The table public.Product does not exist** Oorzaak: De migratie is niet uitgevoerd op deze database. Oplossing: Voer `npx prisma migrate dev` uit.

## Controle

- [ ] De migratie is uitgevoerd en de zes tabellen bestaan.
- [ ] De seed zet zes producten in de database.
- [ ] De API haalt de producten uit PostgreSQL.
- [ ] `.env` staat niet in Git.
- [ ] Alle tests slagen.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Omdat de service zo niet hoeft te weten hoe de gegevens opgehaald worden en apart getest kan worden.
