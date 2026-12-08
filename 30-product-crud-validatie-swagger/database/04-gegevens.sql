-- Hoofdstuk 27: voorbeeldgegevens. Alle personen en bestellingen zijn fictief.

INSERT INTO categories (name)
VALUES ('Muizen'), ('Toetsenborden'), ('Headsets'), ('Monitoren'), ('Laptops'), ('Accessoires');

INSERT INTO products (name, price_in_cents, image, stock, category_id)
VALUES
  ('Gaming Mouse',        4999,   '/images/gaming-mouse.svg',        12, 1),
  ('Mechanical Keyboard', 8999,   '/images/mechanical-keyboard.svg', 5,  2),
  ('Wireless Headset',    7999,   '/images/wireless-headset.svg',    0,  3),
  ('27 inch Monitor',     24999,  '/images/monitor-27.svg',          3,  4),
  ('Gaming Laptop',       129999, '/images/gaming-laptop.svg',       2,  5),
  ('USB-C Hub',           3499,   '/images/usb-c-hub.svg',           20, 6);

INSERT INTO roles (name)
VALUES ('customer'), ('admin');

INSERT INTO users (email, full_name, password_hash, role_id)
VALUES
  ('emma@voorbeeld.be', 'Emma Peeters', 'nog-geen-echte-hash', 1),
  ('noah@voorbeeld.be', 'Noah Janssens', 'nog-geen-echte-hash', 1),
  ('admin@techstore.test', 'Admin TECHSTORE', 'nog-geen-echte-hash', 2);

INSERT INTO orders (user_id, total_in_cents)
VALUES (1, 18997), (2, 129999);

INSERT INTO order_items (order_id, product_id, quantity, unit_price_in_cents)
VALUES
  (1, 1, 2, 4999),
  (1, 2, 1, 8999),
  (2, 5, 1, 129999);
