# 25 Waarom een backend? Client, server en HTTP

**Leerdoel:** Na dit hoofdstuk kan je uitleggen waarom een webshop een backend nodig heeft, hoe een browser en een server met elkaar praten via HTTP, en wat REST, JSON en statuscodes zijn.

## Nieuwe begrippen

- **De grenzen van onze frontend**: Alles wat TECHSTORE nu weet, zit in de browser van één bezoeker: de producten staan in een bestand, de winkelwagen in localStorage.
- **Server**: Een programma dat wacht op vragen van andere programma's en daarop antwoordt. Het woord wordt ook gebruikt voor de computer waarop dat programma draait.
- **Client**: Het programma dat een vraag stelt aan een server. Bij ons is dat de React-applicatie in de browser.
- **Backend**: Alles wat op de server draait: het programma dat vragen beantwoordt en de database waarin de gegevens staan.
- **HTTP**: De afspraken waarmee een client en een server berichten uitwisselen. De client stuurt een request (vraag), de server stuurt een response (antwoord).
- **HTTP-methode**: Het werkwoord van een request. GET haalt iets op, POST maakt iets nieuws, PUT of PATCH wijzigt iets, DELETE verwijdert iets.
- **Statuscode**: Een getal van drie cijfers in elke response. 200 betekent gelukt, 201 aangemaakt, 400 foute vraag, 401 niet aangemeld, 403 geen toestemming, 404 niet gevonden, 500 fout op de server.
- **Header**: Extra informatie bij een request of response, als paren van naam en waarde. Bijvoorbeeld `Content-Type: application/json`.
- **JSON**: Een tekstformaat voor gegevens dat op een JavaScript-object lijkt. Je kent het al van localStorage.
- **REST API**: Een manier om een backend aan te bieden: elk soort gegeven heeft een eigen adres (zoals `/products`) en de HTTP-methode bepaalt wat je ermee doet. API betekent Application Programming Interface: de set vragen die een programma aan een ander programma mag stellen.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\25-client-server-en-http\frontend`:

```
npm ci
npm run dev
```

## Verwacht resultaat

TECHSTORE werkt opnieuw op http://localhost:5173/, nu vanuit de map `frontend`.
In het tabblad Network zie je requests met methode GET en status 200.
`curl.exe -i` toont de statusregel `HTTP/1.1 200 OK`.

## Bekende foutmeldingen

- **npm error enoent Could not read package.json** Oorzaak: Je staat in `C:\react\techstore` in plaats van in `frontend`. Oplossing: Typ `cd frontend` en probeer opnieuw.
- **Het verslepen van node_modules duurt heel lang of mislukt.** Oorzaak: De map bevat tienduizenden bestanden. Oplossing: Verwijder `node_modules` eerst en voer na het verplaatsen `npm install` uit in `frontend`.

## Controle

- [ ] Mijn React-applicatie staat in `C:\react\techstore\frontend` en start daar.
- [ ] Ik kan de vijf HTTP-methodes en hun betekenis opnoemen.
- [ ] Ik kan het verschil uitleggen tussen een statuscode die met 4 en een die met 5 begint.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. 404
