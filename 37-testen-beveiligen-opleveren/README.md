# 37 Testen, beveiligen en opleveren

**Leerdoel:** Na dit hoofdstuk kan je componenten testen met een nagemaakte API, code pas laden wanneer ze nodig is, de beveiliging en toegankelijkheid van je applicatie nalopen en een productieversie van frontend en backend bouwen.

## Nieuwe begrippen

- **API mocking**: De antwoorden van de API nabootsen in een test.
- **Mock Service Worker**: Een library die requests onderschept op netwerkniveau en er een voorbereid antwoord op geeft. Kort: MSW.
- **Lazy loading**: Een stuk code pas downloaden op het moment dat het nodig is.
- **Code splitting**: De applicatie opdelen in meerdere JavaScript-bestanden in plaats van één groot bestand. Vite doet dat automatisch voor alles wat je lazy laadt.
- **Suspense**: Een React-component die een vervangende weergave toont zolang iets eronder nog geladen wordt.
- **Helmet**: Een package dat een reeks HTTP-headers toevoegt waarmee browsers extra beschermingen inschakelen.
- **Dependency-audit**: Nagaan of de packages die je gebruikt bekende beveiligingsproblemen hebben, met `npm audit`.
- **Productiebuild**: De versie van je applicatie die je op een server zet: geoptimaliseerd, zonder ontwikkelhulpmiddelen.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\37-testen-beveiligen-opleveren\backend`:

```
copy .env.example .env
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

In de map `C:\react\37-testen-beveiligen-opleveren\frontend`:

```
copy .env.example .env
npm ci
npm test
npm run dev
```

## Verwacht resultaat

Frontend: 26 tests in 7 bestanden slagen zonder draaiende backend.
Backend: 6 unit-tests en 25 e2e-tests slagen.
De build van de frontend toont aparte bestanden voor de beheerpagina's.
De response van `/health` bevat de header `X-Content-Type-Options: nosniff`.
De hele webshop is bruikbaar met alleen het toetsenbord.

## Nieuwe bestanden

- `frontend/src/features/auth/LoginPage.test.tsx`
- `frontend/src/features/products/HomePage.test.tsx`
- `frontend/src/test/renderWithProviders.tsx`
- `frontend/src/test/server.ts`

## Gewijzigde bestanden

- `backend/package-lock.json`
- `backend/package.json`
- `backend/src/app.setup.ts`
- `backend/test/app.e2e-spec.ts`
- `frontend/package-lock.json`
- `frontend/package.json`
- `frontend/src/App.tsx`
- `frontend/src/test/setup.ts`

## Bekende foutmeldingen

- **[MSW] Error: intercepted a request without a matching request handler** Oorzaak: De code vraagt een adres op waarvoor de test geen antwoord voorzien heeft. Oplossing: Voeg een handler toe in `server.ts` of met `server.use(...)` in de test.
- **De preview op poort 4173 toont: De server is niet bereikbaar.** Oorzaak: CORS laat alleen poort 5173 toe. Oplossing: Pas `FRONTEND_URL` aan in `backend/.env` en herstart de backend. Zet het daarna terug.
- **Unable to find an element with the text: Gaming Mouse** Oorzaak: De test kijkt voor het antwoord er is. Oplossing: Gebruik `await screen.findByText(...)` in plaats van `getByText`.

## Controle

- [ ] Alle tests van frontend en backend slagen.
- [ ] De beheerpagina's worden lazy geladen.
- [ ] Ik heb `npm audit` uitgevoerd en kan het resultaat beoordelen.
- [ ] De productiebuild van frontend en backend start.
- [ ] Ik kan de tabel Beveiliging in lagen uitleggen.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Dat de echte backend dat antwoord ook werkelijk geeft.
