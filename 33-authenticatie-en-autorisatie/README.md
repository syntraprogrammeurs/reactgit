# 33 Authenticatie en autorisatie in de backend

**Leerdoel:** Na dit hoofdstuk kan je gebruikers laten registreren en aanmelden, wachtwoorden veilig bewaren, een token uitgeven en controleren, en adressen beschermen met guards en rollen.

## Nieuwe begrippen

- **Authenticatie**: Vaststellen wie de gebruiker is, meestal met een e-mailadres en een wachtwoord.
- **Autorisatie**: Bepalen wat een gebruiker mag doen.
- **Hashing**: Een wachtwoord omzetten naar een reeks tekens waaruit je het wachtwoord niet meer kan terugrekenen. Bij het aanmelden hash je de invoer opnieuw en vergelijk je.
- **bcrypt**: Een algoritme voor het hashen van wachtwoorden dat bewust traag is. Het voegt een willekeurige waarde (salt) toe, zodat twee keer hetzelfde wachtwoord een andere hash geeft.
- **Token-based authenticatie**: Na het aanmelden geeft de server een token. De client stuurt dat token mee met elke volgende request.
- **JWT**: JSON Web Token: een token met drie delen. De inhoud (payload) is leesbaar, de handtekening bewijst dat de server het token zelf uitgaf.
- **JWT_SECRET**: Het geheim waarmee de server tokens ondertekent en controleert. Het staat in `.env`.
- **Guard**: Een class die beslist of een request door mag naar de controller.
- **Rol en role-based access control**: Een rol is een groep gebruikers met dezelfde rechten, bij ons `customer` en `admin`. De toegang hangt af van de rol.
- **Authorization-header en Bearer**: De header waarin de client het token meestuurt: `Authorization: Bearer <token>`.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\33-authenticatie-en-autorisatie\backend`:

```
copy .env.example .env
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

In de map `C:\react\33-authenticatie-en-autorisatie\frontend`:

```
copy .env.example .env
npm ci
npm run dev
```

## Verwacht resultaat

POST /products zonder token: 401. Met het token van Emma: 403. Met het token van de admin: 201.
GET /products werkt nog altijd zonder aanmelden.
De tabel User bevat hashes, geen wachtwoorden.
6 unit-tests en 16 e2e-tests slagen.

## Nieuwe bestanden

- `backend/src/auth/auth.controller.ts`
- `backend/src/auth/auth.guard.ts`
- `backend/src/auth/auth.module.ts`
- `backend/src/auth/auth.service.ts`
- `backend/src/auth/auth.types.ts`
- `backend/src/auth/dto/login.dto.ts`
- `backend/src/auth/dto/register.dto.ts`
- `backend/src/auth/roles.decorator.ts`
- `backend/src/auth/roles.guard.ts`
- `backend/src/users/users.module.ts`
- `backend/src/users/users.repository.ts`

## Gewijzigde bestanden

- `backend/.env.example`
- `backend/package-lock.json`
- `backend/package.json`
- `backend/prisma/seed.ts`
- `backend/src/app.module.ts`
- `backend/src/main.ts`
- `backend/src/products/products.controller.ts`
- `backend/test/app.e2e-spec.ts`

## Bekende foutmeldingen

- **Error: JWT_SECRET ontbreekt of is te kort.** Oorzaak: De variabele staat niet in `backend/.env` of is korter dan 32 tekens. Oplossing: Voeg ze toe en herstart de backend.
- **401 Je sessie is ongeldig of verlopen, terwijl je net aangemeld bent.** Oorzaak: Je plakte het token met aanhalingstekens, of je wijzigde JWT_SECRET na het aanmelden. Oplossing: Meld opnieuw aan en kopieer alleen de tekens tussen de aanhalingstekens.
- **De e2e-tests geven 401 bij het aanmelden.** Oorzaak: De oefenaccounts staan niet in de database. Oplossing: Voer `npx prisma db seed` uit.

## Controle

- [ ] Registreren en aanmelden werken en geven een token terug.
- [ ] De drie schrijvende adressen zijn beschermd.
- [ ] Ik kan het verschil uitleggen tussen 401 en 403.
- [ ] Er staat geen leesbaar wachtwoord in de database.
- [ ] Alle tests slagen.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. 403 Forbidden
