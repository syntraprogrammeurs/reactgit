# 30 Product-CRUD, DTO's, validatie en Swagger

**Leerdoel:** Na dit hoofdstuk kan je een volledige CRUD-API bouwen, binnenkomende gegevens valideren met DTO's, de juiste statuscodes teruggeven en je API documenteren en uitproberen met Swagger.

## Nieuwe begrippen

- **CRUD**: Create, Read, Update, Delete: de vier basisbewerkingen op gegevens.
- **DTO**: Data Transfer Object: een class die beschrijft welke gegevens een request mag bevatten.
- **class-validator**: Een package met decorators zoals `@IsInt()` en `@Min(0)` waarmee je regels op de velden van een DTO zet.
- **ValidationPipe**: Een ingebouwde pipe van NestJS die elke binnenkomende body controleert tegen het DTO en bij een fout zelf een 400 terugstuurt.
- **whitelist**: Een instelling van ValidationPipe: velden die niet in het DTO staan, worden geweigerd.
- **Body**: De inhoud van een request. Bij POST en PATCH is dat JSON met de gegevens.
- **PATCH**: De HTTP-methode om een deel van iets te wijzigen. Je stuurt alleen de velden die veranderen.
- **Swagger en OpenAPI**: OpenAPI is een standaard om een REST API te beschrijven. Swagger UI maakt van die beschrijving een webpagina waarop je requests kan uitproberen.
- **Statuscode 201, 204 en 409**: 201 Created: iets nieuws is aangemaakt. 204 No Content: gelukt, er is niets terug te sturen. 409 Conflict: de vraag botst met de huidige toestand.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\30-product-crud-validatie-swagger\backend`:

```
copy .env.example .env
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

In de map `C:\react\30-product-crud-validatie-swagger\frontend`:

```
npm ci
npm run dev
```

## Verwacht resultaat

`/docs` toont de groepen App, products en categories.
Een geldig product toevoegen geeft 201, een negatieve prijs geeft 400, een onbekend veld geeft 400.
PATCH met alleen een prijs wijzigt alleen de prijs.
6 unit-tests en 8 e2e-tests slagen.

## Nieuwe bestanden

- `backend/src/app.setup.ts`
- `backend/src/categories/categories.controller.ts`
- `backend/src/categories/categories.module.ts`
- `backend/src/products/dto/create-product.dto.ts`
- `backend/src/products/dto/update-product.dto.ts`

## Gewijzigde bestanden

- `backend/package-lock.json`
- `backend/package.json`
- `backend/src/app.module.ts`
- `backend/src/main.ts`
- `backend/src/products/product.ts`
- `backend/src/products/products.controller.ts`
- `backend/src/products/products.repository.ts`
- `backend/src/products/products.service.spec.ts`
- `backend/src/products/products.service.ts`
- `backend/test/app.e2e-spec.ts`

## Bekende foutmeldingen

- **De API aanvaardt een negatieve prijs.** Oorzaak: `configureApp(app)` wordt niet aangeroepen in `main.ts`, of de decorators ontbreken in het DTO. Oplossing: Controleer `main.ts` en `create-product.dto.ts`.
- **property isAdmin should not exist** Oorzaak: Je stuurt een veld mee dat niet in het DTO staat. Oplossing: Dat is de bedoeling van de whitelist. Verwijder het veld uit de request.
- **De e2e-test GET /categories verwacht 6 maar krijgt een ander aantal.** Oorzaak: De database bevat niet de startgegevens. Oplossing: Voer `npx prisma db seed` uit en start de tests opnieuw.

## Controle

- [ ] Ik kan in Swagger een product toevoegen, wijzigen en verwijderen.
- [ ] Ongeldige invoer geeft 400 met een duidelijke melding.
- [ ] Ik kan uitleggen waarom een DTO en een databasemodel twee verschillende dingen zijn.
- [ ] Alle tests slagen.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Ze weigert velden die niet in het DTO beschreven staan.
