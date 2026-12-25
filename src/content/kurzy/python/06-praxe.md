@ Profesionální práce

=== python-39-virtuální-prostředí 14

Projekt A potřebuje knihovnu ve verzi 1, projekt B ve verzi 2. Kdyby byly nainstalované společně, jeden z nich by nefungoval. **Virtuální prostředí** dá každému projektu vlastní složku s knihovnami.

Vytvoříš ho v terminálu ve složce projektu:

```bash nespoustet
python -m venv .venv

source .venv/bin/activate      # Linux a macOS
.venv\Scripts\activate         # Windows

python -m pip install requests
deactivate
```

Po aktivaci se na začátku řádku objeví `(.venv)`. Příkazy `python` a `pip` od té chvíle pracují jen s tímto prostředím. `deactivate` ho vypne.

> Složku `.venv` nikdy nepřidávej do Gitu a nekopíruj na jiný počítač. Patří do `.gitignore`. Kdykoli ji můžeš smazat a vytvořit znovu.

## Seznam závislostí

Aby projekt rozběhl i někdo jiný, zapiš použité knihovny do souboru `requirements.txt`.

```bash nespoustet
python -m pip freeze > requirements.txt      # uloží přesné verze
python -m pip install -r requirements.txt    # nainstaluje je jinde
```

```text
requests==2.32.3
beautifulsoup4>=4.12,<5
```

`==` přikazuje přesnou verzi, `>=` a `<` rozsah. Přesné verze zaručí, že za rok nainstaluješ totéž co dnes.

## Struktura projektu

```text
pocasi/
├── .gitignore
├── README.md
├── pyproject.toml
├── src/pocasi/__init__.py
├── src/pocasi/hlavni.py
└── tests/test_hlavni.py
```

Novější projekty drží závislosti i nastavení nástrojů v `pyproject.toml`. Nástroj `uv` umí prostředí i instalaci zvládnout jedním příkazem a mnohem rychleji než `pip`, princip je ale stejný.

!![fill:bash] Vytvoř prostředí

Napiš příkaz, který v aktuální složce vytvoří virtuální prostředí ve složce `.venv`.

? Modul se jmenuje `venv` a spouští se přes `python -m`.

```reseni
python -m venv .venv
```
```prijmi
/(python|python3|py) -m venv \.?\/?\.venv\/?/
```

!![fill:bash] Nainstaluj závislosti

Naklonoval sis cizí projekt a je v něm soubor `requirements.txt`. Napiš příkaz, který z něj nainstaluje všechny knihovny.

? Přepínač `-r` říká „čti ze souboru“.

```reseni
python -m pip install -r requirements.txt
```
```prijmi
/((python|python3|py) -m )?pip3? install (-r|--requirement) ?requirements\.txt/
```

!![browser:python] Rozbor requirements

Napiš `rozeber(text)`, která z obsahu `requirements.txt` vytvoří slovník název a verze. Uvažuj jen řádky s `==`, prázdné řádky a komentáře za `#` přeskoč.

? Komentář odstraníš přes `radek.split("#")[0].strip()`.

```start
def rozeber(text):
    return {}
```
```reseni
def rozeber(text):
    vysledek = {}
    for radek in text.splitlines():
        radek = radek.split("#")[0].strip()
        if "==" in radek:
            nazev, verze = radek.split("==")
            vysledek[nazev.strip()] = verze.strip()
    return vysledek
```
```testy
# test: Přečte názvy a verze
assert rozeber("requests==2.32.3\nflask==3.0.0\n") == {"requests": "2.32.3", "flask": "3.0.0"}
# test: Přeskočí komentáře a prázdné řádky
assert rozeber("# knihovny\n\nflask==3.0.0  # web\n#stare==1.0") == {"flask": "3.0.0"}
```

?? K čemu je virtuální prostředí?
- Zrychluje Python
* Odděluje knihovny jednotlivých projektů
- Spouští program na internetu
= Každý projekt má vlastní verze a navzájem si nepřekáží.

?? Co patří do Gitu?
- Složka `.venv`
* Soubor `requirements.txt`
- Obojí
= Ze seznamu závislostí si prostředí každý vytvoří sám.

?? Co znamená `flask==3.0.0`?
* Právě verze 3.0.0
- Verze 3.0.0 nebo novější
- Doporučená verze
= Novější verze by povolilo `>=`.

=== python-40-testování-unittest 16

Test je kód, který zkontroluje jiný kód. Napíšeš ho jednou a spouštíš po každé změně. Hned víš, jestli jsi něco rozbil.

Modul `unittest` je součástí Pythonu. Testy jsou metody třídy odvozené od `TestCase` a jejich jméno musí začínat `test_`.

```python nespoustet
# test_kosik.py
import unittest
from kosik import cena_celkem

class TestCena(unittest.TestCase):
    def test_prazdny_kosik(self):
        self.assertEqual(cena_celkem([]), 0)

    def test_soucet(self):
        self.assertEqual(cena_celkem([100, 50]), 150)

    def test_zaporna_cena(self):
        with self.assertRaises(ValueError):
            cena_celkem([-5])
```

Spustíš je příkazem `python -m unittest`. Tečka znamená úspěch, `F` neúspěch, `E` nečekanou výjimku.

## Porovnávací metody

- `assertEqual(a, b)`: hodnoty se rovnají
- `assertTrue(x)`, `assertIn(x, kde)`, `assertIsNone(x)`
- `assertAlmostEqual(a, b)`: pro desetinná čísla
- `assertRaises(Chyba)`: kód uvnitř vyhodí výjimku

## setUp

Metoda `setUp` se zavolá **před každým** testem. Každý test tak dostane čerstvá data a nezáleží na pořadí.

```python
import unittest

class Ucet:
    def __init__(self):
        self.zustatek = 0
    def vloz(self, c):
        self.zustatek += c

class TestUcet(unittest.TestCase):
    def setUp(self):
        self.ucet = Ucet()
        self.ucet.vloz(100)

    def test_vklad(self):
        self.ucet.vloz(50)
        self.assertEqual(self.ucet.zustatek, 150)

    def test_zacatek(self):
        self.assertEqual(self.ucet.zustatek, 100)

sada = unittest.defaultTestLoader.loadTestsFromTestCase(TestUcet)
vysledek = sada.run(unittest.TestResult())
print(vysledek.testsRun, "testy, chyb:", len(vysledek.failures))
```
```vystup
2 testy, chyb: 0
```

## Co testovat

1. Běžný případ.
2. Okraje: nula, prázdný seznam, první a poslední hodnota.
3. Špatný vstup: má skončit výjimkou, ne tichým nesmyslem.

> Když najdeš chybu, napiš nejdřív test, který kvůli ní neprojde. Až pak ji oprav. Už se nevrátí nepozorovaně.

!! Testuj známkování

Funkce `znamka` je hotová. Dopiš do `TestZnamka` tři testy: 100 bodů je 1, hranice 90 je ještě 1 a 89 už 2, záporné body vyhodí `ValueError`. Kontrola tvé testy pustí i proti rozbitým verzím funkce a ty musí odhalit.

? Pro výjimku: `with self.assertRaises(ValueError): znamka(-1)`.

```start
import unittest

def znamka(body):
    if body < 0:
        raise ValueError("záporné body")
    return 1 if body >= 90 else 2

class TestZnamka(unittest.TestCase):
    def test_plny_pocet(self):
        self.assertEqual(znamka(100), 1)
```
```reseni
import unittest

def znamka(body):
    if body < 0:
        raise ValueError("záporné body")
    return 1 if body >= 90 else 2

class TestZnamka(unittest.TestCase):
    def test_plny_pocet(self):
        self.assertEqual(znamka(100), 1)

    def test_hranice(self):
        self.assertEqual(znamka(90), 1)
        self.assertEqual(znamka(89), 2)

    def test_zaporne(self):
        with self.assertRaises(ValueError):
            znamka(-1)
```
```testy
# test: Testy projdou na správné funkci
import unittest
_spravna = znamka
def _pust(f):
    global znamka
    znamka = f
    try:
        r = unittest.defaultTestLoader.loadTestsFromTestCase(TestZnamka).run(unittest.TestResult())
    finally:
        znamka = _spravna
    return r.testsRun, r.wasSuccessful()
n, ok = _pust(_spravna)
assert ok and n >= 3, f"Testů je {n}, prošly: {ok}."
# test: Odhalí špatnou hranici
def _s1(b):
    if b < 0: raise ValueError
    return 1 if b > 90 else 2
def _s2(b):
    if b < 0: raise ValueError
    return 1 if b >= 89 else 2
assert not _pust(_s1)[1], "Test hranice 90 chybí."
assert not _pust(_s2)[1], "Test hodnoty 89 chybí."
# test: Odhalí chybějící kontrolu záporných bodů
assert not _pust(lambda b: 1 if b >= 90 else 2)[1]
```

?? Kdy se volá `setUp`?
- Jednou před všemi testy
* Před každým testem
- Po každém testu
= Každý test tak začíná se stejným stavem.

?? Jak se musí jmenovat testovací metoda?
* Začíná `test_`
- Končí `_test`
- Na jménu nezáleží
= Podle toho ji `unittest` najde.

?? Který případ se nejčastěji zapomíná testovat?
- Běžný vstup
* Hranice a prázdný vstup
- Dvojnásobné spuštění testů
= Chyby o jedna a prázdné seznamy jsou klasika.

=== python-41-testování-pytest 16

`pytest` je nejpoužívanější nástroj na testy v Pythonu. Místo tříd a zvláštních metod stačí funkce a obyčejný `assert`. Nainstaluj ho přes `python -m pip install pytest`.

```python nespoustet
# test_kosik.py
from kosik import cena_celkem

def test_soucet():
    assert cena_celkem([100, 50]) == 150
```

V terminálu napiš `pytest`. Sám najde soubory `test_*.py` a v nich funkce `test_*`. Když test neprojde, ukáže obě porovnávané hodnoty.

## Víc vstupů, jeden test

Dekorátor `parametrize` spustí test pro každou řádku tabulky zvlášť.

```python nespoustet
import pytest
from kosik import sleva

@pytest.mark.parametrize("cena, cekam", [
    (999, 999),
    (1000, 900),
    (0, 0),
])
def test_sleva(cena, cekam):
    assert sleva(cena) == cekam

def test_zaporna_cena():
    with pytest.raises(ValueError, match="záporná"):
        sleva(-1)
```

## Fixtures

Fixture připraví data nebo prostředí. Test si o ni řekne tím, že její jméno napíše mezi parametry.

```python nespoustet
import pytest
from kosik import Kosik

@pytest.fixture
def kosik():
    k = Kosik()
    k.pridej("kniha", 200)
    yield k
    k.vyprazdni()          # úklid po testu

def test_pridani(kosik):
    kosik.pridej("pero", 20)
    assert kosik.celkem() == 220
```

Hotové fixtures jsou i součástí nástroje. `tmp_path` dá dočasnou složku, `capsys` zachytí vypsaný text a `monkeypatch` dočasně nahradí funkci nebo proměnnou prostředí.

## Užitečné přepínače

- `pytest -k sleva` pustí jen testy se slovem sleva v názvu
- `pytest -x` skončí u první chyby
- `pytest --lf` zopakuje jen ty, které naposled neprošly

!! Košík podle testů

Tady jsou testy, napiš k nim kód. Třída `Kosik` má metody `pridej(nazev, cena, kusu=1)`, `odeber(nazev)`, `celkem()` a od 1000 Kč včetně dává slevu 10 %. Odebrání neexistující věci vyhodí `KeyError` a záporná cena `ValueError`.

? Drž si slovník název → (cena, kusy). `del slovnik[nazev]` vyhodí `KeyError` sám.

```start
class Kosik:
    def pridej(self, nazev, cena, kusu=1):
        pass

    def celkem(self):
        return None
```
```reseni
class Kosik:
    def __init__(self):
        self.polozky = {}

    def pridej(self, nazev, cena, kusu=1):
        if cena < 0:
            raise ValueError("záporná cena")
        _, uz_ma = self.polozky.get(nazev, (cena, 0))
        self.polozky[nazev] = (cena, uz_ma + kusu)

    def odeber(self, nazev):
        del self.polozky[nazev]

    def celkem(self):
        soucet = sum(cena * kusu for cena, kusu in self.polozky.values())
        return soucet * 0.9 if soucet >= 1000 else soucet
```
```testy
# test: Prázdný košík stojí 0
assert Kosik().celkem() == 0
# test: Počítá kusy
k = Kosik(); k.pridej("pero", 20, 3); k.pridej("kniha", 200)
assert k.celkem() == 260, k.celkem()
# test: Stejné zboží se sčítá
k = Kosik(); k.pridej("pero", 20); k.pridej("pero", 20)
assert k.celkem() == 40
# test: Sleva platí od 1000 včetně
k = Kosik(); k.pridej("a", 1000)
assert abs(k.celkem() - 900) < 0.001
k = Kosik(); k.pridej("a", 999)
assert k.celkem() == 999
# test: Chybné vstupy vyhodí výjimku
for akce, chyba in [(lambda: Kosik().odeber("nic"), KeyError), (lambda: Kosik().pridej("x", -1), ValueError)]:
    try: akce()
    except chyba: pass
    else: raise AssertionError(f"Čekám {chyba.__name__}.")
```

!![fill:bash] Jen vybrané testy

Napiš příkaz, který spustí jen testy, které mají v názvu slovo `kosik`.

? Přepínač `-k` filtruje podle jména.

```reseni
pytest -k kosik
```
```prijmi
/((python|python3) -m )?pytest -k ?["']?kosik["']?/
```

?? Čím se v pytestu porovnává výsledek?
- Metodou `assertEqual`
* Obyčejným `assert`
- Funkcí `compare`
= pytest při neúspěchu sám ukáže hodnoty na obou stranách.

?? Jak test získá fixture `kosik`?
- Zavolá `kosik()`
* Napíše `kosik` mezi své parametry
- Importuje ji
= pytest podle jména parametru fixture najde a předá její hodnotu.

?? Co dělá `parametrize`?
* Spustí test pro víc sad vstupů
- Zrychlí testy
- Nastaví výchozí hodnoty
= Každá sada se počítá jako samostatný test, takže vidíš, která neprošla.

=== python-42-debugging 16

Hledání chyb má postup. Hádání je nejpomalejší z nich.

1. **Zopakuj** chybu. Najdi nejmenší vstup, na kterém nastane.
2. **Přečti hlášku.** Poslední řádek říká co, řádky nad ním kde.
3. **Zúž místo.** Ověř, co v proměnných opravdu je, ne co si myslíš.
4. **Oprav příčinu**, ne projev, a přidej test.

## Výpis hodnot

Nejrychlejší nástroj je `print` s rovnítkem ve f-řetězci. `repr` navíc ukáže skryté mezery a rozdíl mezi číslem a textem.

```python
cena = "120 "
kusu = 3
print(f"{cena=} {kusu=}")
print(cena * kusu)
```
```vystup
cena='120 ' kusu=3
120 120 120 
```

Hned je vidět, že `cena` je text s mezerou na konci.

## breakpoint()

Na řádku s `breakpoint()` se program zastaví a ty si můžeš prohlížet proměnné. Funguje v terminálu na tvém počítači.

- `n` provede další řádek, `s` vstoupí do funkce
- `p vyraz` vypíše hodnotu, `l` ukáže okolní kód
- `c` pokračuje, `q` skončí

Editory jako VS Code nabízejí totéž klikáním: tečka vedle čísla řádku je zarážka.

## logging

Ve větším programu místo `print` používej `logging`. Zprávy mají úroveň a podrobné hlášky jde vypnout na jednom místě.

```python
import logging, sys

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s", stream=sys.stdout, force=True)
log = logging.getLogger("platby")
log.debug("tohle se neukáže")
log.info("platba %s Kč", 150)
log.warning("karta brzy vyprší")
```
```vystup
INFO platba 150 Kč
WARNING karta brzy vyprší
```

Úrovně od nejnižší: `DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`.

> Zkus chybu nahlas vysvětlit někomu dalšímu, klidně plyšovému medvědovi. Překvapivě často ji při tom najdeš.

!! Pět chyb

V programu je pět chyb. Oprav je tak, aby `prumer` vracel průměr (pro prázdný seznam 0), `nejdelsi` nejdelší slovo a `pocet_sudych` počet sudých čísel.

? Projdi funkce jednu po druhé a vypiš si mezivýsledky. Pozor na odsazení `return`, porovnání délek, `=` a `==` a dělení nulou.

```start
def prumer(cisla):
    soucet = 1
    for c in cisla:
        soucet += c
    return soucet / len(cisla)

def nejdelsi(slova):
    nej = ""
    for s in slova:
        if s > nej:
            nej = s
    return nej

def pocet_sudych(cisla):
    n = 0
    for c in cisla:
        if c % 2 == 1:
            n += 1
        return n
```
```reseni
def prumer(cisla):
    if not cisla:
        return 0
    soucet = 0
    for c in cisla:
        soucet += c
    return soucet / len(cisla)

def nejdelsi(slova):
    nej = ""
    for s in slova:
        if len(s) > len(nej):
            nej = s
    return nej

def pocet_sudych(cisla):
    n = 0
    for c in cisla:
        if c % 2 == 0:
            n += 1
    return n
```
```testy
# test: `prumer` počítá správně
assert prumer([2, 4, 6]) == 4, f"prumer([2, 4, 6]) vrátil {prumer([2, 4, 6])}"
# test: `prumer` zvládne prázdný seznam
assert prumer([]) == 0
# test: `nejdelsi` porovnává délku
assert nejdelsi(["zub", "krokodýl", "pes"]) == "krokodýl"
# test: `pocet_sudych` projde celý seznam
assert pocet_sudych([1, 2, 4, 5, 6]) == 3, f"vrátil {pocet_sudych([1, 2, 4, 5, 6])}"
```

?? Kterou část chybového výpisu číst první?
- První řádek
* Poslední řádek
- Čísla řádků
= Tam je typ výjimky a popis. Řádky nad ním ukazují cestu, kudy k ní došlo.

?? Co vypíše `print(f"{x=}")` pro `x = 5`?
- `5`
* `x=5`
- `{x=}`
= Zápis s rovnítkem vypíše i jméno proměnné.

?? Proč ve větším programu použít `logging` místo `print`?
* Úroveň podrobnosti jde změnit na jednom místě
- Je barevný
- `print` ve větších programech nefunguje
= Hlášky navíc můžou jít do souboru a mají čas i zdroj.

=== python-43-práce-s-databází 18

SQLite je databáze v jednom souboru. Neinstaluje se, nemá server a modul `sqlite3` je součástí Pythonu. Základy jazyka SQL najdeš v samostatném kurzu.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE kontakt (id INTEGER PRIMARY KEY, jmeno TEXT NOT NULL, telefon TEXT)")
db.execute("INSERT INTO kontakt (jmeno, telefon) VALUES (?, ?)", ("Eva", "601 111 222"))
db.executemany(
    "INSERT INTO kontakt (jmeno, telefon) VALUES (?, ?)",
    [("Jan", "602 333 444"), ("Iva", None)],
)
db.commit()

for id_, jmeno, telefon in db.execute("SELECT * FROM kontakt ORDER BY jmeno"):
    print(id_, jmeno, telefon)
```
```vystup
1 Eva 601 111 222
3 Iva None
2 Jan 602 333 444
```

Místo `:memory:` obvykle napíšeš jméno souboru, třeba `"kontakty.db"`. Změny se do něj zapíšou až po `commit()`.

## Otazníky, ne f-řetězce

Hodnoty vždy předávej přes `?`. Kdybys je vlepil do textu dotazu, může uživatel dotaz přepsat. Říká se tomu **SQL injection** a je to jedna z nejčastějších bezpečnostních chyb.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE u (jmeno TEXT, heslo TEXT)")
db.execute("INSERT INTO u VALUES ('admin', 'tajne')")

zadano = "' OR '1'='1"
spatne = db.execute(f"SELECT * FROM u WHERE heslo = '{zadano}'").fetchall()
dobre = db.execute("SELECT * FROM u WHERE heslo = ?", (zadano,)).fetchall()
print("f-řetězec pustil dovnitř:", len(spatne))
print("otazník pustil dovnitř:", len(dobre))
```
```vystup
f-řetězec pustil dovnitř: 1
otazník pustil dovnitř: 0
```

## Pohodlnější čtení a transakce

`row_factory = sqlite3.Row` dovolí číst sloupce podle jména. Blok `with db:` provede změny jako celek: při chybě se všechny vrátí, jinak se potvrdí.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.row_factory = sqlite3.Row
db.execute("CREATE TABLE ucet (jmeno TEXT, kc INTEGER CHECK (kc >= 0))")
db.execute("INSERT INTO ucet VALUES ('Eva', 100), ('Jan', 0)")
db.commit()
try:
    with db:
        db.execute("UPDATE ucet SET kc = kc + 150 WHERE jmeno = 'Jan'")
        db.execute("UPDATE ucet SET kc = kc - 150 WHERE jmeno = 'Eva'")
except sqlite3.IntegrityError:
    print("Převod se nepovedl")
for r in db.execute("SELECT * FROM ucet"):
    print(r["jmeno"], r["kc"])
```
```vystup
Převod se nepovedl
Eva 100
Jan 0
```

!! Adresář

Dopiš třídu `Adresar`. `pridej(jmeno, telefon)` vrátí `id` nového záznamu, `hledej(cast)` vrátí seřazený seznam jmen obsahujících zadaný text a `smaz(id)` vrátí `True`, když se něco smazalo.

? `execute` vrací kurzor: `kurzor.lastrowid` je nové id, `kurzor.rowcount` počet smazaných řádků. Hledání: `LIKE ?` s hodnotou `f"%{cast}%"`.

```start
import sqlite3

class Adresar:
    def __init__(self, soubor=":memory:"):
        self.db = sqlite3.connect(soubor)
        self.db.execute("CREATE TABLE IF NOT EXISTS kontakt (id INTEGER PRIMARY KEY, jmeno TEXT, telefon TEXT)")
```
```reseni
import sqlite3

class Adresar:
    def __init__(self, soubor=":memory:"):
        self.db = sqlite3.connect(soubor)
        self.db.execute("CREATE TABLE IF NOT EXISTS kontakt (id INTEGER PRIMARY KEY, jmeno TEXT, telefon TEXT)")

    def pridej(self, jmeno, telefon):
        with self.db:
            k = self.db.execute("INSERT INTO kontakt (jmeno, telefon) VALUES (?, ?)", (jmeno, telefon))
        return k.lastrowid

    def hledej(self, cast):
        dotaz = "SELECT jmeno FROM kontakt WHERE jmeno LIKE ? ORDER BY jmeno"
        return [r[0] for r in self.db.execute(dotaz, (f"%{cast}%",))]

    def smaz(self, id_):
        with self.db:
            k = self.db.execute("DELETE FROM kontakt WHERE id = ?", (id_,))
        return k.rowcount > 0
```
```testy
# test: Přidá a najde
a = Adresar(); a.pridej("Eva Malá", "1"); a.pridej("Jan Malý", "2"); a.pridej("Ota", "3")
assert a.hledej("Mal") == ["Eva Malá", "Jan Malý"]
# test: Vrací id a maže podle něj
a = Adresar(); i = a.pridej("Eva", "1")
assert i == 1 and a.smaz(i) is True and a.hledej("") == []
# test: Smazání neexistujícího vrátí False
assert Adresar().smaz(99) is False
# test: Odolá SQL injection
a = Adresar(); a.pridej("Eva", "1")
assert a.hledej("' OR '1'='1") == [], "Předávej hodnoty přes otazník."
```

?? Proč předávat hodnoty přes `?`?
- Je to kratší
* Brání to SQL injection
- SQLite jiný způsob nezná
= Hodnota se nikdy nestane součástí příkazu, i kdyby obsahovala uvozovky.

?? Kdy se změny natrvalo uloží?
- Hned po `execute()`
* Po `commit()`
- Po vypnutí počítače
= Blok `with db:` zavolá `commit()` za tebe.

?? Co se stane při chybě uvnitř `with db:`?
* Změny z bloku se vrátí zpět
- Uloží se jen ty, které prošly
- Databáze se smaže
= Transakce platí celá, nebo vůbec.

=== python-44-multi-threading 16

Program většinou čeká: na síť, na disk, na databázi. **Vlákna** dovolí během čekání dělat něco jiného. Tady na webu vlákna neběží, příklady si spusť u sebe.

```python pocitac
from concurrent.futures import ThreadPoolExecutor
import time

def stahni(adresa):
    time.sleep(0.2)          # místo skutečného stahování
    return f"{adresa} hotovo"

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=5) as pool:
    for vysledek in pool.map(stahni, ["a", "b", "c", "d", "e"]):
        print(vysledek)
print("celkem pod půl vteřiny:", time.perf_counter() - start < 0.5)
```
```vystup
a hotovo
b hotovo
c hotovo
d hotovo
e hotovo
celkem pod půl vteřiny: True
```

Postupně by to trvalo celou vteřinu. `pool.map` navíc vrací výsledky ve stejném pořadí jako vstupy, i když některé doběhnou dřív.

## Co je GIL

Běžný Python má zámek zvaný GIL: v jednu chvíli provádí kód Pythonu jen jedno vlákno. Při čekání se zámek uvolní.

- **Čekání** (síť, soubory): vlákna pomůžou.
- **Výpočty** (hry s čísly): vlákna nepomůžou, použij `ProcessPoolExecutor`, který spustí víc procesů.

Novější verze Pythonu existují i ve variantě bez GIL, ta se teprve rozšiřuje.

## Souběh

Problém nastane, když dvě vlákna mění stejnou věc. `stav += 1` jsou ve skutečnosti tři kroky: přečti, přičti, zapiš. Když se mezi ně vklíní jiné vlákno, jedna změna se ztratí. Řeší to zámek:

```python pocitac
import threading

stav = 0
zamek = threading.Lock()

def pricitej():
    global stav
    for _ in range(100_000):
        with zamek:
            stav += 1

vlakna = [threading.Thread(target=pricitej) for _ in range(4)]
for v in vlakna:
    v.start()
for v in vlakna:
    v.join()
print(stav)
```
```vystup
400000
```

`start()` vlákno rozběhne, `join()` počká, až skončí. Uvnitř `with zamek` je vždy jen jedno vlákno.

>! Chyby souběhu se projeví jen občas a při hledání mizí. Nejlepší obrana je nic mezi vlákny nesdílet: ať každé vrátí výsledek a spojí je hlavní program.

!![local] Paralelní stahování

Napiš program, který přes `ThreadPoolExecutor` „stáhne“ soubory `foto1.jpg` až `foto4.jpg`. Funkce `stahni(jmeno)` počká 0,1 vteřiny a vrátí délku jména. Hlavní program vypíše pro každý soubor řádek `jmeno: délka` v původním pořadí a nakonec `Součet: ` se součtem délek.

? `pool.map(stahni, jmena)` drží pořadí. Se jmény ho spojíš přes `zip(jmena, vysledky)`.

```reseni
from concurrent.futures import ThreadPoolExecutor
import time

def stahni(jmeno):
    time.sleep(0.1)
    return len(jmeno)

jmena = [f"foto{i}.jpg" for i in range(1, 5)]
with ThreadPoolExecutor() as pool:
    delky = list(pool.map(stahni, jmena))
for jmeno, delka in zip(jmena, delky):
    print(f"{jmeno}: {delka}")
print("Součet:", sum(delky))
```
```vystup
foto1.jpg: 9
foto2.jpg: 9
foto3.jpg: 9
foto4.jpg: 9
Součet: 36
```

!![fill:python] Zamkni to

Více vláken volá tuto funkci. Napiš řádek, který patří místo komentáře, aby se žádný vklad neztratil. Zámek je v proměnné `zamek`.

? Zámek je kontextový manager.

```start
def vloz(castka):
    global zustatek
    # sem patří řádek
        zustatek += castka
```
```reseni
with zamek:
```
```prijmi
/with zamek ?:/
```

?? Na co se vlákna v Pythonu hodí nejvíc?
- Na náročné výpočty
* Na čekání na síť a soubory
- Na šetření paměti
= Při čekání se GIL uvolní a pracovat může jiné vlákno.

?? Co dělá `vlakno.join()`?
- Spustí ho
* Počká, až skončí
- Spojí dvě vlákna do jednoho
= Bez něj by hlavní program mohl pokračovat s neúplnými výsledky.

?? Co je souběh (race condition)?
* Výsledek závisí na tom, v jakém pořadí se vlákna vystřídají
- Soutěž o nejrychlejší vlákno
- Chyba, která nastane vždy
= Proto se projeví jen někdy a špatně se hledá.

=== python-45-asyncawait 18

`asyncio` řeší čekání jinak než vlákna. Všechno běží v jednom vlákně a funkce samy říkají, kdy čekají a pustí ke slovu ostatní. Zvládne tak tisíce spojení najednou.

- `async def` vytvoří **korutinu**, funkci, která umí čekat
- `await` počká na výsledek a mezitím pracují jiné
- `asyncio.run()` celé rozběhne

```python pocitac
import asyncio

async def uvar(co, jak_dlouho):
    print("začínám", co)
    await asyncio.sleep(jak_dlouho)
    print("hotovo", co)
    return co

async def main():
    jidla = await asyncio.gather(uvar("rýže", 0.2), uvar("čaj", 0.1))
    print(jidla)

asyncio.run(main())
```
```vystup
začínám rýže
začínám čaj
hotovo čaj
hotovo rýže
['rýže', 'čaj']
```

`gather` spustí korutiny zároveň a vrátí výsledky v zadaném pořadí. Čaj doběhl první, ale v seznamu je druhý.

>! Zavolat korutinu nestačí. `uvar("čaj", 1)` bez `await` nic neuvaří, jen vytvoří objekt. A `time.sleep()` uvnitř korutiny zastaví úplně všechno, vždy použij `await asyncio.sleep()`.

## Omezení souběhu

Kdybys poslal tisíc požadavků naráz, server tě odřízne. `Semaphore` pustí dovnitř jen daný počet korutin.

```python pocitac
import asyncio

aktivni = 0
nejvic = 0

async def stahni(i, propustka):
    global aktivni, nejvic
    async with propustka:
        aktivni += 1
        nejvic = max(nejvic, aktivni)
        await asyncio.sleep(0.01)
        aktivni -= 1
        return i * 10

async def main():
    propustka = asyncio.Semaphore(3)
    vysledky = await asyncio.gather(*(stahni(i, propustka) for i in range(8)))
    print(vysledky, "nejvíc najednou:", nejvic)

asyncio.run(main())
```
```vystup
[0, 10, 20, 30, 40, 50, 60, 70] nejvíc najednou: 3
```

Na skutečné stahování potřebuješ knihovnu, která `async` podporuje, například `httpx` nebo `aiohttp`. Knihovna `requests` ho neumí.

## Kdy co

- Pár souběžných úloh a běžné knihovny: vlákna.
- Stovky spojení, chat, webový server: `asyncio`.
- Výpočty: procesy.

!! Rychlejší snídaně

Napiš korutinu `snidane()`, která zároveň připraví tři věci pomocí hotové `priprav` a vrátí seznam jejich výsledků v pořadí káva, toast, vejce. Trvat má zhruba jako nejdelší z nich, ne jako součet.

? `return await asyncio.gather(...)` vrátí seznam výsledků.

```start
import asyncio

async def priprav(co, cas):
    await asyncio.sleep(cas)
    return f"{co} hotovo"

async def snidane():
    a = await priprav("káva", 0.2)
    b = await priprav("toast", 0.2)
    c = await priprav("vejce", 0.2)
    return [a, b, c]
```
```reseni
import asyncio

async def priprav(co, cas):
    await asyncio.sleep(cas)
    return f"{co} hotovo"

async def snidane():
    return await asyncio.gather(
        priprav("káva", 0.2),
        priprav("toast", 0.2),
        priprav("vejce", 0.2),
    )
```
```testy
# test: Vrátí výsledky ve správném pořadí
assert list(await snidane()) == ["káva hotovo", "toast hotovo", "vejce hotovo"]
# test: Běží souběžně
import time
t = time.perf_counter()
await snidane()
d = time.perf_counter() - t
assert d < 0.45, f"Trvalo to {d:.1f} s, věci se dělají po jedné."
```

!! Časový limit

Napiš korutinu `s_limitem(ukol, limit)`. Počká na `ukol` nejvýš `limit` vteřin a vrátí jeho výsledek. Když to nestihne, vrátí `None`.

? `await asyncio.wait_for(ukol, limit)` vyhodí po vypršení `TimeoutError`.

```start
import asyncio

async def s_limitem(ukol, limit):
    return await ukol
```
```reseni
import asyncio

async def s_limitem(ukol, limit):
    try:
        return await asyncio.wait_for(ukol, limit)
    except TimeoutError:
        return None
```
```testy
# test: Rychlý úkol vrátí výsledek
import asyncio
async def _u(cas):
    await asyncio.sleep(cas)
    return "ok"
assert await s_limitem(_u(0.01), 1) == "ok"
# test: Pomalý úkol vrátí None
assert await s_limitem(_u(2), 0.05) is None
```

?? Co udělá zavolání `async def` funkce bez `await`?
- Spustí ji na pozadí
* Jen vytvoří korutinu, kód se neprovede
- Skončí chybou
= Python na to upozorní hláškou „coroutine was never awaited“.

?? Proč v korutině nepoužít `time.sleep()`?
* Zastaví celou smyčku událostí, tedy i ostatní korutiny
- Čeká nepřesně
- V korutině neexistuje
= Vše běží v jednom vlákně. Pustit ostatní umí jen `await`.

?? V jakém pořadí vrátí `gather` výsledky?
- Podle toho, co doběhlo dřív
* V pořadí, v jakém byly korutiny zadané
- V náhodném
= Na době trvání jednotlivých korutin nezáleží.

@ Projekty

=== python-46-malý-projekt-1 60

Čeká tě textová hra: hrdina prochází místnosti, sbírá věci a bojuje. Rozděl si ji na kousky, které jdou napsat a vyzkoušet zvlášť. Takhle vzniká každý větší program.

## Návrh

1. **Data**: mapa jako slovník místností. Příběh pak změníš bez zásahu do kódu.
2. **Pravidla**: třídy `Postava` a `Hra`. Nic nevypisují, jen mění stav a vracejí texty.
3. **Ovládání**: smyčka, která čte příkazy. Jediné místo s `input()` a `print()`.

Oddělená pravidla jde testovat bez klávesnice. Přesně to udělá kontrola u cvičení.

```python
mapa = {
    "jeskyně": {"popis": "Kape tu voda.", "vychody": {"sever": "most"}, "veci": ["pochodeň"]},
    "most": {"popis": "Hlídá ho troll.", "vychody": {"jih": "jeskyně"}, "veci": [], "nepritel": "troll"},
}

kde = "jeskyně"
kde = mapa[kde]["vychody"]["sever"]
print(kde, "–", mapa[kde]["popis"])
```
```vystup
most – Hlídá ho troll.
```

## Příkazy

Vstup hráče rozděl na sloveso a zbytek. `partition` funguje, i když druhé slovo chybí.

```python
for vstup in ["jdi sever", "vezmi zlatý klíč", "konec"]:
    sloveso, _, zbytek = vstup.lower().partition(" ")
    print(repr(sloveso), repr(zbytek))
```
```vystup
'jdi' 'sever'
'vezmi' 'zlatý klíč'
'konec' ''
```

Postupuj po cvičeních. Každé přidá další část.

!! 1. Postava a souboj

Napiš třídu `Postava(jmeno, zivoty, utok)`. Metoda `zasah(jina)` ubere jiné postavě životy podle útoku, nejníž na 0. Property `zije` je `True`, dokud jsou životy nad nulou. Funkce `souboj(a, b)` je nechá střídavě útočit, začíná `a`, a vrátí vítěze.

? V souboji: `while True`, útočník zasáhne obránce, a když obránce nežije, vrať útočníka. Pak je prohoď.

```start
class Postava:
    def __init__(self, jmeno, zivoty, utok):
        self.jmeno = jmeno
        self.zivoty = zivoty
        self.utok = utok
```
```reseni
class Postava:
    def __init__(self, jmeno, zivoty, utok):
        self.jmeno = jmeno
        self.zivoty = zivoty
        self.utok = utok

    @property
    def zije(self):
        return self.zivoty > 0

    def zasah(self, jina):
        jina.zivoty = max(0, jina.zivoty - self.utok)

def souboj(a, b):
    utocnik, obrance = a, b
    while True:
        utocnik.zasah(obrance)
        if not obrance.zije:
            return utocnik
        utocnik, obrance = obrance, utocnik
```
```testy
# test: Zásah ubere životy, ale ne pod nulu
a, b = Postava("A", 10, 7), Postava("B", 10, 1)
a.zasah(b); assert b.zivoty == 3 and b.zije
a.zasah(b); assert b.zivoty == 0 and not b.zije
# test: Silnější vyhraje
h, t = Postava("Hrdina", 30, 10), Postava("Troll", 25, 8)
assert souboj(h, t) is h and h.zivoty == 14, f"Hrdinovi zbylo {h.zivoty} životů."
# test: Při rovnosti rozhodne první rána
a, b = Postava("A", 5, 5), Postava("B", 5, 5)
assert souboj(a, b) is a
```

!! 2. Celá hra

Napiš třídu `Hra(mapa, start)` s atributy `misto`, `batoh` (seznam) a `konec` (`False`). Metoda `prikaz(text)` vrací odpověď hry:

`jdi sever`: přejde a vrátí popis místnosti, jinak `Tudy cesta nevede.`
`vezmi klíč`: přesune věc do batohu a vrátí `Máš: klíč`, jinak `Nic takového tu není.`
`batoh`: věci oddělené čárkou a mezerou, nebo `Batoh je prázdný.`
`konec`: nastaví `konec` na `True` a vrátí `Nashledanou.`
cokoli jiného: `Tomu nerozumím.`

? Na začátku metody rozděl text přes `partition(" ")`. Aktuální místnost je `self.mapa[self.misto]`.

```start
MAPA = {
    "sklep": {"popis": "Je tu tma.", "vychody": {"nahoru": "kuchyň"}, "veci": ["klíč", "svíčka"]},
    "kuchyň": {"popis": "Voní tu koláč.", "vychody": {"dolů": "sklep"}, "veci": ["koláč"]},
}

class Hra:
    def __init__(self, mapa, start):
        self.mapa = mapa
        self.misto = start

    def prikaz(self, text):
        return "Tomu nerozumím."
```
```reseni
MAPA = {
    "sklep": {"popis": "Je tu tma.", "vychody": {"nahoru": "kuchyň"}, "veci": ["klíč", "svíčka"]},
    "kuchyň": {"popis": "Voní tu koláč.", "vychody": {"dolů": "sklep"}, "veci": ["koláč"]},
}

class Hra:
    def __init__(self, mapa, start):
        self.mapa = mapa
        self.misto = start
        self.batoh = []
        self.konec = False

    def prikaz(self, text):
        sloveso, _, co = text.strip().lower().partition(" ")
        mistnost = self.mapa[self.misto]
        if sloveso == "jdi":
            if co not in mistnost["vychody"]:
                return "Tudy cesta nevede."
            self.misto = mistnost["vychody"][co]
            return self.mapa[self.misto]["popis"]
        if sloveso == "vezmi":
            if co not in mistnost["veci"]:
                return "Nic takového tu není."
            mistnost["veci"].remove(co)
            self.batoh.append(co)
            return f"Máš: {co}"
        if sloveso == "batoh":
            return ", ".join(self.batoh) or "Batoh je prázdný."
        if sloveso == "konec":
            self.konec = True
            return "Nashledanou."
        return "Tomu nerozumím."

# U sebe na počítači si přidej ovládání:
# hra = Hra(MAPA, "sklep")
# while not hra.konec:
#     print(hra.prikaz(input("> ")))
```
```testy
# test: Pohyb po mapě
import copy
_m = {"a": {"popis": "Tady A", "vychody": {"sever": "b"}, "veci": ["klíč", "meč"]}, "b": {"popis": "Tady B", "vychody": {"jih": "a"}, "veci": []}}
h = Hra(copy.deepcopy(_m), "a")
assert h.prikaz("jdi sever") == "Tady B" and h.misto == "b"
assert h.prikaz("jdi sever") == "Tudy cesta nevede." and h.misto == "b"
# test: Sbírání věcí
h = Hra(copy.deepcopy(_m), "a")
assert h.prikaz("batoh") == "Batoh je prázdný."
assert h.prikaz("vezmi klíč") == "Máš: klíč" and h.prikaz("vezmi klíč") == "Nic takového tu není."
h.prikaz("vezmi meč")
assert h.prikaz("batoh") == "klíč, meč"
# test: Neznámý příkaz a konec
h = Hra(copy.deepcopy(_m), "a")
assert h.prikaz("tancuj") == "Tomu nerozumím." and h.konec is False
assert h.prikaz("konec") == "Nashledanou." and h.konec is True
```

?? Proč drží mapu slovník a ne řada podmínek?
- Slovník je barevnější
* Obsah hry jde měnit bez zásahu do pravidel
- Podmínky jsou v Pythonu pomalé
= Oddělení dat od logiky ti ušetří práci pokaždé, když přidáš místnost.

?? Proč pravidla nevolají `input()`?
* Aby šla testovat a použít i s jiným ovládáním
- `input()` ve třídách nefunguje
- Kvůli rychlosti
= Stejnou třídu `Hra` můžeš napojit na web nebo grafiku.

?? Kde začít s větším programem?
- U grafiky
* U nejmenší části, která jde sama vyzkoušet
- U závěrečného testování
= Malé ověřené kousky se skládají snáz než jeden velký celek.

=== python-47-malý-projekt-2 60

Závěrečný projekt spojí skoro všechno: stáhneš data, vyčistíš je, uložíš do databáze a vytvoříš z nich přehled. Tomu se říká **datová pipeline** a stejný postup používají firmy, jen ve větším.

## Kroky

1. **Získej** data ze stránky nebo z API.
2. **Rozeber** je na záznamy.
3. **Vyčisti**: sjednoť typy, vyřaď nesmysly.
4. **Ulož** do databáze tak, aby opakované spuštění nevytvořilo duplicity.
5. **Vyhodnoť**.

Každý krok bude jedna funkce, která něco dostane a něco vrátí. Když se rozbije web, opravuješ jen první dvě.

## Opakované spuštění

Pipeline poběží třeba každý den. Zápis proto musí být **idempotentní**: spustit ho dvakrát je totéž jako jednou. V SQLite to zařídí jednoznačný klíč a `ON CONFLICT`.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE kniha (nazev TEXT PRIMARY KEY, cena REAL)")
zapis = """
    INSERT INTO kniha VALUES (?, ?)
    ON CONFLICT (nazev) DO UPDATE SET cena = excluded.cena
"""
for data in [("Duna", 399), ("Duna", 349)]:
    db.execute(zapis, data)
print(db.execute("SELECT * FROM kniha").fetchall())
```
```vystup
[('Duna', 349.0)]
```

Skutečné stahování si doplníš u sebe přes `requests`. Tady dostaneš HTML připravené v proměnné, takže jde všechno vyzkoušet.

!! 1. Rozbor a čištění

Napiš `rozeber(html)`. Každá kniha je na stránce jako `<li data-id="7"><b>Duna</b> <i>399 Kč</i></li>`. Funkce vrátí seznam slovníků s klíči `id` (`int`), `nazev` a `cena` (`int`). Knihy bez číselné ceny přeskoč. Ceny můžou mít mezeru: `1 299 Kč`.

? Pravidelný úryvek zvládne `re.findall` se třemi skupinami. Z ceny odstraň vše kromě číslic: `re.sub(r"\D", "", text)`.

```start
import re

def rozeber(html):
    return []
```
```reseni
import re

def rozeber(html):
    knihy = []
    for id_, nazev, cena in re.findall(r'<li data-id="(\d+)"><b>(.*?)</b> <i>(.*?)</i></li>', html):
        cislice = re.sub(r"\D", "", cena)
        if cislice:
            knihy.append({"id": int(id_), "nazev": nazev.strip(), "cena": int(cislice)})
    return knihy
```
```testy
# test: Přečte knihy
h = '<ul><li data-id="7"><b>Duna</b> <i>399 Kč</i></li>\n<li data-id="8"><b> Hobit </b> <i>1 299 Kč</i></li></ul>'
assert rozeber(h) == [{"id": 7, "nazev": "Duna", "cena": 399}, {"id": 8, "nazev": "Hobit", "cena": 1299}], rozeber(h)
# test: Přeskočí knihu bez ceny
assert rozeber('<li data-id="9"><b>Atlas</b> <i>vyprodáno</i></li>') == []
```

!! 2. Uložení a přehled

Napiš `uloz(db, knihy)`, která vytvoří tabulku `kniha (id, nazev, cena)`, pokud chybí, a knihy vloží nebo aktualizuje podle `id`. Funkce `prehled(db)` vrátí slovník s klíči `pocet`, `prumer` (zaokrouhlený na celé číslo) a `nejlevnejsi` (název).

? `executemany` umí pojmenované hodnoty: `VALUES (:id, :nazev, :cena)` a seznam slovníků. Zápis obal do `with db:`.

```start
import sqlite3

def uloz(db, knihy):
    pass

def prehled(db):
    return {}
```
```reseni
import sqlite3

def uloz(db, knihy):
    with db:
        db.execute("CREATE TABLE IF NOT EXISTS kniha (id INTEGER PRIMARY KEY, nazev TEXT, cena INTEGER)")
        db.executemany(
            """INSERT INTO kniha VALUES (:id, :nazev, :cena)
               ON CONFLICT (id) DO UPDATE SET nazev = excluded.nazev, cena = excluded.cena""",
            knihy,
        )

def prehled(db):
    pocet, prumer = db.execute("SELECT COUNT(*), AVG(cena) FROM kniha").fetchone()
    nejlevnejsi = db.execute("SELECT nazev FROM kniha ORDER BY cena LIMIT 1").fetchone()[0]
    return {"pocet": pocet, "prumer": round(prumer), "nejlevnejsi": nejlevnejsi}
```
```testy
# test: Uloží a spočítá přehled
import sqlite3
K = [{"id": 1, "nazev": "Duna", "cena": 400}, {"id": 2, "nazev": "Hobit", "cena": 300}]
db = sqlite3.connect(":memory:"); uloz(db, K)
assert prehled(db) == {"pocet": 2, "prumer": 350, "nejlevnejsi": "Hobit"}, prehled(db)
# test: Druhé spuštění nevytvoří duplicity
db = sqlite3.connect(":memory:"); uloz(db, K); uloz(db, K)
assert prehled(db)["pocet"] == 2
# test: Změněná cena se aktualizuje
db = sqlite3.connect(":memory:"); uloz(db, K); uloz(db, [{"id": 1, "nazev": "Duna", "cena": 100}])
assert prehled(db) == {"pocet": 2, "prumer": 200, "nejlevnejsi": "Duna"}
```

?? Co znamená, že je zápis idempotentní?
- Nejde vrátit zpět
* Opakované spuštění výsledek nezmění
- Běží v jednom vlákně
= Pipeline pak můžeš po chybě bez obav pustit znovu.

?? Proč oddělit stahování od rozboru?
* Rozbor jde testovat na uloženém HTML bez internetu
- Stahování by jinak nefungovalo
- Python to vyžaduje
= Navíc při změně webu víš, kterou část opravit.

?? Co udělá `ON CONFLICT (id) DO UPDATE`?
- Přeskočí záznam se stejným `id`
* Přepíše existující záznam novými hodnotami
- Ohlásí chybu
= Spojení vložení a aktualizace se říká upsert.
