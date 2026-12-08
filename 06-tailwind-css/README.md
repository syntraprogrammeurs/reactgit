# 06 Tailwind CSS en de gegeven vormgeving

**Leerdoel:** Na dit hoofdstuk kan je Tailwind CSS aan een Vite-project toevoegen en begrijp je hoe de kant-en-klare vormgeving van TECHSTORE in je componenten terechtkomt.

## Nieuwe begrippen

- **Tailwind CSS**: Een CSS-framework dat werkt met kleine, kant-en-klare classes. Elke class doet één ding: `font-bold` maakt tekst vet, `p-4` geeft binnenruimte.
- **Plugin**: Een uitbreiding die een hulpmiddel iets nieuws leert.
- **De map public**: Een map met bestanden die Vite ongewijzigd aanbiedt. Het bestand `public/images/gaming-mouse.svg` is in de browser bereikbaar als `/images/gaming-mouse.svg`.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\06-tailwind-css`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Een witte balk bovenaan met TECHSTORE (STORE in het paars-blauw) en rechts een slogan.
De titel Onze producten.
Eén kaart met een afbeelding van een muis, de naam Gaming Mouse en de prijs in kleur.

## Nieuwe bestanden

- `public/images/gaming-laptop.svg`
- `public/images/gaming-mouse.svg`
- `public/images/mechanical-keyboard.svg`
- `public/images/monitor-27.svg`
- `public/images/usb-c-hub.svg`
- `public/images/wireless-headset.svg`
- `src/components/Header.tsx`

## Gewijzigde bestanden

- `package.json`
- `src/App.tsx`
- `src/components/ProductCard.tsx`
- `src/index.css`
- `vite.config.ts`

## Bekende foutmeldingen

- **De pagina ziet er nog uit als gewone, onopgemaakte tekst.** Oorzaak: De plugin staat niet in `vite.config.ts`, of de server is niet herstart. Oplossing: Controleer `vite.config.ts`, stop de server met Ctrl + C en start opnieuw met `npm run dev`.
- **De afbeelding ontbreekt en je ziet alleen de tekst Gaming Mouse op de plek van de foto.** Oorzaak: De map `images` staat niet in `public`, of staat op de verkeerde plaats. Oplossing: Het pad moet zijn: `C:\react\techstore\public\images\gaming-mouse.svg`.

## Controle

- [ ] `tailwindcss` en `@tailwindcss/vite` staan in package.json.
- [ ] De map `public/images` bevat zes afbeeldingen.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. In de map public/images.
