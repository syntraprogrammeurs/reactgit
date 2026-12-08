-- Hoofdstuk 27: het volledige datamodel van TECHSTORE in SQL.
-- Voer dit uit als gebruiker techstore, in de database techstore_oefen.

-- We beginnen opnieuw: de oefentabel uit hoofdstuk 26 gaat weg.
DROP TABLE IF EXISTS order_items, orders, users, roles, products, categories;

CREATE TABLE categories (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE products (
  id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name           text    NOT NULL,
  price_in_cents integer NOT NULL CHECK (price_in_cents >= 0),
  image          text    NOT NULL,
  stock          integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  category_id    integer NOT NULL REFERENCES categories (id)
);

CREATE TABLE roles (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE users (
  id            integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email         text    NOT NULL UNIQUE,
  full_name     text    NOT NULL,
  password_hash text    NOT NULL,
  role_id       integer NOT NULL REFERENCES roles (id)
);

CREATE TABLE orders (
  id             integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id        integer     NOT NULL REFERENCES users (id),
  created_at     timestamptz NOT NULL DEFAULT now(),
  total_in_cents integer     NOT NULL CHECK (total_in_cents >= 0)
);

CREATE TABLE order_items (
  order_id            integer NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
  product_id          integer NOT NULL REFERENCES products (id),
  quantity            integer NOT NULL CHECK (quantity > 0),
  unit_price_in_cents integer NOT NULL CHECK (unit_price_in_cents >= 0),
  PRIMARY KEY (order_id, product_id)
);
