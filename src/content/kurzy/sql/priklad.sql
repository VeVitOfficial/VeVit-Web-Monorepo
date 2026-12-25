CREATE TABLE zakaznici (id INTEGER PRIMARY KEY, jmeno TEXT NOT NULL, mesto TEXT, rok_narozeni INTEGER);
CREATE TABLE produkty (id INTEGER PRIMARY KEY, nazev TEXT NOT NULL, kategorie TEXT NOT NULL, cena INTEGER NOT NULL, skladem INTEGER NOT NULL);
CREATE TABLE objednavky (id INTEGER PRIMARY KEY, zakaznik_id INTEGER REFERENCES zakaznici(id), datum TEXT NOT NULL);
CREATE TABLE polozky (objednavka_id INTEGER REFERENCES objednavky(id), produkt_id INTEGER REFERENCES produkty(id), kusu INTEGER NOT NULL, PRIMARY KEY (objednavka_id, produkt_id));
INSERT INTO zakaznici VALUES (1,'Eva Malá','Brno',2008),(2,'Jan Dvořák','Praha',1995),(3,'Iva Krátká','Brno',1987),(4,'Petr Veselý',NULL,2001),(5,'Ota Novák','Ostrava',1979);
INSERT INTO produkty VALUES (1,'Kniha','papírnictví',350,12),(2,'Sešit','papírnictví',30,200),(3,'Pero','papírnictví',45,80),(4,'Lampa','domov',890,5),(5,'Hrnek','domov',160,0),(6,'Sluchátka','elektro',1290,7),(7,'Myš','elektro',490,0);
INSERT INTO objednavky VALUES (1,1,'2027-01-10'),(2,2,'2027-01-15'),(3,1,'2027-02-03'),(4,3,'2027-02-20'),(5,NULL,'2027-03-01');
INSERT INTO polozky VALUES (1,1,1),(1,2,5),(2,6,1),(3,3,2),(3,5,1),(4,4,2),(4,2,10),(5,2,1);
