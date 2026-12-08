# 35 Productbeheer: CRUD in de frontend met mutations

**Leerdoel:** Na dit hoofdstuk kan je vanuit React gegevens aanmaken, wijzigen en verwijderen met mutations, de cache daarna verversen, een optimistic update toepassen en de gebruiker feedback geven met notificaties.

## Nieuwe begrippen

- **Mutation**: Een actie die gegevens op de server wijzigt: aanmaken, wijzigen of verwijderen.
- **Cache-invalidatie**: De cache laten weten dat bepaalde gegevens verouderd zijn, zodat ze opnieuw opgehaald worden.
- **Optimistic update**: De interface al aanpassen voor de server geantwoord heeft, en terugdraaien als het mislukt.
- **Notificatie**: Een korte melding die bevestigt wat er gebeurd is en vanzelf verdwijnt.
- **Herbruikbaar formulier**: Eén formuliercomponent voor aanmaken en bewerken. Het verschil zit in de beginwaarden en in wat er bij verzenden gebeurt.
- **Formulier- en servervalidatie**: Het formulier controleert eerst zelf. De server controleert altijd opnieuw en kan nog een fout terugsturen.
- **useCallback**: Een hook die een functie bewaart tussen twee renders, zolang haar afhankelijkheden niet veranderen.
- **key om state te resetten**: Verandert de `key` van een component, dan gooit React de oude weg en maakt een nieuwe, met verse state.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\35-productbeheer-met-mutations\backend`:

```
copy .env.example .env
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

In de map `C:\react\35-productbeheer-met-mutations\frontend`:

```
copy .env.example .env
npm ci
npm run dev
```

## Verwacht resultaat

Alleen een admin ziet Beheer en kan de beheerpagina's openen.
Toevoegen, bewerken en verwijderen werken en tonen elk een melding die na 4 seconden verdwijnt.
De webshop toont meteen de gewijzigde producten.
20 tests slagen.

## Nieuwe bestanden

- `frontend/src/features/admin/AdminProductsPage.tsx`
- `frontend/src/features/admin/EditProductPage.tsx`
- `frontend/src/features/admin/NewProductPage.tsx`
- `frontend/src/features/admin/ProductForm.tsx`
- `frontend/src/features/admin/useProductMutations.ts`
- `frontend/src/shared/notifications/NotificationContext.ts`
- `frontend/src/shared/notifications/NotificationList.tsx`
- `frontend/src/shared/notifications/NotificationProvider.tsx`
- `frontend/src/shared/notifications/useNotifications.ts`
- `frontend/src/shared/parsePrice.test.ts`
- `frontend/src/shared/parsePrice.ts`

## Gewijzigde bestanden

- `frontend/src/App.tsx`
- `frontend/src/features/auth/AccountPage.tsx`
- `frontend/src/features/products/productsApi.ts`
- `frontend/src/features/products/types.ts`
- `frontend/src/features/products/useProducts.ts`
- `frontend/src/main.tsx`
- `frontend/src/shared/Header.tsx`
- `frontend/src/shared/Layout.tsx`

## Bekende foutmeldingen

- **De melding verschijnt, maar de tabel toont nog de oude gegevens.** Oorzaak: De cache is niet als verouderd gemarkeerd. Oplossing: Controleer `invalidateQueries` in `useProductMutations.ts`.
- **403 Je hebt geen toestemming voor deze actie.** Oorzaak: Je bent aangemeld als klant. Oplossing: Meld je aan als `admin@techstore.test`.
- **Product ... zit in een bestelling en kan niet verwijderd worden.** Oorzaak: De API weigert het verwijderen met 409. De rij komt terug in de tabel. Oplossing: Dat is de optimistic update die teruggedraaid wordt. Het product blijft bestaan.

## Controle

- [ ] Ik kan als admin een product toevoegen, bewerken en verwijderen.
- [ ] Na elke actie verschijnt een melding.
- [ ] Ik kan uitleggen wat een optimistic update is en wanneer ze teruggedraaid wordt.
- [ ] Een klant komt niet in het beheer.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. De query met de key products als verouderd markeren met invalidateQueries.
