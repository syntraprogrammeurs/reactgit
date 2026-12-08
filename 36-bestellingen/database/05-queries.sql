-- Hoofdstuk 27: oefenqueries. Voer ze één voor één uit en bekijk telkens het resultaat.

-- 1. SELECT: alle kolommen van alle producten
SELECT * FROM products;

-- 2. SELECT met gekozen kolommen
SELECT name, price_in_cents FROM products;

-- 3. WHERE: alleen producten die op voorraad zijn
SELECT name, stock FROM products WHERE stock > 0;

-- 4. WHERE met twee voorwaarden
SELECT name, price_in_cents FROM products WHERE price_in_cents < 10000 AND stock > 0;

-- 5. Zoeken op een deel van de naam, zonder rekening te houden met hoofdletters
SELECT name FROM products WHERE name ILIKE '%gaming%';

-- 6. ORDER BY: van duur naar goedkoop
SELECT name, price_in_cents FROM products ORDER BY price_in_cents DESC;

-- 7. LIMIT: de drie goedkoopste producten
SELECT name, price_in_cents FROM products ORDER BY price_in_cents ASC LIMIT 3;

-- 8. INNER JOIN: elk product met de naam van zijn categorie
SELECT products.name AS product, categories.name AS categorie
FROM products
INNER JOIN categories ON categories.id = products.category_id;

-- 9. LEFT JOIN: alle gebruikers, ook wie nog niets bestelde
SELECT users.full_name, orders.id AS bestelling, orders.total_in_cents
FROM users
LEFT JOIN orders ON orders.user_id = users.id
ORDER BY users.full_name;

-- 10. JOIN over drie tabellen: wat zit er in elke bestelling?
SELECT orders.id AS bestelling, users.full_name, products.name AS product,
       order_items.quantity, order_items.unit_price_in_cents
FROM order_items
INNER JOIN orders   ON orders.id = order_items.order_id
INNER JOIN users    ON users.id = orders.user_id
INNER JOIN products ON products.id = order_items.product_id
ORDER BY orders.id, products.name;

-- 11. Rekenen: het totaal per bestelling, berekend uit de regels
SELECT order_id, SUM(quantity * unit_price_in_cents) AS berekend_totaal
FROM order_items
GROUP BY order_id
ORDER BY order_id;

-- 12. INSERT: een nieuw product
INSERT INTO products (name, price_in_cents, image, stock, category_id)
VALUES ('Mousepad XL', 1999, '/images/gaming-mouse.svg', 30, 6);

-- 13. UPDATE: de prijs en de voorraad van één product wijzigen
UPDATE products SET price_in_cents = 1799, stock = 25 WHERE name = 'Mousepad XL';

-- 14. DELETE: dat ene product weer verwijderen
DELETE FROM products WHERE name = 'Mousepad XL';

-- 15. Een constraint in actie: deze opdracht MOET mislukken
INSERT INTO products (name, price_in_cents, image, stock, category_id)
VALUES ('Fout product', -500, '/images/gaming-mouse.svg', 1, 1);
