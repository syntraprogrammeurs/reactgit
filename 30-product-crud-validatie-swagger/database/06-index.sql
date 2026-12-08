-- Hoofdstuk 27: een index maken en bekijken hoe PostgreSQL een query uitvoert.

-- Zonder index moet PostgreSQL elke rij bekijken om de producten van één categorie te vinden.
EXPLAIN SELECT * FROM products WHERE category_id = 1;

-- Een index op de vreemde sleutel
CREATE INDEX products_category_id_idx ON products (category_id);

-- En een index om bestellingen per gebruiker snel te vinden
CREATE INDEX orders_user_id_idx ON orders (user_id);

-- Bekijk het plan opnieuw. Bij zes rijen kiest PostgreSQL nog altijd voor "Seq Scan":
-- een kleine tabel volledig lezen is sneller dan een index gebruiken.
EXPLAIN SELECT * FROM products WHERE category_id = 1;
