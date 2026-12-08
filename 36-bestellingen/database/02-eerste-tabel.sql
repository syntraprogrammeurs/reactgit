-- Hoofdstuk 26: voer dit uit als gebruiker techstore, in de database techstore_oefen.

CREATE TABLE categories (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

INSERT INTO categories (name)
VALUES ('Muizen'), ('Toetsenborden'), ('Headsets');

SELECT * FROM categories;
