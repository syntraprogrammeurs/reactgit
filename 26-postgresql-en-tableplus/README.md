# 26 PostgreSQL en TablePlus

**Leerdoel:** Na dit hoofdstuk draait PostgreSQL op je computer, kan je er met TablePlus verbinding mee maken en heb je je eerste database, tabel en query gemaakt.

## Nieuwe begrippen

- **Database**: Een programma dat gegevens geordend en veilig bewaart, ook wanneer de computer uitgeschakeld wordt.
- **PostgreSQL**: Een gratis, open source databaseprogramma dat wereldwijd professioneel gebruikt wordt. Het draait op de achtergrond als een dienst (service) van Windows.
- **Relationele database**: Een database die gegevens bewaart in tabellen met rijen en kolommen, en die tabellen met elkaar verbindt.
- **SQL**: Structured Query Language: de taal waarmee je vragen stelt en opdrachten geeft aan een relationele database.
- **TablePlus**: Een programma met een grafische interface om databases te bekijken en SQL uit te voeren.
- **Poort 5432**: De standaardpoort waarop PostgreSQL luistert.
- **Databasegebruiker**: Een account binnen PostgreSQL met een naam, een wachtwoord en rechten. `postgres` is de beheerder die alles mag.
- **Primaire sleutel**: Een kolom waarvan de waarde elke rij uniek aanduidt, meestal `id`.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\26-postgresql-en-tableplus\frontend`:

```
npm ci
npm run dev
```

## Verwacht resultaat

TablePlus toont twee bewaarde verbindingen.
De database `techstore_oefen` bevat de tabel `categories` met de rijen Muizen, Toetsenborden en Headsets, met id 1, 2 en 3.

## Nieuwe bestanden

- `database/01-database-aanmaken.sql`
- `database/02-eerste-tabel.sql`

## Bekende foutmeldingen

- **connection refused, of: could not connect to server** Oorzaak: PostgreSQL draait niet. Oplossing: Open de app Services, klik met de rechtermuisknop op `postgresql-x64-...` en kies **Starten**.
- **password authentication failed for user "postgres"** Oorzaak: Het wachtwoord klopt niet. Oplossing: Gebruik het wachtwoord dat bij de installatie gekozen werd. Let op hoofdletters.
- **CREATE DATABASE cannot run inside a transaction block** Oorzaak: Je voerde meerdere opdrachten tegelijk uit. Oplossing: Voer `CREATE DATABASE` apart uit: zet de cursor in die ene regel en druk op Ctrl + Enter.
- **role "techstore" already exists** Oorzaak: Je voerde de eerste opdracht al eens uit. Oplossing: Dat is geen probleem. Ga verder met de volgende opdracht.

## Controle

- [ ] De dienst PostgreSQL draait.
- [ ] Ik kan in TablePlus verbinden als `postgres` en als `techstore`.
- [ ] De tabel `categories` bevat drie rijen.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Om elke rij uniek te kunnen aanduiden.
