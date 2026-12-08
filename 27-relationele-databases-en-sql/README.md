# 27 Relationele databases, normalisatie en SQL

**Leerdoel:** Na dit hoofdstuk kan je een genormaliseerd datamodel voor een webshop ontwerpen, het voorstellen in een ERD, het aanmaken met SQL en gegevens opvragen met SELECT, WHERE, ORDER BY, LIMIT en JOIN.

## Nieuwe begrippen

- **Datatype**: Het soort waarde dat een kolom mag bevatten: `integer` (geheel getal), `text` (tekst), `timestamptz` (datum en tijd met tijdzone), `boolean` (waar of onwaar).
- **Vreemde sleutel**: Een kolom die verwijst naar de primaire sleutel van een andere tabel. `products.category_id` verwijst naar `categories.id`.
- **Eén-op-veelrelatie**: Eén rij in tabel A hoort bij veel rijen in tabel B. Eén categorie heeft veel producten, één gebruiker heeft veel bestellingen.
- **Veel-op-veelrelatie**: Veel rijen in A horen bij veel rijen in B. Een bestelling bevat veel producten en een product zit in veel bestellingen.
- **ERD**: Entity Relationship Diagram: een tekening van de tabellen en hun relaties.
- **Normalisatie**: Gegevens zo over tabellen verdelen dat elk gegeven maar op één plaats staat.
- **JOIN**: Een onderdeel van een query dat rijen uit twee tabellen samenvoegt op basis van een verband.
- **Constraint**: Een regel die de database zelf afdwingt: `NOT NULL`, `UNIQUE`, `CHECK`, `REFERENCES`.
- **Index**: Een hulpstructuur die het zoeken op een kolom versnelt, zoals het register achteraan in een boek.

## Benodigde voorkennis

De vorige hoofdstukken van deze cursus.

## Installeren en starten

In de map `C:\react\27-relationele-databases-en-sql\frontend`:

```
npm ci
npm run dev
```

## Verwacht resultaat

Zes tabellen: categories, products, roles, users, orders, order_items.
Query 7 geeft USB-C Hub, Gaming Mouse en Wireless Headset.
Query 9 geeft drie rijen. Bij Admin TECHSTORE zijn bestelling en totaal leeg.
Query 11 geeft 18997 voor bestelling 1 en 129999 voor bestelling 2.
Query 15 geeft een fout over `products_price_in_cents_check`.

## Nieuwe bestanden

- `database/03-tabellen.sql`
- `database/04-gegevens.sql`
- `database/05-queries.sql`
- `database/06-index.sql`

## Bekende foutmeldingen

- **relation "products" does not exist** Oorzaak: Je bent verbonden met de verkeerde database, of 03-tabellen.sql is niet uitgevoerd. Oplossing: Controleer bovenaan in TablePlus dat je in `techstore_oefen` werkt.
- **insert or update on table "products" violates foreign key constraint** Oorzaak: Je verwijst naar een categorie die niet bestaat. Oplossing: Voer de INSERT van categories uit voor die van products.
- **duplicate key value violates unique constraint** Oorzaak: Je voerde 04-gegevens.sql een tweede keer uit. Oplossing: Voer eerst 03-tabellen.sql opnieuw uit. Dat bestand begint met het verwijderen van de tabellen.

## Controle

- [ ] Ik kan het ERD van TECHSTORE natekenen.
- [ ] Ik kan uitleggen wat 1NF, 2NF en 3NF oplossen.
- [ ] Ik heb de vijftien query's uitgevoerd.
- [ ] Ik ken het verschil tussen INNER JOIN en LEFT JOIN.
- [ ] Het resultaat in mijn browser komt overeen met het verwachte resultaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Aan de veel-kant.
