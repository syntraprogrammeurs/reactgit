-- Hoofdstuk 26: voer dit uit als gebruiker postgres, in de database postgres.
-- Voer de drie opdrachten één voor één uit.

CREATE USER techstore WITH PASSWORD 'techstore' CREATEDB;

CREATE DATABASE techstore OWNER techstore;

CREATE DATABASE techstore_oefen OWNER techstore;
