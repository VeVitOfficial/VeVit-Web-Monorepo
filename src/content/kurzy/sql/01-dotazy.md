@ Čtení dat

=== sql-01-úvod-do-databází 10

Databáze ukládá data tak, aby se v nich dalo rychle hledat a mohlo s nimi pracovat víc lidí najednou. **Relační** databáze je drží v tabulkách.

- **sloupec** má jméno a typ (jméno, cena)
- **řádek** je jeden záznam (jeden produkt)
- **primární klíč** je sloupec, který řádek jednoznačně určuje, obvykle `id`

SQL je jazyk, kterým se databáze ptáš. Popíšeš, **co** chceš, a databáze sama vymyslí, jak to najít.

```sql
SELECT * FROM zakaznici;
```
```vystup
id | jmeno | mesto | rok_narozeni
1 | Eva Malá | Brno | 2008
2 | Jan Dvořák | Praha | 1995
3 | Iva Krátká | Brno | 1987
4 | Petr Veselý | NULL | 2001
5 | Ota Novák | Ostrava | 1979
```

## Data v tomhle kurzu

Celý kurz používá malý obchod se čtyřmi tabulkami:

- `zakaznici` (id, jmeno, mesto, rok_narozeni)
- `produkty` (id, nazev, kategorie, cena, skladem)
- `objednavky` (id, zakaznik_id, datum)
- `polozky` (objednavka_id, produkt_id, kusu)

`zakaznik_id` v objednávce odkazuje na `id` zákazníka. Takovému sloupci se říká **cizí klíč**. Díky němu není nutné jméno zákazníka opisovat do každé objednávky.

## Proč ne tabulka v Excelu?

Databáze hlídá pravidla (cena nesmí chybět), zvládne miliony řádků a současné zápisy od mnoha uživatelů.

> Cvičení běží v databázi SQLite přímo v prohlížeči. Dotazy fungují skoro stejně i v PostgreSQL a MySQL. Kde se liší, dozvíš se.

!! První dotaz

Vypiš celou tabulku `produkty`.

? Stejně jako v ukázce, jen s jiným jménem tabulky.

```start
SELECT * FROM zakaznici;
```
```reseni
SELECT * FROM produkty;
```
```testy
-- test: Všechny produkty se všemi sloupci
```

!! Druhá tabulka

Vypiš všechny řádky tabulky `polozky`. Podívej se, že jedna objednávka v ní má víc řádků.

? `SELECT * FROM jméno_tabulky;`

```start
-- sem napiš dotaz
```
```reseni
SELECT * FROM polozky;
```
```testy
-- test: Všechny položky objednávek
```

?? Co je primární klíč?
- Heslo k databázi
* Sloupec, který jednoznačně určuje řádek
- První řádek tabulky
= Dva řádky nikdy nemají stejnou hodnotu primárního klíče.

?? K čemu je cizí klíč?
* Odkazuje na řádek v jiné tabulce
- Šifruje data
- Řadí řádky
= Například `zakaznik_id` v objednávce ukazuje na zákazníka.

?? Co popisuje dotaz v SQL?
- Postup hledání krok za krokem
* Jaká data chceš
- Vzhled tabulky
= Způsob provedení si databáze zvolí sama.

=== sql-02-select-základy 11

Za `SELECT` píšeš sloupce, za `FROM` tabulku. Hvězdička znamená všechny sloupce.

```sql
SELECT nazev, cena FROM produkty;
```
```vystup
nazev | cena
Kniha | 350
Sešit | 30
Pero | 45
Lampa | 890
Hrnek | 160
Sluchátka | 1290
Myš | 490
```

Vypisuj jen to, co potřebuješ. Dotaz je rychlejší a nerozbije se, když do tabulky někdo přidá sloupec.

## Výpočty a aliasy

Ve výběru jde počítat. Slovem `AS` sloupec pojmenuješ.

```sql
SELECT nazev, cena * skladem AS hodnota_skladu
FROM produkty;
```
```vystup
nazev | hodnota_skladu
Kniha | 4200
Sešit | 6000
Pero | 3600
Lampa | 4450
Hrnek | 0
Sluchátka | 9030
Myš | 0
```

Texty spojuje `||`, zaokrouhluje `ROUND(číslo, míst)`, velikost písmen mění `UPPER` a `LOWER`.

```sql
SELECT nazev || ' za ' || cena || ' Kč' AS popis, ROUND(cena / 1.21, 2) AS bez_dph
FROM produkty;
```
```vystup
popis | bez_dph
Kniha za 350 Kč | 289.26
Sešit za 30 Kč | 24.79
Pero za 45 Kč | 37.19
Lampa za 890 Kč | 735.54
Hrnek za 160 Kč | 132.23
Sluchátka za 1290 Kč | 1066.12
Myš za 490 Kč | 404.96
```

Texty patří do **jednoduchých** uvozovek. Dvojité jsou pro jména sloupců.

>! Celé číslo dělené celým číslem dá v SQLite i PostgreSQL zase celé: `5 / 2` je 2. Napiš `5 / 2.0`.

## Bez opakování

```sql
SELECT DISTINCT kategorie FROM produkty;
```
```vystup
kategorie
papírnictví
domov
elektro
```

> Na velikosti písmen v příkazech nezáleží. Zvykem je psát klíčová slova velkými.

!! Ceník

Vypiš název produktu a cenu po slevě 10 % pod jménem `po_sleve`.

? `cena * 0.9 AS po_sleve`

```start
SELECT nazev, cena FROM produkty;
```
```reseni
SELECT nazev, cena * 0.9 AS po_sleve FROM produkty;
```
```testy
-- test: Názvy a ceny po slevě
```

!! Odkud jsou zákazníci

Vypiš města z tabulky `zakaznici`, každé jen jednou.

? Slovo `DISTINCT` patří hned za `SELECT`.

```start
SELECT mesto FROM zakaznici;
```
```reseni
SELECT DISTINCT mesto FROM zakaznici;
```
```testy
-- test: Každé město jednou
```

?? Co dělá `AS`?
- Seřadí výsledek
* Pojmenuje sloupec ve výsledku
- Přejmenuje sloupec v tabulce
= Tabulka samotná se nezmění.

?? Kolik je v SQLite `7 / 2`?
- 3.5
* 3
- 4
= Dělení dvou celých čísel desetinnou část zahodí.

?? Jak zapíšeš text v SQL?
* `'Brno'`
- `"Brno"`
- `Brno`
= Dvojité uvozovky označují jména sloupců a tabulek.

=== sql-03-where-a-filtrování 13

`WHERE` nechá jen řádky, které splňují podmínku.

```sql
SELECT nazev, cena FROM produkty
WHERE cena > 300 AND skladem > 0;
```
```vystup
nazev | cena
Kniha | 350
Lampa | 890
Sluchátka | 1290
```

Porovnání: `=`, `<>` (nerovná se), `<`, `<=`, `>`, `>=`. Podmínky spojuje `AND`, `OR` a `NOT`.

>! `AND` má přednost před `OR`. Když je mícháš, piš závorky: `WHERE (a OR b) AND c`.

## Zkratky

- `cena BETWEEN 100 AND 500` je včetně obou mezí
- `kategorie IN ('domov', 'elektro')` jedna z hodnot
- `nazev LIKE 'S%'` podle vzoru: `%` je cokoli, `_` jeden znak

```sql
SELECT nazev, cena FROM produkty
WHERE nazev LIKE 'S%' OR cena BETWEEN 40 AND 160;
```
```vystup
nazev | cena
Sešit | 30
Pero | 45
Hrnek | 160
Sluchátka | 1290
```

## NULL znamená „nevíme“

Prázdná hodnota se nerovná ničemu, ani jiné prázdné hodnotě. Proto má vlastní zápis `IS NULL` a `IS NOT NULL`.

```sql
SELECT jmeno FROM zakaznici WHERE mesto IS NULL;
```
```vystup
jmeno
Petr Veselý
```

`WHERE mesto = NULL` nevrátí nikdy nic. A `WHERE mesto <> 'Brno'` vynechá i zákazníka bez města, protože o něm nevíme, že z Brna není.

```sql
SELECT jmeno, COALESCE(mesto, 'neuvedeno') AS mesto
FROM zakaznici
WHERE mesto <> 'Brno' OR mesto IS NULL;
```
```vystup
jmeno | mesto
Jan Dvořák | Praha
Petr Veselý | neuvedeno
Ota Novák | Ostrava
```

`COALESCE` vrátí první hodnotu, která není `NULL`.

!! Co je k mání

Vypiš název a cenu produktů z kategorií `domov` a `elektro`, které jsou skladem a stojí nejvýš 1000 Kč.

? `kategorie IN (…) AND skladem > 0 AND cena <= 1000`

```start
SELECT nazev, cena FROM produkty
WHERE kategorie = 'domov';
```
```reseni
SELECT nazev, cena FROM produkty
WHERE kategorie IN ('domov', 'elektro') AND skladem > 0 AND cena <= 1000;
```
```testy
-- test: Vyhovující produkty
```

!! Mimo Brno

Vypiš jména zákazníků, u kterých není uvedeno Brno. Patří mezi ně i ti bez vyplněného města.

? K podmínce `mesto <> 'Brno'` přidej přes `OR` ještě `mesto IS NULL`.

```start
SELECT jmeno FROM zakaznici
WHERE mesto <> 'Brno';
```
```reseni
SELECT jmeno FROM zakaznici
WHERE mesto <> 'Brno' OR mesto IS NULL;
```
```testy
-- test: I zákazník bez města
```

?? Jak najdeš řádky s prázdným městem?
- `WHERE mesto = NULL`
* `WHERE mesto IS NULL`
- `WHERE mesto = ''`
= Prázdný text a `NULL` nejsou totéž.

?? Co najde `LIKE '%ka'`?
- Texty začínající na „ka“
* Texty končící na „ka“
- Jen slovo „ka“
= Procento zastupuje libovolný počet znaků.

?? Zahrne `BETWEEN 10 AND 20` i dvacítku?
* Ano
- Ne
- Jen u textů
= Obě meze patří do rozsahu.

=== sql-04-řazení-a-limit 11

Bez řazení databáze pořadí nezaručuje. Když ti na něm záleží, vždy napiš `ORDER BY`.

```sql
SELECT nazev, cena FROM produkty
ORDER BY cena DESC;
```
```vystup
nazev | cena
Sluchátka | 1290
Lampa | 890
Myš | 490
Kniha | 350
Hrnek | 160
Pero | 45
Sešit | 30
```

`ASC` je vzestupně (výchozí), `DESC` sestupně. Podle víc sloupců se řadí postupně: druhý rozhoduje, jen když je první stejný.

```sql
SELECT kategorie, nazev, cena FROM produkty
ORDER BY kategorie, cena DESC;
```
```vystup
kategorie | nazev | cena
domov | Lampa | 890
domov | Hrnek | 160
elektro | Sluchátka | 1290
elektro | Myš | 490
papírnictví | Kniha | 350
papírnictví | Pero | 45
papírnictví | Sešit | 30
```

## Jen pár řádků

```sql
SELECT nazev, cena FROM produkty
ORDER BY cena DESC
LIMIT 3;
```
```vystup
nazev | cena
Sluchátka | 1290
Lampa | 890
Myš | 490
```

`OFFSET` začátek přeskočí. Tak vzniká stránkování: třetí stránka po deseti je `LIMIT 10 OFFSET 20`.

>! Stránkuj jen s řazením podle něčeho jedinečného, třeba `ORDER BY cena, id`. Jinak se tentýž řádek může objevit na dvou stránkách.

`LIMIT` funguje v SQLite, PostgreSQL i MySQL. SQL Server používá `TOP` nebo `OFFSET … FETCH`.

## Pořadí částí

Části dotazu mají pevné pořadí: `SELECT`, `FROM`, `WHERE`, `ORDER BY`, `LIMIT`.

> Česká abeceda je zvláštní kapitola. SQLite řadí podle kódů znaků, takže „Š“ skončí až za „Z“. Ostatní databáze umí správné řazení nastavit přes `COLLATE`.

!! Nejmladší zákazníci

Vypiš jméno a rok narození dvou nejmladších zákazníků, nejmladší první.

? Nejmladší má **nejvyšší** rok narození.

```start
SELECT jmeno, rok_narozeni FROM zakaznici;
```
```reseni
SELECT jmeno, rok_narozeni FROM zakaznici
ORDER BY rok_narozeni DESC
LIMIT 2;
```
```testy
-- poradi: Dva nejmladší ve správném pořadí
```

!! Druhá stránka

Produkty řadíme od nejlevnějšího a zobrazujeme po třech. Vypiš název a cenu produktů na **druhé** stránce.

? Přeskoč první tři: `LIMIT 3 OFFSET 3`.

```start
SELECT nazev, cena FROM produkty
ORDER BY cena
LIMIT 3;
```
```reseni
SELECT nazev, cena FROM produkty
ORDER BY cena
LIMIT 3 OFFSET 3;
```
```testy
-- poradi: Čtvrtý až šestý produkt
```

?? V jakém pořadí vrátí řádky dotaz bez `ORDER BY`?
- Podle `id`
* Není zaručené
- Podle abecedy
= Často vypadá správně, spolehnout se na to ale nejde.

?? Co udělá `ORDER BY mesto, jmeno`?
* Seřadí podle města a uvnitř města podle jména
- Seřadí jen podle jména
- Vypíše dva seznamy
= Druhý sloupec rozhoduje shody v prvním.

?? Jak vypíšeš 5 nejdražších produktů?
- `LIMIT 5`
* `ORDER BY cena DESC LIMIT 5`
- `ORDER BY 5`
= Bez řazení by to bylo pět libovolných řádků.

@ Souhrny

=== sql-05-agregační-funkce 11

Agregační funkce z mnoha řádků spočítá jednu hodnotu.

```sql
SELECT COUNT(*) AS pocet, SUM(skladem) AS kusu, ROUND(AVG(cena), 1) AS prumer, MIN(cena) AS nejlevnejsi, MAX(cena) AS nejdrazsi
FROM produkty;
```
```vystup
pocet | kusu | prumer | nejlevnejsi | nejdrazsi
7 | 304 | 465 | 30 | 1290
```

`WHERE` se použije dřív, takže souhrn počítá jen z vybraných řádků:

```sql
SELECT COUNT(*) AS vyprodano FROM produkty WHERE skladem = 0;
```
```vystup
vyprodano
2
```

## NULL se přeskakuje

- `COUNT(*)` počítá řádky
- `COUNT(sloupec)` počítá řádky, kde hodnota **není** prázdná
- `COUNT(DISTINCT sloupec)` počítá různé hodnoty

```sql
SELECT COUNT(*) AS lidi, COUNT(mesto) AS s_mestem, COUNT(DISTINCT mesto) AS mest
FROM zakaznici;
```
```vystup
lidi | s_mestem | mest
5 | 4 | 3
```

Prázdné hodnoty vynechá i `AVG` a `SUM`. Součet žádných řádků není 0, ale `NULL`. Pomůže `COALESCE(SUM(x), 0)`.

>! Agregaci nemíchej s obyčejným sloupcem: `SELECT nazev, MAX(cena)`. PostgreSQL to odmítne. Nejdražší produkt najdeš přes `ORDER BY cena DESC LIMIT 1`.

!! Hodnota skladu

Spočítej celkovou hodnotu zboží na skladě (cena krát počet kusů) pod jménem `hodnota`.

? Uvnitř `SUM` jde násobit: `SUM(cena * skladem)`.

```start
SELECT SUM(cena) AS hodnota FROM produkty;
```
```reseni
SELECT SUM(cena * skladem) AS hodnota FROM produkty;
```
```testy
-- test: Celková hodnota
```

!! Přehled papírnictví

Pro kategorii `papírnictví` vypiš v jednom řádku počet produktů, nejnižší a nejvyšší cenu.

? Tři funkce v `SELECT` a kategorie ve `WHERE`.

```start
SELECT COUNT(*) FROM produkty;
```
```reseni
SELECT COUNT(*) AS pocet, MIN(cena) AS od, MAX(cena) AS po
FROM produkty
WHERE kategorie = 'papírnictví';
```
```testy
-- test: Počet, minimum a maximum
```

?? Jaký je rozdíl mezi `COUNT(*)` a `COUNT(mesto)`?
- Žádný
* Druhý vynechá řádky, kde je město prázdné
- Druhý počítá různá města
= Různé hodnoty počítá `COUNT(DISTINCT mesto)`.

?? Co vrátí `SUM(cena)`, když podmínce nic nevyhoví?
- 0
* `NULL`
- Chybu
= Nulu dostaneš přes `COALESCE(SUM(cena), 0)`.

?? Kolik řádků vrátí `SELECT MAX(cena) FROM produkty`?
* Jeden
- Tolik, kolik je produktů
- Žádný
= Agregace bez seskupení dá vždy jediný řádek.

=== sql-06-group-by 13

`GROUP BY` rozdělí řádky do skupin a souhrn spočítá pro každou zvlášť.

```sql
SELECT kategorie, COUNT(*) AS produktu, SUM(skladem) AS kusu
FROM produkty
GROUP BY kategorie
ORDER BY produktu DESC, kategorie;
```
```vystup
kategorie | produktu | kusu
papírnictví | 3 | 292
domov | 2 | 5
elektro | 2 | 7
```

Představ si to jako hromádky: nejdřív produkty roztřídíš podle kategorie, pak každou hromádku spočítáš.

## Pravidlo

Ve výběru smí být jen sloupec, podle kterého seskupuješ, nebo agregace. Co by databáze napsala do sloupce `nazev`, když má skupina tři produkty?

>! SQLite a starší MySQL takový dotaz spustí a vrátí náhodný název. PostgreSQL ohlásí chybu, což je lepší.

## Podle výpočtu nebo více sloupců

Skupinou může být i výsledek funkce. `strftime` v SQLite vytáhne z data část, v PostgreSQL je to `date_trunc` nebo `EXTRACT`.

```sql
SELECT strftime('%Y-%m', datum) AS mesic, COUNT(*) AS objednavek
FROM objednavky
GROUP BY mesic
ORDER BY mesic;
```
```vystup
mesic | objednavek
2027-01 | 2
2027-02 | 2
2027-03 | 1
```

`GROUP BY mesto, rok_narozeni` vytvoří skupinu pro každou kombinaci. Řádky s `NULL` tvoří vlastní skupinu:

```sql
SELECT mesto, COUNT(*) AS lidi FROM zakaznici
GROUP BY mesto ORDER BY lidi DESC, mesto;
```
```vystup
mesto | lidi
Brno | 2
NULL | 1
Ostrava | 1
Praha | 1
```

!! Průměrná cena

Pro každou kategorii vypiš její název a průměrnou cenu, od nejdražší kategorie.

? `AVG(cena)`, `GROUP BY kategorie` a řazení podle průměru sestupně.

```start
SELECT kategorie, cena FROM produkty;
```
```reseni
SELECT kategorie, AVG(cena) AS prumer
FROM produkty
GROUP BY kategorie
ORDER BY prumer DESC;
```
```testy
-- poradi: Kategorie od nejdražší
```

!! Prodané kusy

Z tabulky `polozky` zjisti pro každý `produkt_id`, kolik se ho celkem prodalo kusů. Nejprodávanější první.

? Sčítej `kusu`, ne řádky.

```start
SELECT produkt_id, COUNT(*) FROM polozky
GROUP BY produkt_id;
```
```reseni
SELECT produkt_id, SUM(kusu) AS prodano
FROM polozky
GROUP BY produkt_id
ORDER BY prodano DESC;
```
```testy
-- poradi: Součty od nejprodávanějšího
```

?? Kolik řádků vrátí dotaz s `GROUP BY kategorie`?
- Jeden
* Tolik, kolik je různých kategorií
- Tolik, kolik je produktů
= Každá skupina dá jeden řádek.

?? Co smí být ve výběru vedle agregace?
- Jakýkoli sloupec
* Sloupec, podle kterého se seskupuje
- Jen `id`
= U ostatních sloupců by nebylo jasné, kterou hodnotu vzít.

?? Co se stane s řádky, kde je seskupovaný sloupec `NULL`?
- Zmizí
* Vytvoří společnou skupinu
- Každý má vlastní skupinu
= Ve výsledku uvidíš řádek s prázdným názvem skupiny.

=== sql-07-having 12

`WHERE` filtruje řádky **před** seskupením, `HAVING` hotové skupiny **po** něm.

```sql
SELECT kategorie, COUNT(*) AS produktu
FROM produkty
GROUP BY kategorie
HAVING COUNT(*) > 2;
```
```vystup
kategorie | produktu
papírnictví | 3
```

Podmínku na počet do `WHERE` napsat nejde, protože v té chvíli ještě žádné skupiny neexistují.

## Obojí najednou

```sql
SELECT kategorie, ROUND(AVG(cena)) AS prumer
FROM produkty
WHERE skladem > 0
GROUP BY kategorie
HAVING AVG(cena) > 500
ORDER BY prumer DESC;
```
```vystup
kategorie | prumer
elektro | 1290
domov | 890
```

Databáze dotaz zpracuje v tomto pořadí:

1. `FROM` vezmi tabulku
2. `WHERE` vyřaď řádky
3. `GROUP BY` vytvoř skupiny
4. `HAVING` vyřaď skupiny
5. `SELECT` spočítej sloupce
6. `ORDER BY` a `LIMIT`

Pořadí vysvětluje, proč ve `WHERE` nejde použít alias ze `SELECT`, zato v `ORDER BY` ano.

> Co jde rozhodnout podle jednoho řádku, patří do `WHERE`. Databáze pak seskupuje méně dat.

!! Města s více zákazníky

Vypiš města, ze kterých jsou aspoň dva zákazníci, a jejich počet.

? `GROUP BY mesto HAVING COUNT(*) >= 2`

```start
SELECT mesto, COUNT(*) AS lidi FROM zakaznici
GROUP BY mesto;
```
```reseni
SELECT mesto, COUNT(*) AS lidi FROM zakaznici
GROUP BY mesto
HAVING COUNT(*) >= 2;
```
```testy
-- test: Jen města s více zákazníky
```

!! Větší objednávky

Z tabulky `polozky` vypiš `objednavka_id` a celkový počet kusů u objednávek, které mají celkem víc než 5 kusů. Produkt s id 6 do součtu nepočítej.

? Produkt vyřaď ve `WHERE`, součet hlídej v `HAVING`.

```start
SELECT objednavka_id, SUM(kusu) AS kusu
FROM polozky
GROUP BY objednavka_id;
```
```reseni
SELECT objednavka_id, SUM(kusu) AS kusu
FROM polozky
WHERE produkt_id <> 6
GROUP BY objednavka_id
HAVING SUM(kusu) > 5;
```
```testy
-- test: Objednávky nad 5 kusů
```

?? Kam patří podmínka `cena > 100`?
* Do `WHERE`
- Do `HAVING`
- Do `ORDER BY`
= Rozhoduje se podle jediného řádku.

?? Kam patří podmínka „aspoň 3 objednávky“?
- Do `WHERE`
* Do `HAVING`
- Do `SELECT`
= Počet je znám až po seskupení.

?? Co se vyhodnotí dřív?
* `WHERE`
- `HAVING`
- `SELECT`
= Skupiny vznikají až z řádků, které prošly přes `WHERE`.

@ Spojování tabulek

=== sql-08-join-inner 15

V objednávce je jen číslo zákazníka. Jméno je v jiné tabulce. `JOIN` obě tabulky spojí podle klíče.

```sql
SELECT objednavky.id, zakaznici.jmeno, objednavky.datum
FROM objednavky
JOIN zakaznici ON zakaznici.id = objednavky.zakaznik_id;
```
```vystup
id | jmeno | datum
1 | Eva Malá | 2027-01-10
2 | Jan Dvořák | 2027-01-15
3 | Eva Malá | 2027-02-03
4 | Iva Krátká | 2027-02-20
```

Za `ON` je podmínka, podle které k sobě řádky patří. `JOIN` je zkratka za `INNER JOIN`: do výsledku projdou jen řádky, které mají protějšek. Objednávka 5 bez zákazníka proto chybí.

## Aliasy tabulek

```sql
SELECT o.id, z.jmeno
FROM objednavky AS o
JOIN zakaznici AS z ON z.id = o.zakaznik_id
WHERE z.mesto = 'Brno';
```
```vystup
id | jmeno
1 | Eva Malá
3 | Eva Malá
4 | Iva Krátká
```

Když má sloupec stejné jméno v obou tabulkách, předpona je povinná.

## Vztahy

- **1 : N**: zákazník má víc objednávek. Cizí klíč je na straně „víc“.
- **M : N**: objednávka má víc produktů a produkt je ve více objednávkách. Potřebuje spojovací tabulku, tady `polozky`.

Spojit jde víc tabulek za sebou:

```sql
SELECT o.id, z.jmeno, p.nazev, pol.kusu, pol.kusu * p.cena AS cena
FROM objednavky o
JOIN zakaznici z ON z.id = o.zakaznik_id
JOIN polozky pol ON pol.objednavka_id = o.id
JOIN produkty p ON p.id = pol.produkt_id
ORDER BY o.id, p.nazev;
```
```vystup
id | jmeno | nazev | kusu | cena
1 | Eva Malá | Kniha | 1 | 350
1 | Eva Malá | Sešit | 5 | 150
2 | Jan Dvořák | Sluchátka | 1 | 1290
3 | Eva Malá | Hrnek | 1 | 160
3 | Eva Malá | Pero | 2 | 90
4 | Iva Krátká | Lampa | 2 | 1780
4 | Iva Krátká | Sešit | 10 | 300
```

>! Zákazník se dvěma objednávkami je ve výsledku dvakrát. Pozor na to, když po spojení sčítáš hodnoty z jeho řádku.

!! Co je v objednávce

Vypiš název produktu a počet kusů pro objednávku číslo 1.

? Spoj `polozky` s `produkty` přes `produkt_id` a omez `objednavka_id`.

```start
SELECT produkt_id, kusu FROM polozky
WHERE objednavka_id = 1;
```
```reseni
SELECT p.nazev, pol.kusu
FROM polozky pol
JOIN produkty p ON p.id = pol.produkt_id
WHERE pol.objednavka_id = 1;
```
```testy
-- test: Názvy a kusy
```

!! Útrata zákazníků

Pro každého zákazníka, který něco objednal, vypiš jméno a celkovou útratu. Nejvyšší útrata první.

? Spoj všechny čtyři tabulky, seskup podle zákazníka (`z.id`) a sečti `kusu * cena`.

```start
SELECT z.jmeno, o.id
FROM zakaznici z
JOIN objednavky o ON o.zakaznik_id = z.id;
```
```reseni
SELECT z.jmeno, SUM(pol.kusu * p.cena) AS utrata
FROM zakaznici z
JOIN objednavky o ON o.zakaznik_id = z.id
JOIN polozky pol ON pol.objednavka_id = o.id
JOIN produkty p ON p.id = pol.produkt_id
GROUP BY z.id, z.jmeno
ORDER BY utrata DESC;
```
```testy
-- poradi: Útraty od nejvyšší
```

?? Které řádky vrátí `INNER JOIN`?
* Jen ty, které mají protějšek v obou tabulkách
- Všechny z první tabulky
- Všechny kombinace
= Řádky bez protějšku zachová `LEFT JOIN`.

?? Jak se ukládá vztah M : N?
- Seznamem čísel v jednom sloupci
* Spojovací tabulkou se dvěma cizími klíči
- Nejde uložit
= V našem obchodě je to tabulka `polozky`.

?? Co se píše za `ON`?
- Řazení
* Podmínka, podle které řádky patří k sobě
- Jméno nové tabulky
= Obvykle rovnost cizího a primárního klíče.

=== sql-09-join-leftright 13

Kteří zákazníci si ještě nic neobjednali? `INNER JOIN` je vyřadí. `LEFT JOIN` ponechá **všechny** řádky levé tabulky a kde protějšek chybí, doplní `NULL`.

```sql
SELECT z.jmeno, o.id AS objednavka
FROM zakaznici z
LEFT JOIN objednavky o ON o.zakaznik_id = z.id;
```
```vystup
jmeno | objednavka
Eva Malá | 1
Eva Malá | 3
Jan Dvořák | 2
Iva Krátká | 4
Petr Veselý | NULL
Ota Novák | NULL
```

Levá je ta za `FROM`, pravá ta za `JOIN`.

## Kdo nemá protějšek

Nech jen řádky, kde je klíč pravé tabulky prázdný:

```sql
SELECT z.jmeno
FROM zakaznici z
LEFT JOIN objednavky o ON o.zakaznik_id = z.id
WHERE o.id IS NULL;
```
```vystup
jmeno
Petr Veselý
Ota Novák
```

## Počítání i s nulou

```sql
SELECT z.jmeno, COUNT(o.id) AS objednavek
FROM zakaznici z
LEFT JOIN objednavky o ON o.zakaznik_id = z.id
GROUP BY z.id, z.jmeno
ORDER BY objednavek DESC, z.jmeno;
```
```vystup
jmeno | objednavek
Eva Malá | 2
Iva Krátká | 1
Jan Dvořák | 1
Ota Novák | 0
Petr Veselý | 0
```

>! Tady musí být `COUNT(o.id)`. `COUNT(*)` by i zákazníkovi bez objednávek započítal jeho jediný řádek.

## Past s WHERE

Podmínka na pravou tabulku ve `WHERE` vyřadí řádky s `NULL` a z `LEFT JOIN` udělá obyčejný. Napiš ji do `ON`:

```sql
SELECT z.jmeno, o.datum
FROM zakaznici z
LEFT JOIN objednavky o ON o.zakaznik_id = z.id AND o.datum >= '2027-02-01';
```
```vystup
jmeno | datum
Eva Malá | 2027-02-03
Jan Dvořák | NULL
Iva Krátká | 2027-02-20
Petr Veselý | NULL
Ota Novák | NULL
```

`RIGHT JOIN` je totéž obráceně. Většina lidí raději prohodí tabulky a používá jen `LEFT`.

!! Nikdy neprodané

Vypiš názvy produktů, které nejsou v žádné objednávce.

? `produkty LEFT JOIN polozky` a potom `WHERE … IS NULL`.

```start
SELECT p.nazev
FROM produkty p
JOIN polozky pol ON pol.produkt_id = p.id;
```
```reseni
SELECT p.nazev
FROM produkty p
LEFT JOIN polozky pol ON pol.produkt_id = p.id
WHERE pol.produkt_id IS NULL;
```
```testy
-- test: Produkty bez objednávky
```

!! Prodeje včetně nul

Pro každý produkt vypiš název a celkový počet prodaných kusů. U neprodaných má být 0.

? `COALESCE(SUM(pol.kusu), 0)`

```start
SELECT p.nazev, SUM(pol.kusu) AS prodano
FROM produkty p
LEFT JOIN polozky pol ON pol.produkt_id = p.id
GROUP BY p.id, p.nazev;
```
```reseni
SELECT p.nazev, COALESCE(SUM(pol.kusu), 0) AS prodano
FROM produkty p
LEFT JOIN polozky pol ON pol.produkt_id = p.id
GROUP BY p.id, p.nazev;
```
```testy
-- test: Všechny produkty, neprodané s nulou
```

?? Co je ve sloupcích pravé tabulky, když `LEFT JOIN` nenajde protějšek?
- 0
- Prázdný text
* `NULL`
= Podle toho řádky bez protějšku poznáš.

?? Proč u `LEFT JOIN` počítat `COUNT(o.id)`, a ne `COUNT(*)`?
* `COUNT(*)` by započítal i řádek bez protějšku
- Je to rychlejší
- `COUNT(*)` nejde s `JOIN` použít
= Výsledkem by byla jednička místo nuly.

?? Kam dát podmínku na pravou tabulku, aby levé řádky zůstaly?
- Do `WHERE`
* Do `ON`
- Do `HAVING`
= Ve `WHERE` by řádky s `NULL` vypadly.

=== sql-10-join-full-a-cross 11

## FULL JOIN

Ponechá řádky z obou stran. Ukáže zákazníky bez objednávek **i** objednávky bez zákazníka.

```sql
SELECT z.jmeno, o.id AS objednavka
FROM zakaznici z
FULL JOIN objednavky o ON o.zakaznik_id = z.id;
```
```vystup
jmeno | objednavka
Eva Malá | 1
Eva Malá | 3
Jan Dvořák | 2
Iva Krátká | 4
Petr Veselý | NULL
Ota Novák | NULL
NULL | 5
```

Hodí se na porovnání dvou seznamů: co chybí tady a co tam. MySQL `FULL JOIN` nemá, nahrazuje se spojením dvou dotazů přes `UNION`.

## CROSS JOIN

Každý řádek s každým, bez podmínky. Pět zákazníků krát sedm produktů je 35 řádků. Říká se tomu kartézský součin.

```sql
SELECT v.velikost, b.barva
FROM (SELECT 'S' AS velikost UNION ALL SELECT 'M') v
CROSS JOIN (SELECT 'bílá' AS barva UNION ALL SELECT 'černá') b;
```
```vystup
velikost | barva
S | bílá
S | černá
M | bílá
M | černá
```

Použiješ ho na všechny kombinace, třeba velikostí a barev, nebo dnů a směn.

>! Zapomenutá podmínka `ON` udělá z obyčejného spojení kartézský součin. Dva tisíce řádků krát dva tisíce jsou čtyři miliony.

## Tabulka sama se sebou

Spojit jde i tabulka sama se sebou, jen potřebuje dva aliasy. Dvojice zákazníků ze stejného města:

```sql
SELECT a.jmeno, b.jmeno, a.mesto
FROM zakaznici a
JOIN zakaznici b ON a.mesto = b.mesto AND a.id < b.id;
```
```vystup
jmeno | jmeno | mesto
Eva Malá | Iva Krátká | Brno
```

Podmínka `a.id < b.id` zabrání tomu, aby byl někdo ve dvojici sám se sebou nebo aby se dvojice opakovala.

!! Co kde chybí

Vypiš jméno zákazníka a id objednávky, ale jen tam, kde jedna strana chybí: zákazníci bez objednávek a objednávky bez zákazníka.

? `FULL JOIN` a `WHERE z.id IS NULL OR o.id IS NULL`.

```start
SELECT z.jmeno, o.id
FROM zakaznici z
LEFT JOIN objednavky o ON o.zakaznik_id = z.id
WHERE o.id IS NULL;
```
```reseni
SELECT z.jmeno, o.id
FROM zakaznici z
FULL JOIN objednavky o ON o.zakaznik_id = z.id
WHERE z.id IS NULL OR o.id IS NULL;
```
```testy
-- test: Chybějící z obou stran
```

!! Každý s každým

Zákazníci z Brna a Prahy hrají turnaj. Vypiš všechny dvojice jmen, každou jen jednou a menší `id` první.

? Tabulku spoj samu se sebou s podmínkou `a.id < b.id` a omez města u obou.

```start
SELECT a.jmeno, b.jmeno
FROM zakaznici a
CROSS JOIN zakaznici b;
```
```reseni
SELECT a.jmeno, b.jmeno
FROM zakaznici a
JOIN zakaznici b ON a.id < b.id
WHERE a.mesto IN ('Brno', 'Praha') AND b.mesto IN ('Brno', 'Praha');
```
```testy
-- test: Dvojice bez opakování
```

?? Kolik řádků dá `CROSS JOIN` tabulek se 4 a 6 řádky?
- 10
* 24
- 6
= Spojí se každý řádek s každým.

?? Co ponechá `FULL JOIN`?
- Jen společné řádky
* Řádky z obou tabulek, i bez protějšku
- Jen řádky bez protějšku
= Chybějící stranu doplní hodnotami `NULL`.

?? K čemu je spojení tabulky se sebou samou?
* K porovnání řádků téže tabulky
- Ke kopírování tabulky
- Ke zrychlení dotazu
= Například zaměstnanec a jeho nadřízený v jedné tabulce.

@ Složitější dotazy

=== sql-11-subqueries 14

Dotaz v závorkách uvnitř jiného dotazu je **poddotaz**.

## Jedna hodnota

```sql
SELECT nazev, cena FROM produkty
WHERE cena > (SELECT AVG(cena) FROM produkty);
```
```vystup
nazev | cena
Lampa | 890
Sluchátka | 1290
Myš | 490
```

Průměr do `WHERE` přímo napsat nejde. Poddotaz ho spočítá předem.

## Seznam hodnot

```sql
SELECT nazev FROM produkty
WHERE id IN (SELECT produkt_id FROM polozky WHERE kusu >= 5);
```
```vystup
nazev
Sešit
```

## EXISTS

Ptá se jen, jestli poddotaz něco najde. Tady poddotaz používá sloupec vnějšího dotazu, takže se vyhodnocuje pro každého zákazníka zvlášť:

```sql
SELECT jmeno FROM zakaznici z
WHERE NOT EXISTS (
  SELECT 1 FROM objednavky o WHERE o.zakaznik_id = z.id
);
```
```vystup
jmeno
Petr Veselý
Ota Novák
```

>! `NOT IN` je zrádné. Když poddotaz vrátí byť jediné `NULL`, nevyhoví nic. Tabulka `objednavky` takový řádek má. Používej `NOT EXISTS`.

## Poddotaz jako tabulka a WITH

Poddotaz může stát i za `FROM`. Čitelnější je pojmenovat ho předem pomocí `WITH`:

```sql
WITH utraty AS (
  SELECT o.id, SUM(pol.kusu * p.cena) AS celkem
  FROM objednavky o
  JOIN polozky pol ON pol.objednavka_id = o.id
  JOIN produkty p ON p.id = pol.produkt_id
  GROUP BY o.id
)
SELECT ROUND(AVG(celkem)) AS prumerna_objednavka FROM utraty;
```
```vystup
prumerna_objednavka
830
```

> Mnoho poddotazů jde přepsat na `JOIN`. Vyber si, co se lépe čte. Databáze oba zápisy často provede stejně.

!! Nejdražší v obchodě

Vypiš název a cenu všech produktů, které mají nejvyšší cenu. Kdyby byly dva se stejnou cenou, musí se vypsat oba, takže `LIMIT` nestačí.

? `WHERE cena = (SELECT MAX(cena) FROM produkty)`

```start
SELECT nazev, cena FROM produkty
WHERE cena = 0;
```
```reseni
SELECT nazev, cena FROM produkty
WHERE cena = (SELECT MAX(cena) FROM produkty);
```
```testy
-- test: Nejdražší produkt
```

!! Nadprůměrné ve své kategorii

Vypiš název a kategorii produktů dražších, než je průměr **jejich** kategorie.

? Poddotaz se odkáže na vnější řádek: `WHERE p2.kategorie = p.kategorie`.

```start
SELECT nazev, kategorie FROM produkty
WHERE cena > (SELECT AVG(cena) FROM produkty);
```
```reseni
SELECT nazev, kategorie FROM produkty p
WHERE cena > (
  SELECT AVG(cena) FROM produkty p2 WHERE p2.kategorie = p.kategorie
);
```
```testy
-- test: Nad průměrem kategorie
```

?? Co zkoumá `EXISTS`?
- Hodnotu prvního řádku
* Jestli poddotaz vrátí aspoň jeden řádek
- Počet řádků
= Na obsahu řádků nezáleží, proto se píše `SELECT 1`.

?? Proč je `NOT IN` s poddotazem nebezpečné?
- Je pomalé
* Kvůli jedinému `NULL` nevrátí nic
- Mění data
= `NOT EXISTS` tenhle problém nemá.

?? K čemu je `WITH`?
* Pojmenuje poddotaz a zpřehlední zápis
- Vytvoří trvalou tabulku
- Zrychlí každý dotaz
= Platí jen pro ten jeden dotaz.

=== sql-12-union-a-case 13

## CASE

Podmínka uvnitř dotazu. Použije se první vyhovující větev.

```sql
SELECT nazev, skladem,
  CASE
    WHEN skladem = 0 THEN 'vyprodáno'
    WHEN skladem < 10 THEN 'poslední kusy'
    ELSE 'skladem'
  END AS stav
FROM produkty;
```
```vystup
nazev | skladem | stav
Kniha | 12 | skladem
Sešit | 200 | skladem
Pero | 80 | skladem
Lampa | 5 | poslední kusy
Hrnek | 0 | vyprodáno
Sluchátka | 7 | poslední kusy
Myš | 0 | vyprodáno
```

Bez `ELSE` dostanou zbylé řádky `NULL`.

## Víc souhrnů najednou

`CASE` uvnitř `SUM` spočítá jen vyhovující řádky. Z řádků tak uděláš sloupce:

```sql
SELECT kategorie,
  SUM(CASE WHEN skladem > 0 THEN 1 ELSE 0 END) AS dostupnych,
  SUM(CASE WHEN skladem = 0 THEN 1 ELSE 0 END) AS vyprodanych
FROM produkty
GROUP BY kategorie;
```
```vystup
kategorie | dostupnych | vyprodanych
domov | 1 | 1
elektro | 1 | 1
papírnictví | 3 | 0
```

## UNION

Spojí výsledky dvou dotazů **pod sebe**. Musí mít stejný počet sloupců.

```sql
SELECT nazev AS polozka, 'produkt' AS typ FROM produkty WHERE cena > 800
UNION ALL
SELECT jmeno, 'zákazník' FROM zakaznici WHERE mesto = 'Brno';
```
```vystup
polozka | typ
Lampa | produkt
Sluchátka | produkt
Eva Malá | zákazník
Iva Krátká | zákazník
```

- `UNION` odstraní duplicity, a proto je pomalejší
- `UNION ALL` ponechá vše
- `INTERSECT` nechá jen společné řádky
- `EXCEPT` řádky prvního dotazu, které nejsou ve druhém

`ORDER BY` se píše jednou, úplně na konec.

> Pamatuj si: `JOIN` přidává sloupce, `UNION` řádky.

!! Cenové skupiny

K názvu produktu vypiš skupinu `cena_skupina`: do 100 Kč včetně `levné`, do 500 Kč včetně `střední`, jinak `drahé`.

? Podmínky piš od nejmenší: `WHEN cena <= 100 THEN 'levné'`.

```start
SELECT nazev, 'levné' AS cena_skupina FROM produkty;
```
```reseni
SELECT nazev,
  CASE
    WHEN cena <= 100 THEN 'levné'
    WHEN cena <= 500 THEN 'střední'
    ELSE 'drahé'
  END AS cena_skupina
FROM produkty;
```
```testy
-- test: Skupiny všech produktů
```

!! Koho kontaktovat

Jedním dotazem vypiš jména zákazníků bez města s poznámkou `chybí město` a pod nimi zákazníky narozené před rokem 1990 s poznámkou `senior klub`.

? Dva dotazy se sloupci jméno a text spojené přes `UNION ALL`.

```start
SELECT jmeno, 'chybí město' AS poznamka FROM zakaznici
WHERE mesto IS NULL;
```
```reseni
SELECT jmeno, 'chybí město' AS poznamka FROM zakaznici
WHERE mesto IS NULL
UNION ALL
SELECT jmeno, 'senior klub' FROM zakaznici
WHERE rok_narozeni < 1990;
```
```testy
-- test: Obě skupiny zákazníků
```

?? Čím se liší `UNION` a `UNION ALL`?
* `UNION` odstraní duplicitní řádky
- `UNION ALL` spojí víc tabulek
- `UNION` přidává sloupce
= Když duplicity nevadí nebo nehrozí, je `UNION ALL` rychlejší.

?? Co vrátí `CASE` bez `ELSE`, když nic nevyhoví?
- Prázdný text
* `NULL`
- Chybu
= Proto se vyplatí `ELSE` psát vždy.

?? Co musí mít dotazy spojené přes `UNION` společné?
- Stejnou tabulku
* Stejný počet sloupců
- Stejný počet řádků
= Jména sloupců se vezmou z prvního dotazu.
