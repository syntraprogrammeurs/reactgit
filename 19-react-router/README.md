# 19 React Router: meerdere pagina's

**Leerdoel:** Na dit hoofdstuk kan je met React Router meerdere pagina's maken, ertussen navigeren zonder de pagina te herladen en een waarde uit het adres lezen.

## Nieuwe begrippen

- **Single Page Application**: Een website met één HTML-pagina, waarbij JavaScript de inhoud wisselt wanneer het adres verandert.
- **React Router**: Een library die bepaalt welke component getoond wordt bij welk adres.
- **Route**: De koppeling tussen een pad in het adres en een component.
- **Routeparameter**: Een variabel stuk van het pad, aangeduid met een dubbelepunt: `producten/:productId`.
- **Link en NavLink**: Componenten die een link tonen zonder de pagina te herladen. NavLink weet bovendien of zijn pagina actief is.
- **Layout en Outlet**: Een layout is een component met de vaste delen van elke pagina. `<Outlet />` is de plek waar de wisselende pagina komt.
- **Pagina-component**: Een component die een volledige pagina voorstelt. We zetten ze in de map `pages`.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\19-react-router`:

```
npm ci
npm run dev
```

## Verwacht resultaat

De kopbalk toont Producten en Winkelwagen. De actieve pagina is gekleurd.
Een klik op een product opent `/producten/1` met een grote afbeelding en een knop.
`/producten/99` toont Product niet gevonden. `/iets` toont Deze pagina bestaat niet.

## Nieuwe bestanden

- `src/components/Layout.tsx`
- `src/pages/CartPage.tsx`
- `src/pages/HomePage.tsx`
- `src/pages/NotFoundPage.tsx`
- `src/pages/ProductDetailPage.tsx`

## Gewijzigde bestanden

- `package.json`
- `src/App.tsx`
- `src/components/Header.tsx`
- `src/components/ProductCard.tsx`
- `src/main.tsx`

## Bekende foutmeldingen

- **useNavigate() may be used only in the context of a <Router> component, of een gelijkaardige melding over Router.** Oorzaak: Een Link of hook van React Router staat buiten BrowserRouter. Oplossing: Controleer `main.tsx`: `<BrowserRouter>` moet helemaal buitenaan staan.
- **Elke klik op een link herlaadt de pagina en de state verdwijnt.** Oorzaak: Je gebruikte `<a href>`. Oplossing: Vervang door `<Link to>`.

## Controle

- [ ] De vier pagina's werken.
- [ ] Navigeren herlaadt de pagina niet.
- [ ] Ik kan uitleggen wat een routeparameter is.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Het is de plek waar de pagina van de actieve route verschijnt.
