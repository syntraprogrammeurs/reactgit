# 34 Aanmelden in de frontend en protected routes

**Leerdoel:** Na dit hoofdstuk kan je in React een aanmeld- en registratieformulier koppelen aan de API, het token bewaren en meesturen, de aangemelde gebruiker delen via Context en pagina's afschermen met een protected route.

## Nieuwe begrippen

- **Auth flow**: De opeenvolging van stappen bij het aanmelden: formulier, request naar de API, token ontvangen, token bewaren, token meesturen, afmelden.
- **Token bewaren**: Wij bewaren het token in localStorage, zodat je aangemeld blijft na het herladen van de pagina.
- **Persistente user state**: De aangemelde gebruiker blijft bekend na het herladen. Bij de start vraagt de app met het bewaarde token aan de server wie erbij hoort.
- **Protected route**: Een route die alleen getoond wordt aan een aangemelde gebruiker. Anderen worden doorgestuurd naar de aanmeldpagina.
- **Role-based rendering**: Een deel van de interface alleen tonen aan gebruikers met een bepaalde rol.
- **Navigate**: Een component van React Router die meteen doorstuurt naar een ander adres wanneer ze getekend wordt.
- **Feedback tijdens het verzenden**: De knop wordt uitgeschakeld en toont Bezig met aanmelden... tot het antwoord er is.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\34-aanmelden-in-de-frontend\backend`:

```
copy .env.example .env
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

In de map `C:\react\34-aanmelden-in-de-frontend\frontend`:

```
copy .env.example .env
npm ci
npm run dev
```

## Verwacht resultaat

Zonder aanmelden leidt `/account` naar `/aanmelden`.
Na het aanmelden toont de kopbalk je naam en Afmelden.
Na F5 ben je nog aangemeld.
Alleen de admin ziet het kader voor de beheerder.
15 tests slagen.

## Nieuwe bestanden

- `frontend/src/features/auth/AccountPage.tsx`
- `frontend/src/features/auth/AuthContext.ts`
- `frontend/src/features/auth/AuthProvider.tsx`
- `frontend/src/features/auth/LoginPage.tsx`
- `frontend/src/features/auth/ProtectedRoute.tsx`
- `frontend/src/features/auth/RegisterPage.tsx`
- `frontend/src/features/auth/authApi.ts`
- `frontend/src/features/auth/types.ts`
- `frontend/src/features/auth/useAuth.ts`
- `frontend/src/shared/api/tokenStorage.ts`

## Gewijzigde bestanden

- `frontend/src/App.tsx`
- `frontend/src/main.tsx`
- `frontend/src/shared/Header.tsx`
- `frontend/src/shared/api/apiClient.ts`

## Bekende foutmeldingen

- **Error: useAuth moet binnen een AuthProvider gebruikt worden.** Oorzaak: `AuthProvider` staat niet rond de applicatie. Oplossing: Controleer `main.tsx`.
- **No QueryClient set** Oorzaak: `AuthProvider` staat buiten `QueryClientProvider`. Oplossing: `QueryClientProvider` moet helemaal buitenaan staan.
- **Na een uur ben je plots afgemeld.** Oorzaak: Het token is verlopen. Oplossing: Dat is bedoeld. Meld opnieuw aan.

## Controle

- [ ] Registreren, aanmelden en afmelden werken.
- [ ] Ik blijf aangemeld na het herladen.
- [ ] Afgeschermde pagina's sturen door naar de aanmeldpagina.
- [ ] Ik kan uitleggen waar het token bewaard wordt en welk risico dat heeft.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Omdat alles in de browser door de gebruiker aangepast kan worden. Alleen de server kan echt weigeren.
