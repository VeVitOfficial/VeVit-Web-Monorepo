@ Změny dat

=== sql-13-modifikace-dat 13

## INSERT

```sql
INSERT INTO produkty (nazev, kategorie, cena, skladem)
VALUES ('Guma', 'papírnictví', 15, 100),
       ('Polštář', 'domov', 420, 3);

SELECT id, nazev, cena FROM produkty WHERE id > 6;
```
```vystup
id | nazev | cena
7 | Myš | 490
8 | Guma | 15
9 | Polštář | 420
```

Sloupce vždy vyjmenuj. `id` databáze doplnila sama. Vložit jde i výsledek dotazu: `INSERT INTO archiv SELECT … FROM …`.

## UPDATE

```sql
UPDATE produkty
SET cena = cena + 10, skladem = skladem - 1
WHERE id = 1;

SELECT nazev, cena, skladem FROM produkty WHERE id < 3;
```
```vystup
nazev | cena | skladem
Kniha | 360 | 11
Sešit | 30 | 200
```

## DELETE

```sql
DELETE FROM polozky WHERE objednavka_id = 5;
SELECT COUNT(*) AS zbylo FROM polozky;
```
```vystup
zbylo
7
```

>! `UPDATE` nebo `DELETE` bez `WHERE` změní **všechny** řádky. Nejdřív si podmínku vyzkoušej v `SELECT` a teprve pak ji použij.

## Smazat všechno

`TRUNCATE TABLE x` vyprázdní tabulku rychleji než `DELETE`. Umí ho PostgreSQL i MySQL, SQLite ne, tam napíšeš `DELETE FROM x`.

## Vložit, nebo upravit

Když řádek s tímto klíčem už existuje, obyčejný `INSERT` skončí chybou. Obejde to `ON CONFLICT` (v MySQL `ON DUPLICATE KEY UPDATE`):

```sql
INSERT INTO produkty (id, nazev, kategorie, cena, skladem)
VALUES (3, 'Pero', 'papírnictví', 49, 20)
ON CONFLICT (id) DO UPDATE SET cena = excluded.cena, skladem = skladem + excluded.skladem;

SELECT nazev, cena, skladem FROM produkty WHERE id = 3;
```
```vystup
nazev | cena | skladem
Pero | 49 | 100
```

> Když ti hodnoty posílá uživatel, nikdy je nelep do textu dotazu. Použij parametry (`WHERE id = ?`). Jinak hrozí SQL injection a útočník si s databází udělá, co chce.

!! Zdražení

Zdraž všechny produkty z kategorie `domov` o 50 Kč.

? `SET cena = cena + 50` a podmínka na kategorii.

```start
UPDATE produkty
SET cena = 50;
```
```reseni
UPDATE produkty
SET cena = cena + 50
WHERE kategorie = 'domov';
```
```testy
-- test: Kategorie domov zdražila
SELECT nazev, cena FROM produkty WHERE kategorie = 'domov';
-- test: Ostatní produkty se nezměnily
SELECT nazev, cena FROM produkty WHERE kategorie <> 'domov';
```

!! Nový zákazník

Přidej zákaznici `Lucie Bílá` z Plzně narozenou 2005. Pak smaž všechny vyprodané produkty, které nikdo nikdy neobjednal.

? Mazání: `WHERE skladem = 0 AND id NOT IN (SELECT produkt_id FROM polozky)`.

```start
INSERT INTO zakaznici (jmeno) VALUES ('Lucie Bílá');
```
```reseni
INSERT INTO zakaznici (jmeno, mesto, rok_narozeni) VALUES ('Lucie Bílá', 'Plzeň', 2005);
DELETE FROM produkty
WHERE skladem = 0 AND id NOT IN (SELECT produkt_id FROM polozky);
```
```testy
-- test: Lucie je v tabulce
SELECT jmeno, mesto, rok_narozeni FROM zakaznici;
-- test: Zbyly správné produkty
SELECT nazev FROM produkty;
```

?? Co udělá `DELETE FROM produkty;`?
- Nic, chybí podmínka
* Smaže všechny řádky
- Smaže tabulku i se strukturou
= Celou tabulku i se strukturou odstraní `DROP TABLE`.

?? Proč v `INSERT` vyjmenovat sloupce?
* Příkaz přežije přidání nového sloupce do tabulky
- Je to povinné
- Kvůli rychlosti
= Bez seznamu musíš zadat hodnoty pro všechny sloupce ve správném pořadí.

?? Jak se bránit SQL injection?
- Zakázat uvozovky
* Posílat hodnoty jako parametry
- Psát dotazy velkými písmeny
= Databáze pak hodnotu nikdy nepovažuje za příkaz.

=== sql-14-transakce 13

Převod peněz jsou dva příkazy: odečíst jednomu, přičíst druhému. Co když mezi nimi vypadne proud? **Transakce** příkazy spojí: provedou se všechny, nebo žádný.

```sql
BEGIN;
UPDATE produkty SET skladem = skladem - 2 WHERE id = 1;
INSERT INTO polozky VALUES (2, 1, 2);
COMMIT;

SELECT skladem FROM produkty WHERE id = 1;
```
```vystup
skladem
10
```

- `BEGIN` začne (v MySQL i `START TRANSACTION`)
- `COMMIT` změny potvrdí
- `ROLLBACK` všechny vrátí

```sql
BEGIN;
DELETE FROM polozky;
SELECT COUNT(*) AS uvnitr FROM polozky;
ROLLBACK;
SELECT COUNT(*) AS po_vraceni FROM polozky;
```
```vystup
uvnitr
0
po_vraceni
8
```

## ACID

- **Atomicity**: vše, nebo nic
- **Consistency**: pravidla tabulek platí před i po
- **Isolation**: souběžné transakce se navzájem neruší
- **Durability**: potvrzená změna přežije i výpadek

## Izolace

Dva lidé kupují poslední kus. Oba si přečtou „skladem 1“ a oba odečtou. Obranou je podmínka přímo ve změně:

```sql
UPDATE produkty SET skladem = skladem - 1
WHERE id = 4 AND skladem >= 1;
SELECT changes() AS zmeneno_radku;
```
```vystup
zmeneno_radku
1
```

Když změna zasáhne nula řádků, zboží mezitím došlo.

>! Transakce drž krátké. Dokud běží, mohou ostatní čekat. Nikdy uvnitř nečekej na uživatele nebo cizí službu.

!! Přesun zásob

V jedné transakci uber 3 kusy produktu 1 a přičti 3 kusy produktu 5. Změny potvrď.

? `BEGIN;`, dvakrát `UPDATE`, `COMMIT;`

```start
BEGIN;
UPDATE produkty SET skladem = skladem - 3 WHERE id = 1;
ROLLBACK;
```
```reseni
BEGIN;
UPDATE produkty SET skladem = skladem - 3 WHERE id = 1;
UPDATE produkty SET skladem = skladem + 3 WHERE id = 5;
COMMIT;
```
```testy
-- test: Obě změny platí
SELECT id, skladem FROM produkty;
-- test: Transakce je ukončená
BEGIN; SELECT 1; ROLLBACK;
```

!! Vrácení částečné chyby

Transakce omylem vynulovala všechny ceny. Oprav ji: přidej návratový bod před chybný příkaz a vrať se k němu, aby zůstala jen změna názvu.

`SAVEPOINT jmeno` vytvoří bod, `ROLLBACK TO jmeno` se k němu vrátí.

? Mezi oba `UPDATE` napiš `SAVEPOINT pred_cenou;`, po druhém `ROLLBACK TO pred_cenou;`.

```start
BEGIN;
UPDATE produkty SET nazev = 'Román' WHERE id = 1;
UPDATE produkty SET cena = 0;
COMMIT;
```
```reseni
BEGIN;
UPDATE produkty SET nazev = 'Román' WHERE id = 1;
SAVEPOINT pred_cenou;
UPDATE produkty SET cena = 0;
ROLLBACK TO pred_cenou;
COMMIT;
```
```testy
-- test: Název se změnil
SELECT nazev FROM produkty WHERE id = 1;
-- test: Ceny zůstaly
SELECT id, cena FROM produkty;
```

?? Co udělá `ROLLBACK`?
- Potvrdí změny
* Vrátí všechny změny od začátku transakce
- Smaže tabulku
= Databáze bude, jako by se nic nestalo.

?? Co znamená písmeno A v ACID?
* Provede se vše, nebo nic
- Automatické ukládání
- Přístup pro všechny
= Atomicity neboli nedělitelnost.

?? Jak zabránit prodeji posledního kusu dvakrát?
- Nejdřív se podívat a pak odečíst
* Odečíst s podmínkou `skladem >= 1` a zkontrolovat počet změněných řádků
- Přidat index
= Kontrola a změna se tak provedou najednou.

@ Návrh databáze

=== sql-15-vytváření-tabulek 15

```sql
CREATE TABLE knihy (
  id INTEGER PRIMARY KEY,
  nazev TEXT NOT NULL,
  isbn TEXT UNIQUE,
  cena INTEGER NOT NULL CHECK (cena >= 0),
  jazyk TEXT NOT NULL DEFAULT 'čeština'
);
INSERT INTO knihy (nazev, isbn, cena) VALUES ('Babička', '978-80-1', 199);
SELECT * FROM knihy;
```
```vystup
id | nazev | isbn | cena | jazyk
1 | Babička | 978-80-1 | 199 | čeština
```

## Datové typy

- celá čísla `INTEGER`, `BIGINT`
- desetinná `NUMERIC(10, 2)` přesně, `REAL` přibližně
- text `TEXT`, `VARCHAR(100)`
- čas `DATE`, `TIMESTAMP`
- pravda `BOOLEAN`

SQLite má jen pět základních typů a datum ukládá jako text `2027-09-01`. Ten se řadí správně.

>! Peníze nikdy neukládej jako `REAL`. Použij `NUMERIC` nebo celé haléře.

## Pravidla (constraints)

- `PRIMARY KEY` jednoznačné číslo řádku
- `NOT NULL` hodnota je povinná
- `UNIQUE` nesmí se opakovat
- `CHECK` vlastní podmínka
- `DEFAULT` výchozí hodnota
- `REFERENCES` cizí klíč: odkazovaný řádek musí existovat

Pravidla v databázi platí pro všechny aplikace. Na kontrolu v jedné z nich se zapomene snadno.

## Mazání s vazbami

`REFERENCES autori(id) ON DELETE CASCADE` smaže s autorem i jeho knihy. `ON DELETE SET NULL` odkaz jen vyprázdní. Bez toho databáze smazání odmítne.

## Změny tabulky

```sql
ALTER TABLE produkty ADD COLUMN sleva INTEGER NOT NULL DEFAULT 0;
SELECT nazev, sleva FROM produkty LIMIT 2;
```
```vystup
nazev | sleva
Kniha | 0
Sešit | 0
```

`DROP TABLE knihy` tabulku smaže i s daty. V projektech se změny píšou do **migrací**, očíslovaných souborů uložených v gitu.

> SQLite kontroluje cizí klíče jen po zapnutí `PRAGMA foreign_keys = ON`. Tady je zapnuté.

!! Tabulka recenzí

Vytvoř tabulku `recenze`: `id` primární klíč, povinné `produkt_id` odkazující na `produkty`, povinné `hvezdy` od 1 do 5, `text` a `datum` s výchozí hodnotou `'2027-01-01'`.

? `hvezdy INTEGER NOT NULL CHECK (hvezdy BETWEEN 1 AND 5)`

```start
CREATE TABLE recenze (
  id INTEGER PRIMARY KEY,
  hvezdy INTEGER
);
```
```reseni
CREATE TABLE recenze (
  id INTEGER PRIMARY KEY,
  produkt_id INTEGER NOT NULL REFERENCES produkty(id),
  hvezdy INTEGER NOT NULL CHECK (hvezdy BETWEEN 1 AND 5),
  text TEXT,
  datum TEXT DEFAULT '2027-01-01'
);
```
```testy
-- test: Platná recenze se uloží s výchozím datem
INSERT INTO recenze (produkt_id, hvezdy) VALUES (1, 5); SELECT produkt_id, hvezdy, text, datum FROM recenze;
-- test: Neplatné hvězdy tabulka odmítne
INSERT OR IGNORE INTO recenze (produkt_id, hvezdy) VALUES (1, 6), (1, 0), (1, NULL); SELECT COUNT(*) FROM recenze;
-- test: Odkazuje na produkty
SELECT "table", "from" FROM pragma_foreign_key_list('recenze');
```

!! Žáci a kroužky

Vytvoř tabulky pro vztah M : N: `zaci` (id, jmeno), `krouzky` (id, nazev) a spojovací `zapisy` (zak_id, krouzek_id). Stejný zápis nesmí jít vložit dvakrát a smazáním žáka zmizí jeho zápisy.

? Složený klíč: `PRIMARY KEY (zak_id, krouzek_id)`. U `zak_id` přidej `ON DELETE CASCADE`.

```setup
-- prázdná databáze
```
```start
CREATE TABLE zaci (id INTEGER PRIMARY KEY, jmeno TEXT NOT NULL);
CREATE TABLE krouzky (id INTEGER PRIMARY KEY, nazev TEXT NOT NULL);
CREATE TABLE zapisy (zak_id INTEGER, krouzek_id INTEGER);
```
```reseni
CREATE TABLE zaci (id INTEGER PRIMARY KEY, jmeno TEXT NOT NULL);
CREATE TABLE krouzky (id INTEGER PRIMARY KEY, nazev TEXT NOT NULL);
CREATE TABLE zapisy (
  zak_id INTEGER NOT NULL REFERENCES zaci(id) ON DELETE CASCADE,
  krouzek_id INTEGER NOT NULL REFERENCES krouzky(id),
  PRIMARY KEY (zak_id, krouzek_id)
);
```
```testy
-- test: Stejný zápis jde vložit jen jednou
INSERT INTO zaci VALUES (1, 'Eva'); INSERT INTO krouzky VALUES (1, 'Šachy'), (2, 'Zpěv'); INSERT OR IGNORE INTO zapisy VALUES (1, 1), (1, 1), (1, 2); SELECT COUNT(*) FROM zapisy;
-- test: Smazání žáka smaže jeho zápisy
DELETE FROM zaci WHERE id = 1; SELECT COUNT(*) FROM zapisy;
-- test: Dva cizí klíče
SELECT "table" FROM pragma_foreign_key_list('zapisy');
```

?? Které pravidlo zakáže prázdnou hodnotu?
- `UNIQUE`
* `NOT NULL`
- `DEFAULT`
= `UNIQUE` hlídá jen opakování.

?? Jaký typ zvolit pro cenu?
- `REAL`
* `NUMERIC(10, 2)` nebo celé haléře
- `TEXT`
= `REAL` ukládá jen přibližně a v součtech se objeví chyby.

?? Co udělá `ON DELETE CASCADE`?
* Smazáním rodiče smaže i navázané řádky
- Zakáže mazání
- Smaže celou tabulku
= Používej ho jen tam, kde navázané řádky bez rodiče nedávají smysl.

=== sql-16-normalizace 14

Normalizace je návod, jak rozdělit data do tabulek, aby každá informace byla uložená jen jednou.

Co je špatně na téhle tabulce?

```text
objednavka | zakaznik | telefon   | mesto | psc    | zbozi
1          | Eva      | 777111222 | Brno  | 602 00 | kniha, pero
2          | Eva      | 777111222 | Brno  | 602 00 | sešit
```

- Změna telefonu znamená opravit víc řádků. Na jeden zapomeneš a data si odporují.
- Zákazníka bez objednávky není kam zapsat.
- Smazáním objednávky přijdeš i o zákazníka.

## První normální forma

V každém políčku jediná hodnota. „kniha, pero“ pravidlo porušuje a nejde podle toho rozumně hledat. Zboží patří do vlastní tabulky po řádcích.

## Druhá normální forma

Týká se tabulek se složeným klíčem. Každý sloupec musí záviset na **celém** klíči. V tabulce `polozky` s klíčem (objednávka, produkt) nemá co dělat název produktu, protože závisí jen na produktu.

## Třetí normální forma

Sloupec nesmí záviset na jiném obyčejném sloupci. Město závisí na PSČ, ne přímo na zákazníkovi, takže patří do tabulky PSČ. Název města u zákazníka se ale v praxi často toleruje.

> Pomůcka: každý sloupec závisí na klíči, na celém klíči a na ničem jiném než na klíči.

**BCNF** je přísnější třetí forma: všechno, na čem něco závisí, musí být samo klíčem. V běžných tabulkách vyjde stejně jako 3NF.

## Kdy pravidlo porušit

Cena v objednávce má být **zkopírovaná** z produktu v okamžiku nákupu. Zdražení nesmí změnit staré účtenky. To není chyba, je to jiná informace. Souhrny se někdy ukládají zvlášť i kvůli rychlosti.

!! Rozděl tabulku

Tabulka `stare` opakuje údaje o autorovi. Vytvoř `autori` (id, jmeno, zeme) a `knihy` (id, nazev, autor_id) a převeď do nich data. Čísla autorů zvol podle abecedy: Čapek 1, Němcová 2.

? `INSERT INTO knihy (nazev, autor_id) SELECT s.kniha, a.id FROM stare s JOIN autori a ON a.jmeno = s.autor`

```setup
CREATE TABLE stare (kniha TEXT, autor TEXT, zeme TEXT);
INSERT INTO stare VALUES ('R.U.R.','Čapek','Česko'),('Babička','Němcová','Česko'),('Krakatit','Čapek','Česko');
```
```start
CREATE TABLE autori (id INTEGER PRIMARY KEY, jmeno TEXT, zeme TEXT);
CREATE TABLE knihy (id INTEGER PRIMARY KEY, nazev TEXT, autor_id INTEGER);
```
```reseni
CREATE TABLE autori (id INTEGER PRIMARY KEY, jmeno TEXT NOT NULL, zeme TEXT);
CREATE TABLE knihy (id INTEGER PRIMARY KEY, nazev TEXT NOT NULL, autor_id INTEGER REFERENCES autori(id));
INSERT INTO autori (id, jmeno, zeme) VALUES (1, 'Čapek', 'Česko'), (2, 'Němcová', 'Česko');
INSERT INTO knihy (nazev, autor_id)
SELECT s.kniha, a.id FROM stare s JOIN autori a ON a.jmeno = s.autor;
```
```testy
-- test: Každý autor jen jednou
SELECT id, jmeno, zeme FROM autori;
-- test: Knihy odkazují na autory
SELECT nazev, autor_id FROM knihy;
```

!! Cena v okamžiku nákupu

Do tabulky `polozky` přidej sloupec `cena_kus` a vyplň ho aktuální cenou produktu. Potom zdraž všechny produkty o 100 Kč. Ceny v položkách zůstanou původní.

? `UPDATE polozky SET cena_kus = (SELECT cena FROM produkty WHERE id = polozky.produkt_id)`

```start
ALTER TABLE polozky ADD COLUMN cena_kus INTEGER;
UPDATE produkty SET cena = cena + 100;
```
```reseni
ALTER TABLE polozky ADD COLUMN cena_kus INTEGER;
UPDATE polozky SET cena_kus = (SELECT cena FROM produkty WHERE id = polozky.produkt_id);
UPDATE produkty SET cena = cena + 100;
```
```testy
-- test: Položky mají původní cenu
SELECT objednavka_id, produkt_id, cena_kus FROM polozky;
-- test: Produkty zdražily
SELECT id, cena FROM produkty;
```

?? Co porušuje hodnota „kniha, pero“ v jednom políčku?
* První normální formu
- Druhou normální formu
- Nic
= V políčku má být jediná hodnota.

?? Jaký hlavní problém normalizace řeší?
- Pomalé dotazy
* Stejná informace uložená na více místech
- Málo místa na disku
= Opakované údaje si dřív nebo později začnou odporovat.

?? Proč uložit cenu i do položky objednávky?
- Kvůli rychlosti
* Je to cena v době nákupu, která se už nesmí změnit
- Je to chyba návrhu
= Současná cena produktu a zaplacená cena jsou dvě různé informace.

=== sql-17-indexy 13

Bez indexu databáze při hledání projde celou tabulku. **Index** je jako rejstřík na konci knihy: seřazené hodnoty s odkazem na řádek.

```sql
EXPLAIN QUERY PLAN SELECT * FROM objednavky WHERE zakaznik_id = 1;
```
```vystup
id | parent | notused | detail
2 | 0 | 216 | SCAN objednavky
```

`SCAN` znamená procházení celé tabulky. Přidáme index:

```sql
CREATE INDEX idx_objednavky_zakaznik ON objednavky (zakaznik_id);
EXPLAIN QUERY PLAN SELECT * FROM objednavky WHERE zakaznik_id = 1;
```
```vystup
id | parent | notused | detail
3 | 0 | 61 | SEARCH objednavky USING INDEX idx_objednavky_zakaznik (zakaznik_id=?)
```

`SEARCH … USING INDEX` už skočí rovnou na místo. V PostgreSQL a MySQL použiješ `EXPLAIN` nebo `EXPLAIN ANALYZE`, výpis vypadá jinak.

## Jak je rychlý

Většina indexů je **B-strom**. V milionu řádků najde hodnotu asi na dvacet porovnání. Protože je seřazený, pomůže i s rozsahy (`cena > 100`) a s `ORDER BY`.

## Kdy ho přidat

- sloupce ve `WHERE`, v `JOIN` a cizí klíče
- primární klíč a `UNIQUE` index mají automaticky

## Cena

Každý index se musí upravit při každém zápisu a zabírá místo. Neindexuj proto všechno.

## Kdy nepomůže

- `WHERE LOWER(jmeno) = 'eva'`: hledáš podle výsledku funkce, ne sloupce
- `LIKE '%text'`: začátek neznáš, jako hledat ve slovníku podle konce slova
- podmínka, které vyhoví velká část tabulky

>! Index přes dva sloupce `(mesto, jmeno)` pomůže s hledáním podle města i podle obou, ale ne podle samotného jména. Na pořadí záleží.

!! Zrychli hledání

Dotaz hledá produkty jedné kategorie seřazené podle ceny. Vytvoř jeden index `idx_kategorie_cena`, který pomůže s filtrem i řazením.

? Nejdřív sloupec s rovností, potom sloupec řazení: `(kategorie, cena)`.

```start
CREATE INDEX idx_kategorie_cena ON produkty (cena);
```
```reseni
CREATE INDEX idx_kategorie_cena ON produkty (kategorie, cena);
```
```testy
-- test: Sloupce ve správném pořadí
SELECT seqno, name FROM pragma_index_info('idx_kategorie_cena');
-- test: Index patří tabulce produktů
SELECT COUNT(*) FROM pragma_index_list('produkty') WHERE name = 'idx_kategorie_cena';
```

!! Jedinečné uživatelské jméno

Tabulce `zakaznici` přidej sloupec `prezdivka` a vytvoř pro něj jedinečný index `idx_prezdivka`, aby si dva zákazníci nemohli zvolit stejnou.

? `CREATE UNIQUE INDEX jméno ON tabulka (sloupec)`

```start
ALTER TABLE zakaznici ADD COLUMN prezdivka TEXT;
```
```reseni
ALTER TABLE zakaznici ADD COLUMN prezdivka TEXT;
CREATE UNIQUE INDEX idx_prezdivka ON zakaznici (prezdivka);
```
```testy
-- test: Stejná přezdívka projde jen jednou
UPDATE OR IGNORE zakaznici SET prezdivka = 'evka' WHERE id = 1; UPDATE OR IGNORE zakaznici SET prezdivka = 'evka' WHERE id = 2; SELECT id, prezdivka FROM zakaznici;
-- test: Index je jedinečný
SELECT name, "unique" FROM pragma_index_list('zakaznici');
```

?? Jakou nevýhodu má index?
- Zpomaluje čtení
* Zpomaluje zápis a zabírá místo
- Mění pořadí sloupců
= Při každém vložení řádku se musí upravit i index.

?? Který dotaz index na `jmeno` obvykle nevyužije?
- `WHERE jmeno = 'Eva'`
- `ORDER BY jmeno`
* `WHERE jmeno LIKE '%va'`
= Bez začátku hodnoty se v seřazeném seznamu hledat nedá.

?? Jak zjistíš, jestli dotaz index používá?
* Přes `EXPLAIN`
- Podle barvy výsledku
- Nejde to zjistit
= Ukáže plán, podle kterého databáze dotaz provede.

=== sql-18-pohledy-views 11

Pohled je uložený dotaz, který se tváří jako tabulka.

```sql
CREATE VIEW ucty AS
SELECT o.id AS objednavka, z.jmeno, o.datum, SUM(pol.kusu * p.cena) AS celkem
FROM objednavky o
LEFT JOIN zakaznici z ON z.id = o.zakaznik_id
JOIN polozky pol ON pol.objednavka_id = o.id
JOIN produkty p ON p.id = pol.produkt_id
GROUP BY o.id;

SELECT jmeno, celkem FROM ucty WHERE celkem > 500 ORDER BY celkem DESC;
```
```vystup
jmeno | celkem
Iva Krátká | 2080
Jan Dvořák | 1290
```

Složité spojení napíšeš jednou a dál pracuješ s jednoduchou tabulkou.

## Data se neukládají

Pohled se vyhodnotí při každém dotazu, takže je vždy aktuální:

```sql
CREATE VIEW dostupne AS SELECT nazev, cena FROM produkty WHERE skladem > 0;
SELECT COUNT(*) AS pred FROM dostupne;
UPDATE produkty SET skladem = 4 WHERE id = 5;
SELECT COUNT(*) AS po FROM dostupne;
```
```vystup
pred
5
po
6
```

## K čemu jsou

- zjednodušení často používaných dotazů
- skrytí sloupců: účetní uvidí pohled bez rodných čísel
- stálé rozhraní, i když se tabulky pod ním změní

## Materializované pohledy

PostgreSQL umí `CREATE MATERIALIZED VIEW`. Výsledek uloží, takže je rychlý, ale musíš ho obnovovat příkazem `REFRESH MATERIALIZED VIEW`. Hodí se na denní přehledy.

>! Obyčejný pohled dotaz nezrychlí. A pohled nad pohledem nad pohledem se špatně ladí.

Úprava: `DROP VIEW ucty` a vytvořit znovu. PostgreSQL umí i `CREATE OR REPLACE VIEW`.

!! Pohled na prodeje

Vytvoř pohled `prodeje` se sloupci `nazev` a `prodano` (součet kusů) pro všechny produkty, neprodané mají 0.

? `LEFT JOIN` na `polozky`, `COALESCE(SUM(kusu), 0) AS prodano` a `GROUP BY`.

```start
CREATE VIEW prodeje AS
SELECT nazev, 0 AS prodano FROM produkty;
```
```reseni
CREATE VIEW prodeje AS
SELECT p.nazev, COALESCE(SUM(pol.kusu), 0) AS prodano
FROM produkty p
LEFT JOIN polozky pol ON pol.produkt_id = p.id
GROUP BY p.id, p.nazev;
```
```testy
-- test: Prodeje všech produktů
SELECT nazev, prodano FROM prodeje;
-- test: Pohled reaguje na nová data
INSERT INTO polozky VALUES (2, 7, 4); SELECT nazev, prodano FROM prodeje WHERE nazev = 'Myš';
```

!! Bez osobních údajů

Vytvoř pohled `zakaznici_verejne` se sloupci `id`, `krestni` (část jména před mezerou) a `mesto`, prázdné město nahraď `neuvedeno`.

? `substr(jmeno, 1, instr(jmeno, ' ') - 1)` vrátí text před mezerou.

```start
CREATE VIEW zakaznici_verejne AS
SELECT id, jmeno AS krestni, mesto FROM zakaznici;
```
```reseni
CREATE VIEW zakaznici_verejne AS
SELECT id, substr(jmeno, 1, instr(jmeno, ' ') - 1) AS krestni, COALESCE(mesto, 'neuvedeno') AS mesto
FROM zakaznici;
```
```testy
-- test: Křestní jména a města
SELECT id, krestni, mesto FROM zakaznici_verejne;
```

?? Kde jsou data obyčejného pohledu?
- V nové tabulce
* V původních tabulkách, pohled je jen dotaz
- V paměti prohlížeče
= Proto je pohled vždy aktuální.

?? Zrychlí obyčejný pohled pomalý dotaz?
- Ano
* Ne, dotaz se provede pokaždé znovu
- Jen v SQLite
= Výsledek ukládá až materializovaný pohled.

?? Jak pohled pomáhá s bezpečností?
* Ukáže jen vybrané sloupce a řádky
- Šifruje data
- Vyžaduje heslo
= Uživatel dostane právo na pohled, ne na celou tabulku.

@ Závěrečný projekt

=== sql-19-malý-projekt 60

Navrhneš databázi e-shopu od začátku a položíš jí otázky, které zajímají majitele.

## Od zadání k tabulkám

„Zákazníci objednávají zboží. Zboží patří do kategorií. Objednávka může mít víc položek.“

Podstatná jména jsou kandidáti na tabulky: zákazník, zboží, kategorie, objednávka, položka. Pak hledej vztahy:

- kategorie 1 : N zboží
- zákazník 1 : N objednávky
- objednávky M : N zboží, tedy spojovací tabulka `polozky`

```text
kategorie ──< produkty ──< polozky >── objednavky >── zakaznici
```

## Kontrolní otázky

- Má každá tabulka primární klíč?
- Je každá informace jen na jednom místě?
- Které hodnoty jsou povinné? Které se nesmí opakovat?
- Co se stane při mazání?
- Uloží se cena v okamžiku nákupu?

## Pokročilé dotazy

**Okenní funkce** počítají souhrn, ale řádky neslučují. Pořadí produktů uvnitř kategorie:

```sql
SELECT kategorie, nazev, cena,
  RANK() OVER (PARTITION BY kategorie ORDER BY cena DESC) AS poradi
FROM produkty;
```
```vystup
kategorie | nazev | cena | poradi
domov | Lampa | 890 | 1
domov | Hrnek | 160 | 2
elektro | Sluchátka | 1290 | 1
elektro | Myš | 490 | 2
papírnictví | Kniha | 350 | 1
papírnictví | Pero | 45 | 2
papírnictví | Sešit | 30 | 3
```

> Než na skutečném projektu spustíš změnu, měj zálohu a vyzkoušej ji na kopii dat.

!! 1. Schéma

Vytvoř tabulky:

`kategorie` (id, nazev povinný a jedinečný)
`produkty` (id, nazev povinný, cena povinná a nezáporná, kategorie_id povinný odkaz)
`objednavky` (id, email povinný, stav povinný, výchozí `nová`)
`polozky` (objednavka_id, produkt_id, kusu aspoň 1, cena_kus povinná; klíč z prvních dvou; smazáním objednávky zmizí i položky)

? Nejdřív tabulky, na které se odkazuje. Pravidla: `UNIQUE`, `CHECK`, `DEFAULT`, `REFERENCES … ON DELETE CASCADE`.

```setup
-- prázdná databáze
```
```start
CREATE TABLE kategorie (id INTEGER PRIMARY KEY, nazev TEXT);
```
```reseni
CREATE TABLE kategorie (
  id INTEGER PRIMARY KEY,
  nazev TEXT NOT NULL UNIQUE
);
CREATE TABLE produkty (
  id INTEGER PRIMARY KEY,
  nazev TEXT NOT NULL,
  cena INTEGER NOT NULL CHECK (cena >= 0),
  kategorie_id INTEGER NOT NULL REFERENCES kategorie(id)
);
CREATE TABLE objednavky (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL,
  stav TEXT NOT NULL DEFAULT 'nová'
);
CREATE TABLE polozky (
  objednavka_id INTEGER NOT NULL REFERENCES objednavky(id) ON DELETE CASCADE,
  produkt_id INTEGER NOT NULL REFERENCES produkty(id),
  kusu INTEGER NOT NULL CHECK (kusu >= 1),
  cena_kus INTEGER NOT NULL,
  PRIMARY KEY (objednavka_id, produkt_id)
);
```
```testy
-- test: Kategorie se neopakují a mají název
INSERT OR IGNORE INTO kategorie (id, nazev) VALUES (1, 'A'), (2, 'A'), (3, NULL); SELECT id, nazev FROM kategorie;
-- test: Produkt potřebuje nezápornou cenu
INSERT OR IGNORE INTO produkty (id, nazev, cena, kategorie_id) VALUES (1, 'X', 10, 1), (2, 'Y', -1, 1), (3, 'Z', NULL, 1); SELECT id FROM produkty;
-- test: Objednávka má výchozí stav
INSERT INTO objednavky (id, email) VALUES (1, 'a@b.cz'); SELECT id, stav FROM objednavky;
-- test: Položky hlídají počet kusů a opakování
INSERT OR IGNORE INTO polozky (objednavka_id, produkt_id, kusu, cena_kus) VALUES (1, 1, 0, 10), (1, 1, 2, 10), (1, 1, 5, 10); SELECT kusu FROM polozky;
-- test: Smazání objednávky smaže položky
DELETE FROM objednavky WHERE id = 1; SELECT COUNT(*) FROM polozky;
```

!! 2. Tržby po měsících

Z ukázkového obchodu vypiš pro každý měsíc (tvar `2027-01`) počet objednávek a tržbu, od nejstaršího.

? Objednávka má víc položek, proto počítej `COUNT(DISTINCT o.id)`.

```start
SELECT strftime('%Y-%m', o.datum) AS mesic, COUNT(*) AS objednavek
FROM objednavky o
JOIN polozky pol ON pol.objednavka_id = o.id
GROUP BY mesic;
```
```reseni
SELECT strftime('%Y-%m', o.datum) AS mesic,
  COUNT(DISTINCT o.id) AS objednavek,
  SUM(pol.kusu * p.cena) AS trzba
FROM objednavky o
JOIN polozky pol ON pol.objednavka_id = o.id
JOIN produkty p ON p.id = pol.produkt_id
GROUP BY mesic
ORDER BY mesic;
```
```testy
-- poradi: Měsíce s počtem objednávek a tržbou
```

!! 3. Nejprodávanější v kategorii

Pro každou kategorii vypiš produkt, kterého se prodalo nejvíc kusů: kategorie, název, kusy.

? V `WITH` spočítej součty a `RANK() OVER (PARTITION BY kategorie ORDER BY … DESC)`, potom vyber řádky s pořadím 1.

```start
SELECT p.kategorie, p.nazev, SUM(pol.kusu) AS kusu
FROM produkty p
JOIN polozky pol ON pol.produkt_id = p.id
GROUP BY p.id;
```
```reseni
WITH soucty AS (
  SELECT p.kategorie, p.nazev, SUM(pol.kusu) AS kusu,
    RANK() OVER (PARTITION BY p.kategorie ORDER BY SUM(pol.kusu) DESC) AS poradi
  FROM produkty p
  JOIN polozky pol ON pol.produkt_id = p.id
  GROUP BY p.id, p.kategorie, p.nazev
)
SELECT kategorie, nazev, kusu FROM soucty WHERE poradi = 1;
```
```testy
-- test: Vítěz každé kategorie
```

?? Čím začít návrh databáze?
- Indexy
* Věcmi, které se mají evidovat, a vztahy mezi nimi
- Dotazy na tržby
= Z podstatných jmen v zadání bývají tabulky.

?? Čím se okenní funkce liší od `GROUP BY`?
* Neslučuje řádky, souhrn připíše ke každému
- Je zastaralá
- Umí jen součty
= Proto jde vypsat produkt i jeho pořadí v kategorii.

?? Proč po spojení s položkami počítat `COUNT(DISTINCT o.id)`?
- Kvůli rychlosti
* Objednávka se po spojení opakuje tolikrát, kolik má položek
- `COUNT(*)` nefunguje s `JOIN`
= Bez `DISTINCT` bys počítal položky, ne objednávky.
