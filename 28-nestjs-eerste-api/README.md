# 28 NestJS: je eerste REST API

**Leerdoel:** Na dit hoofdstuk kan je een NestJS-project aanmaken, uitleggen wat modules, controllers en services zijn, en een REST-endpoint schrijven dat producten als JSON teruggeeft.

## Nieuwe begrippen

- **NestJS**: Een framework om backends te bouwen met Node.js en TypeScript.
- **Nest CLI**: Het commandoregelprogramma van NestJS. CLI betekent Command Line Interface.
- **Class**: Een blauwdruk voor objecten: ze bundelt gegevens en de functies die erbij horen. Functies in een class heten methodes.
- **Decorator**: Een woord dat met `@` begint en vlak boven een class of methode staat. Het voegt extra betekenis toe.
- **Controller**: De class die HTTP-requests ontvangt en een response teruggeeft.
- **Service**: De class met de eigenlijke logica: gegevens opzoeken, regels toepassen.
- **Module**: Een class die bij elkaar horende controllers en services groepeert.
- **Dependency Injection**: NestJS maakt zelf de objecten aan en geeft ze door aan wie ze nodig heeft. Je vraagt een service aan in de constructor en krijgt ze.
- **Constructor**: De speciale methode van een class die uitgevoerd wordt wanneer er een object van gemaakt wordt.
- **Exception**: Een fout die je bewust opgooit met `throw`. NestJS vertaalt een `NotFoundException` automatisch naar een response met statuscode 404.
- **Pipe**: Een tussenstap die een binnenkomende waarde controleert of omzet. `ParseIntPipe` maakt van de tekst `"1"` het getal `1` en weigert `"abc"` met statuscode 400.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\28-nestjs-eerste-api\backend`:

```
npm ci
npm run start:dev
```

In de map `C:\react\28-nestjs-eerste-api\frontend`:

```
npm ci
npm run dev
```

## Verwacht resultaat

`http://localhost:3000/health` toont `{"status":"ok"}`.
`http://localhost:3000/products` toont een JSON-array met zes producten.
`/products/99` geeft 404, `/products/abc` geeft 400.
`npm test` toont 3 geslaagde tests, `npm run test:e2e` toont 5 geslaagde tests.

## Nieuwe bestanden

- `backend/.gitattributes`
- `backend/.gitignore`
- `backend/.oxlintrc.json`
- `backend/.prettierrc`
- `backend/nest-cli.json`
- `backend/package-lock.json`
- `backend/package.json`
- `backend/src/app.controller.ts`
- `backend/src/app.module.ts`
- `backend/src/main.ts`
- `backend/src/products/product.ts`
- `backend/src/products/products.controller.ts`
- `backend/src/products/products.module.ts`
- `backend/src/products/products.service.spec.ts`
- `backend/src/products/products.service.ts`
- `backend/test/app.e2e-spec.ts`
- `backend/tsconfig.build.json`
- `backend/tsconfig.json`
- `backend/vitest.config.e2e.ts`
- `backend/vitest.config.ts`

## Bekende foutmeldingen

- **npm error Cannot read properties of null (reading 'edgesOut') tijdens `nest new` of `npm install`.** Oorzaak: Een fout in oudere versies van npm (wij zagen ze met npm 10.9). Oplossing: Werk npm bij met `npm install -g npm@latest`, verwijder de map `backend` en voer `nest new` opnieuw uit.
- **Error: listen EADDRINUSE: address already in use :::3000** Oorzaak: Er draait al een backend in een andere terminal. Oplossing: Stop die met Ctrl + C, of sluit de terminal.
- **Cannot find module '.../products.service' imported from ...** Oorzaak: In een importpad ontbreekt `.js`. Oplossing: Schrijf `./products.service.js`.
- **Nest can't resolve dependencies of the ProductsController (?).** Oorzaak: ProductsService staat niet onder `providers` in de module. Oplossing: Controleer `products.module.ts`.

## Controle

- [ ] De backend start met `npm run start:dev`.
- [ ] De vier adressen geven het verwachte resultaat.
- [ ] Ik kan uitleggen wat een controller, een service en een module doen.
- [ ] De 8 tests slagen.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. De logica uitvoeren, los van HTTP.
