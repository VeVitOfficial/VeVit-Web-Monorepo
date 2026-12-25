@ Funkce a moduly

=== python-11-funkce-základy 18

Funkce je pojmenovaný kus kódu, který můžeš zavolat opakovaně. Definuješ ji slovem `def`, v závorkách jsou **parametry** a `return` vrátí výsledek tomu, kdo ji zavolal.

```python
def obsah(sirka, vyska):
    return sirka * vyska

pokoj = obsah(4, 5)
print(pokoj)
print(obsah(2, 3) + obsah(1, 1))
```
```vystup
20
7
```

Samotná definice nic neprovede. Tělo funkce se spustí, až když ji zavoláš.

## return není print

`print()` hodnotu jen ukáže na obrazovce. `return` ji předá dál, takže s ní jde počítat. Funkce bez `return` vrací `None`.

```python
def ukaz(x):
    print(x * 2)

def spocitej(x):
    return x * 2

a = ukaz(5)
b = spocitej(5)
print(a, b)
```
```vystup
10
None 10
```

`return` zároveň funkci ukončí. Čehokoli za ním se Python už nedotkne.

## Výchozí hodnoty a pojmenované argumenty

Parametr může mít výchozí hodnotu. Při volání jde argumenty pojmenovat, takže je hned jasné, co znamenají.

```python
def pozdrav(jmeno, osloveni="Ahoj", vykricnik=True):
    konec = "!" if vykricnik else "."
    return f"{osloveni}, {jmeno}{konec}"

print(pozdrav("Evo"))
print(pozdrav("pane Nováku", osloveni="Dobrý den", vykricnik=False))
```
```vystup
Ahoj, Evo!
Dobrý den, pane Nováku.
```

>! Nikdy nedávej jako výchozí hodnotu prázdný seznam. Vytvořil by se jen jednou a sdílela by ho všechna volání. Použij `None` a seznam vytvoř až uvnitř.

## Dokumentace

Text v trojitých uvozovkách hned pod `def` popisuje, co funkce dělá. Zobrazí ho `help()` i editor. Funkce má dělat jednu věc a její jméno má říkat jakou.

!! Sleva

Napiš funkci `po_sleve(cena, procenta=10)`, která **vrátí** cenu po slevě.

? Cena po slevě je `cena * (100 - procenta) / 100`. Nezapomeň na `return`.

```start
def po_sleve(cena, procenta=10):
    print(cena)
```
```reseni
def po_sleve(cena, procenta=10):
    return cena * (100 - procenta) / 100

print(po_sleve(200))
```
```testy
# test: Sleva 25 % z 200 je 150
assert po_sleve(200, 25) == 150, f"Funkce vrátila {po_sleve(200, 25)}. Používáš return?"
# test: Bez zadání se počítá 10 %
assert po_sleve(50) == 45
# test: Sleva 100 % je zadarmo
assert po_sleve(999, 100) == 0
```

!! Je to palindrom?

Napiš funkci `je_palindrom(text)`, která vrátí `True`, když se text čte stejně zepředu i zezadu. Velikost písmen a mezery nehrají roli.

? Připrav si `t = text.lower().replace(" ", "")` a porovnej s `t[::-1]`.

```start
def je_palindrom(text):
    return False
```
```reseni
def je_palindrom(text):
    t = text.lower().replace(" ", "")
    return t == t[::-1]
```
```testy
# test: „krk“ je palindrom, „pes“ ne
assert je_palindrom("krk") is True and je_palindrom("pes") is False
# test: Nezáleží na velikosti písmen ani mezerách
assert je_palindrom("Kobyla ma maly bok") is True
```

?? Co vrátí funkce, ve které není `return`?
- `0`
- Poslední vypočítanou hodnotu
* `None`
= Bez `return` se vrací `None`, i když funkce něco vypsala.

?? Co se stane s kódem za provedeným `return`?
* Neprovede se
- Provede se po návratu
- Způsobí chybu
= `return` funkci okamžitě ukončí.

?? Jak zavoláš `def f(a, b=2)` s hodnotou jen pro `a`?
- `f(a, b)`
* `f(5)`
- `f(5, None)`
= `b` má výchozí hodnotu, takže ho jde vynechat.

=== python-12-rozsah-proměnných 14

Proměnná vytvořená uvnitř funkce existuje jen tam a po skončení funkce zmizí. Říká se jí **lokální**. Proměnná vytvořená mimo funkce je **globální** a číst ji jde odkudkoli.

```python
pozdrav = "Ahoj"

def rekni():
    jmeno = "Eva"
    print(pozdrav, jmeno)

rekni()
print("jmeno" in globals())
```
```vystup
Ahoj Eva
False
```

## Stejné jméno na dvou místech

Přiřazení uvnitř funkce vytvoří novou lokální proměnnou, i když globální stejného jména existuje. Ta globální zůstane beze změny.

```python
skore = 10

def zkus():
    skore = 99
    print("uvnitř", skore)

zkus()
print("venku", skore)
```
```vystup
uvnitř 99
venku 10
```

## Kde Python jméno hledá

Pořadí se zkracuje na LEGB:

1. **L**ocal: uvnitř aktuální funkce
2. **E**nclosing: ve funkci, která ji obaluje
3. **G**lobal: na úrovni souboru
4. **B**uilt-in: vestavěná jména jako `print` nebo `len`

>! Proto si proměnnou nepojmenuj `list` nebo `sum`. Python by našel dřív tvoji a vestavěná funkce by přestala fungovat.

## global a nonlocal

`global x` uvnitř funkce říká, že chceš přepsat globální proměnnou. `nonlocal x` totéž pro proměnnou obalující funkce.

```python
def pocitadlo():
    n = 0
    def dalsi():
        nonlocal n
        n += 1
        return n
    return dalsi

klik = pocitadlo()
print(klik(), klik(), klik())
```
```vystup
1 2 3
```

Slovu `global` se radši vyhni. Funkce, která bere vstup z parametrů a výsledek vrací, se dá použít a otestovat kdekoli.

!! Bez globální proměnné

Funkce `pridej` mění globální `body`. Přepiš ji tak, aby brala současné body jako první parametr, počet přidaných jako druhý a nový stav **vrátila**. Pak ji použij, ať je v `body` hodnota 15.

? `def pridej(body, kolik): return body + kolik` a venku `body = pridej(body, 5)`.

```start
body = 10

def pridej(kolik):
    global body
    body += kolik

pridej(5)
print(body)
```
```reseni
body = 10

def pridej(body, kolik):
    return body + kolik

body = pridej(body, 5)
print(body)
```
```testy
# test: Funkce vrací nový stav
assert pridej(1, 2) == 3, "pridej(1, 2) má vrátit 3."
# test: V `body` je 15
assert body == 15, f"body je {body}"
# test: Kód nepoužívá `global`
assert "global" not in kod
```

!! Střídač

Napiš funkci `stridac(a, b)`, která vrátí funkci. Ta při každém zavolání vrátí střídavě `a` a `b`, začíná `a`.

? Uvnitř si drž proměnnou `na_rade = 0`. Vnitřní funkce ji mění přes `nonlocal`.

```start
def stridac(a, b):
    def dalsi():
        return a
    return dalsi
```
```reseni
def stridac(a, b):
    na_rade = 0
    def dalsi():
        nonlocal na_rade
        vysledek = a if na_rade == 0 else b
        na_rade = 1 - na_rade
        return vysledek
    return dalsi
```
```testy
# test: Střídá dvě hodnoty
s = stridac("X", "O")
assert [s(), s(), s(), s()] == ["X", "O", "X", "O"]
# test: Dva střídače se neovlivňují
p, q = stridac(1, 2), stridac(3, 4)
p()
assert q() == 3 and p() == 2
```

?? Co se stane s lokální proměnnou po skončení funkce?
* Zanikne
- Stane se globální
- Uloží se pro další volání
= Při dalším volání se lokální proměnné vytvoří znovu.

?? Co dělá přiřazení `x = 5` uvnitř funkce, když venku existuje `x = 1`?
- Přepíše venkovní `x`
* Vytvoří novou lokální proměnnou
- Skončí chybou
= Venkovní proměnnou by přepsalo až s `global x`.

?? Kde Python hledá jméno nejdřív?
- Mezi vestavěnými jmény
- V globálních proměnných
* V aktuální funkci
= Hledá se zevnitř ven: lokální, obalující, globální, vestavěné.

=== python-13-funkce-pokročilé 18

## Libovolný počet argumentů

Hvězdička před parametrem posbírá všechny další argumenty do n-tice. Dvě hvězdičky posbírají pojmenované argumenty do slovníku. Zvykem jsou jména `args` a `kwargs`.

```python
def prumer(*cisla):
    return sum(cisla) / len(cisla)

def profil(jmeno, **udaje):
    print(jmeno, udaje)

print(prumer(1, 2, 6))
profil("Eva", vek=16, mesto="Brno")
```
```vystup
3.0
Eva {'vek': 16, 'mesto': 'Brno'}
```

Hvězdičky fungují i opačně: při volání seznam nebo slovník **rozbalí** na jednotlivé argumenty.

```python
rozmery = [3, 4]
def obsah(a, b):
    return a * b
print(obsah(*rozmery))
```
```vystup
12
```

## Funkce jako hodnota

Funkci jde uložit do proměnné, předat jiné funkci nebo z funkce vrátit. Jméno bez závorek je sama funkce, se závorkami její zavolání.

```python
def dvakrat(funkce, x):
    return funkce(funkce(x))

def plus_tri(x):
    return x + 3

print(dvakrat(plus_tri, 10))
```
```vystup
16
```

## lambda

`lambda` je krátká funkce na jeden výraz. Nejčastěji ji potkáš jako klíč pro řazení.

```python
zaci = [("Ota", 15), ("Iva", 12), ("Jan", 19)]
print(sorted(zaci, key=lambda z: z[1]))
print(max(zaci, key=lambda z: z[1]))
```
```vystup
[('Iva', 12), ('Ota', 15), ('Jan', 19)]
('Jan', 19)
```

Když lambda přestane být na první pohled jasná, napiš obyčejnou funkci se jménem.

## Uzávěry

Funkce vytvořená uvnitř jiné si pamatuje její proměnné i po jejím skončení. Tomu se říká uzávěr (closure).

```python
def nasobic(k):
    return lambda x: x * k

trojnasobek = nasobic(3)
print(trojnasobek(5), nasobic(10)(5))
```
```vystup
15 50
```

!! Součin

Napiš funkci `soucin(*cisla)`, která vynásobí všechny argumenty. Bez argumentů vrátí 1.

? Začni s `vysledek = 1` a projdi `cisla` smyčkou.

```start
def soucin(*cisla):
    return 0
```
```reseni
def soucin(*cisla):
    vysledek = 1
    for c in cisla:
        vysledek *= c
    return vysledek
```
```testy
# test: 2 × 3 × 4 = 24
assert soucin(2, 3, 4) == 24
# test: Bez argumentů vrací 1
assert soucin() == 1
```

!! Seřaď produkty

Do `podle_ceny` ulož produkty od nejlevnějšího, do `podle_nazvu` podle délky názvu od nejdelšího.

? `sorted(produkty, key=lambda p: p["cena"])`. Obrácené pořadí zařídí `reverse=True`.

```start
produkty = [
    {"nazev": "Myš", "cena": 399},
    {"nazev": "Klávesnice", "cena": 899},
    {"nazev": "Kabel", "cena": 99},
]
```
```reseni
produkty = [
    {"nazev": "Myš", "cena": 399},
    {"nazev": "Klávesnice", "cena": 899},
    {"nazev": "Kabel", "cena": 99},
]
podle_ceny = sorted(produkty, key=lambda p: p["cena"])
podle_nazvu = sorted(produkty, key=lambda p: len(p["nazev"]), reverse=True)
print(podle_ceny[0], podle_nazvu[0])
```
```testy
# test: Nejlevnější je kabel, nejdražší klávesnice
assert [p["cena"] for p in podle_ceny] == [99, 399, 899]
# test: Nejdelší název je první
assert [p["nazev"] for p in podle_nazvu] == ["Klávesnice", "Kabel", "Myš"]
# test: Původní seznam se nezměnil
assert produkty[0]["nazev"] == "Myš", "Použij sorted(), ne .sort()."
```

?? Co je `args` ve funkci `def f(*args)`?
- Seznam
* N-tice
- Slovník
= Poziční argumenty se sbírají do n-tice, pojmenované (`**kwargs`) do slovníku.

?? Jaký je rozdíl mezi `f` a `f()`?
* `f` je samotná funkce, `f()` ji zavolá
- Žádný
- `f()` funkci smaže
= Bez závorek funkci předáváš dál, se závorkami dostaneš její výsledek.

?? Co je v lambdě za dvojtečkou?
- Seznam příkazů
* Jeden výraz, jehož hodnota se vrátí
- Jméno funkce
= Lambda nemá `return` ani více řádků.

=== python-14-moduly-a-balíčky 15

Modul je soubor s kódem, který si můžeš načíst příkazem `import`. Python jich má v základu přes dvě stě, říká se jim **standardní knihovna**.

```python
import math
from random import randint
from collections import Counter as Pocitadlo

print(math.sqrt(144), math.ceil(4.1))
print(1 <= randint(1, 6) <= 6)
print(Pocitadlo("banana"))
```
```vystup
12.0 5
True
Counter({'a': 3, 'n': 2, 'b': 1})
```

- `import math` načte modul, funkce voláš přes tečku
- `from random import randint` vezme jen jedno jméno
- `as` ho přejmenuje

> Zápis `from math import *` vynech. Nasype do programu desítky jmen a nepoznáš, odkud které je.

## Vlastní modul

Každý soubor `.py` je modul. Když máš vedle sebe `geometrie.py` a `hlavni.py`, v druhém stačí napsat `import geometrie`.

```python nespoustet
# geometrie.py
def obsah_kruhu(r):
    return 3.14159 * r ** 2

if __name__ == "__main__":
    print("Zkouška:", obsah_kruhu(1))
```

Proměnná `__name__` je `"__main__"` jen v souboru, který jsi spustil. Při importu obsahuje jméno modulu. Blok pod podmínkou se tedy při importu neprovede a hodí se na zkoušku nebo spuštění programu.

>! Svůj soubor nepojmenuj `random.py` nebo `math.py`. Python by pak místo knihovny načetl ten tvůj.

## Cizí balíčky

Další knihovny jsou na webu PyPI a instalují se v terminálu programem `pip`:

```bash nespoustet
python -m pip install requests
```

Než něco nainstaluješ, zkontroluj přesný název a jestli se balíček používá. Útočníci nahrávají škodlivé balíčky se jmény, která se liší o překlep.

!! Přepona

Napiš funkci `prepona(a, b)`, která vrátí délku přepony pravoúhlého trojúhelníku. Použij modul `math`.

? Buď `math.sqrt(a ** 2 + b ** 2)`, nebo rovnou `math.hypot(a, b)`.

```start
def prepona(a, b):
    return a + b
```
```reseni
import math

def prepona(a, b):
    return math.hypot(a, b)
```
```testy
# test: Trojúhelník 3, 4, 5
assert prepona(3, 4) == 5
# test: Trojúhelník 5, 12, 13
assert prepona(5, 12) == 13
# test: Program importuje `math`
assert "import math" in kod or "from math" in kod
```

!! Tři nejčastější

Do `top` ulož seznam tří nejčastějších slov v `text` od nejčastějšího. Použij `Counter` z modulu `collections`.

? `Counter(text.split()).most_common(3)` vrátí dvojice (slovo, počet). Do `top` patří jen slova.

```start
text = "a pes a kočka a pes nebo pes a had nebo nic"
```
```reseni
from collections import Counter

text = "a pes a kočka a pes nebo pes a had nebo nic"
top = [slovo for slovo, pocet in Counter(text.split()).most_common(3)]
print(top)
```
```testy
# test: Nejčastější je „a“, pak „pes“ a „nebo“
assert top == ["a", "pes", "nebo"], f"top je {top}"
# test: Používá Counter
assert "Counter" in kod
```

?? Kdy platí `__name__ == "__main__"`?
* Když se soubor spustí přímo
- Když se soubor importuje
- Vždy
= Při importu je v `__name__` název modulu.

?? Jak po `import math` zavoláš odmocninu z 9?
- `sqrt(9)`
* `math.sqrt(9)`
- `math(sqrt, 9)`
= Jméno funkce je uvnitř modulu, proto tečka. Bez ní by to šlo po `from math import sqrt`.

?? Čím nainstaluješ balíček z PyPI?
- `import balíček`
* `python -m pip install balíček`
- `python install balíček`
= `import` načítá jen to, co už v počítači je.

@ Soubory a chyby

=== python-15-práce-se-soubory 18

Proměnné po skončení programu zmizí. Co má zůstat, zapiš do souboru. Soubor otevřeš funkcí `open()` a režimem řekneš, co s ním chceš dělat:

- `"r"` čtení (výchozí)
- `"w"` zápis, **původní obsah smaže**
- `"a"` přidání na konec

```python
with open("denik.txt", "w", encoding="utf-8") as f:
    f.write("Pondělí: plavání\n")
    f.write("Úterý: volno\n")

with open("denik.txt", encoding="utf-8") as f:
    print(f.read())
```
```vystup
Pondělí: plavání
Úterý: volno

```

Blok `with` soubor po skončení sám zavře, i když uvnitř nastane chyba. `encoding="utf-8"` piš vždy, jinak se na některých počítačích rozbije diakritika.

> Tady na webu program zapisuje do dočasné složky v prohlížeči. Tvoje soubory nevidí.

## Čtení po řádcích

Soubor jde procházet smyčkou řádek po řádku. Nenačítá se přitom celý do paměti, takže to funguje i pro obrovské soubory.

```python
with open("teploty.txt", "w", encoding="utf-8") as f:
    f.write("12\n17\n9\n")

soucet = 0
with open("teploty.txt", encoding="utf-8") as f:
    for radek in f:
        soucet += int(radek.strip())
print(soucet)
```
```vystup
38
```

Každý řádek má na konci `\n`, proto `strip()`.

## CSV

Tabulky se často ukládají jako CSV: řádek na záznam, hodnoty oddělené čárkou nebo středníkem. Modul `csv` si poradí i s uvozovkami. `DictReader` z každého řádku udělá slovník podle hlavičky.

```python
import csv

with open("zaci.csv", "w", encoding="utf-8", newline="") as f:
    zapis = csv.writer(f, delimiter=";")
    zapis.writerow(["jmeno", "body"])
    zapis.writerow(["Eva", 18])

with open("zaci.csv", encoding="utf-8", newline="") as f:
    for zak in csv.DictReader(f, delimiter=";"):
        print(zak["jmeno"], int(zak["body"]) + 1)
```
```vystup
Eva 19
```

Všechno z CSV je text. Čísla si převeď sám.

!! Spočítej řádky s chybou

V souboru `log.txt` je záznam z aplikace. Do proměnné `chyb` spočítej, na kolika řádcích je slovo `ERROR`.

? Otevři soubor přes `with open(...)`, projdi ho smyčkou a testuj `"ERROR" in radek`.

```soubor log.txt
INFO start
ERROR nelze načíst obrázek
INFO uživatel přihlášen
ERROR spojení ztraceno
INFO konec
```
```start
chyb = 0
```
```reseni
chyb = 0
with open("log.txt", encoding="utf-8") as f:
    for radek in f:
        if "ERROR" in radek:
            chyb += 1
print(chyb)
```
```testy
# test: Chybové řádky jsou dva
assert chyb == 2, f"chyb je {chyb}"
# test: Program soubor opravdu čte
assert "open(" in kod
```

!! Výpis z banky

Soubor `ucet.csv` má sloupce `datum;popis;castka`. Do `prijmy` sečti kladné částky a do `vydaje` záporné. Pak zapiš do souboru `souhrn.txt` jediný řádek `Příjmy: 5500, výdaje: -1700`.

? Částky převeď přes `int()`. Na zápis otevři druhý soubor v režimu `"w"`.

```soubor ucet.csv
datum;popis;castka
1.3.;výplata z brigády;5000
2.3.;nákup;-500
5.3.;kino;-200
9.3.;vrácená půjčka;500
12.3.;boty;-1000
```
```start
import csv

prijmy = 0
vydaje = 0
```
```reseni
import csv

prijmy = 0
vydaje = 0
with open("ucet.csv", encoding="utf-8", newline="") as f:
    for r in csv.DictReader(f, delimiter=";"):
        castka = int(r["castka"])
        if castka > 0:
            prijmy += castka
        else:
            vydaje += castka
with open("souhrn.txt", "w", encoding="utf-8") as f:
    f.write(f"Příjmy: {prijmy}, výdaje: {vydaje}")
```
```testy
# test: Příjmy jsou 5500, výdaje -1700
assert (prijmy, vydaje) == (5500, -1700), f"Vyšlo {prijmy} a {vydaje}."
# test: Soubor souhrn.txt má správný text
assert open("souhrn.txt", encoding="utf-8").read().strip() == "Příjmy: 5500, výdaje: -1700"
```

?? Co udělá `open("data.txt", "w")`, když soubor už existuje?
* Smaže jeho obsah
- Přidá text na konec
- Ohlásí chybu
= Pro přidávání je režim `"a"`.

?? Proč otevírat soubory přes `with`?
- Je to rychlejší
* Soubor se vždy sám zavře
- Jinak nejde číst čeština
= Zavře se i tehdy, když uvnitř bloku nastane chyba.

?? Jaký typ mají hodnoty načtené z CSV?
- Podle obsahu `int` nebo `str`
* Vždy `str`
- Vždy `float`
= CSV je obyčejný text. Převod čísel je na tobě.

=== python-16-práce-s-json 15

JSON je textový zápis dat, kterému rozumí skoro všechny jazyky. Používají ho webové služby i konfigurační soubory. Vypadá jako slovníky a seznamy v Pythonu, má jen pár odlišností: `true`, `false`, `null` a vždy dvojité uvozovky.

Modul `json` má čtyři funkce. Ty s písmenem `s` na konci pracují s textem (string), ostatní se souborem.

- `dumps(data)` a `loads(text)`
- `dump(data, soubor)` a `load(soubor)`

```python
import json

hrac = {"jmeno": "Žofie", "level": 7, "premium": True, "klan": None}
text = json.dumps(hrac, ensure_ascii=False)
print(text)

zpet = json.loads(text)
print(zpet["level"] + 1)
```
```vystup
{"jmeno": "Žofie", "level": 7, "premium": true, "klan": null}
8
```

`ensure_ascii=False` nechá diakritiku čitelnou. S `indent=2` bude výsledek přehledně odsazený.

## Odpověď z webové služby

Data ze služeb bývají zanořená. Postupuj po jednom kroku: slovník, klíč, seznam, index.

```python
import json

odpoved = """
{"mesto": "Brno", "predpoved": [
  {"den": "po", "max": 21, "dest": false},
  {"den": "út", "max": 17, "dest": true}
]}
"""
data = json.loads(odpoved)
print(data["predpoved"][0]["max"])
for den in data["predpoved"]:
    if den["dest"]:
        print("Deštník si vezmi v", den["den"])
```
```vystup
21
Deštník si vezmi v út
```

>! JSON neumí všechno. N-tice se uloží jako seznam, číselné klíče slovníku se změní na text a množinu nebo datum uložit nejde vůbec.

Poškozený JSON vyhodí chybu `json.JSONDecodeError` a řekne, na kterém místě text nedává smysl.

!! Nejteplejší den

V proměnné `odpoved` je JSON s předpovědí. Do `den` ulož zkratku dne s nejvyšší teplotou a do `prumer` průměr všech maxim.

? Načti data přes `json.loads()`. Nejteplejší najdeš pomocí `max(dny, key=lambda d: d["max"])`.

```start
import json

odpoved = '{"dny": [{"den": "po", "max": 20}, {"den": "út", "max": 25}, {"den": "st", "max": 18}]}'
```
```reseni
import json

odpoved = '{"dny": [{"den": "po", "max": 20}, {"den": "út", "max": 25}, {"den": "st", "max": 18}]}'
dny = json.loads(odpoved)["dny"]
den = max(dny, key=lambda d: d["max"])["den"]
prumer = sum(d["max"] for d in dny) / len(dny)
print(den, prumer)
```
```testy
# test: Nejteplejší je úterý
assert den == "út", f"den je {den!r}"
# test: Průměr je 21
assert prumer == 21, f"prumer je {prumer}"
```

!! Uložená hra

Napiš funkce `uloz(stav)` a `nacti()`. První uloží slovník do souboru `hra.json`, druhá ho z něj přečte a vrátí. Když soubor neexistuje, `nacti()` vrátí `{"level": 1}`.

? Existenci souboru ověří `os.path.exists("hra.json")`.

```start
import json
import os

def uloz(stav):
    pass

def nacti():
    return {}
```
```reseni
import json
import os

def uloz(stav):
    with open("hra.json", "w", encoding="utf-8") as f:
        json.dump(stav, f, ensure_ascii=False)

def nacti():
    if not os.path.exists("hra.json"):
        return {"level": 1}
    with open("hra.json", encoding="utf-8") as f:
        return json.load(f)
```
```testy
# test: Bez souboru začíná na levelu 1
import os
if os.path.exists("hra.json"): os.remove("hra.json")
assert nacti() == {"level": 1}
# test: Uložený stav se načte zpátky
uloz({"level": 5, "jmeno": "Šárka"})
assert nacti() == {"level": 5, "jmeno": "Šárka"}
```

?? Co udělá `json.loads(text)`?
* Z textu vytvoří data v Pythonu
- Načte soubor
- Z dat vytvoří text
= `loads` čte z textu (load string), `load` ze souboru.

?? Který zápis je platný JSON?
- `{'a': 1}`
* `{"a": 1}`
- `{a: 1}`
= Klíče i texty musí být ve dvojitých uvozovkách.

?? Jak se `None` zapíše do JSON?
- `None`
- `undefined`
* `null`
= A `True` s `False` se změní na `true` a `false`.

=== python-17-výjimky 18

Když Python narazí na problém, vyhodí **výjimku** a program skončí. Hlášku čti od konce: poslední řádek říká, co se stalo, řádky nad ním kde.

Výjimku jde zachytit. Rizikový kód patří do `try`, reakce do `except`.

```python
for vstup in ["8", "nula", "0"]:
    try:
        print(100 / int(vstup))
    except ValueError:
        print(f"'{vstup}' není číslo")
    except ZeroDivisionError:
        print("Nulou dělit nejde")
```
```vystup
12.5
'nula' není číslo
Nulou dělit nejde
```

Chytej jen chyby, které čekáš. Holé `except:` schová i překlepy ve tvém kódu a ty pak budeš hodiny hledat, proč program nic nedělá.

## Časté výjimky

- `ValueError`: správný typ, ale nesmyslná hodnota, `int("abc")`
- `TypeError`: špatný typ, `"a" + 1`
- `KeyError`, `IndexError`: chybějící klíč nebo index
- `FileNotFoundError`: soubor neexistuje

## else a finally

`else` se provede, když žádná výjimka nenastala, `finally` vždy. Hodí se na úklid.

```python
def zkus(text):
    try:
        cislo = int(text)
    except ValueError as chyba:
        print("Chyba:", chyba)
    else:
        print("Načteno", cislo)
    finally:
        print("Hotovo")

zkus("5")
zkus("pět")
```
```vystup
Načteno 5
Hotovo
Chyba: invalid literal for int() with base 10: 'pět'
Hotovo
```

## Vlastní výjimky

Příkazem `raise` výjimku vyhodíš sám. Vlastní typ je třída odvozená od `Exception`.

```python
class MaloPenez(Exception):
    pass

def vyber(zustatek, castka):
    if castka <= 0:
        raise ValueError("Částka musí být kladná")
    if castka > zustatek:
        raise MaloPenez(f"Chybí {castka - zustatek} Kč")
    return zustatek - castka

try:
    vyber(100, 250)
except MaloPenez as e:
    print(e)
```
```vystup
Chybí 150 Kč
```

!! Bezpečné číslo

Napiš funkci `na_cislo(text, nahradni=0)`, která vrátí text převedený na `int`. Když převést nejde, vrátí náhradní hodnotu.

? V bloku `try` vrať `int(text)`, v `except ValueError` vrať `nahradni`.

```start
def na_cislo(text, nahradni=0):
    return int(text)
```
```reseni
def na_cislo(text, nahradni=0):
    try:
        return int(text)
    except ValueError:
        return nahradni
```
```testy
# test: Platné číslo převede
assert na_cislo("42") == 42
# test: Neplatné nahradí nulou
assert na_cislo("abc") == 0
# test: Náhradní hodnotu jde zadat
assert na_cislo("", -1) == -1
```

!! Opakuj při chybě

Napiš funkci `opakuj(akce, pokusu)`. Zavolá `akce()` a vrátí její výsledek. Když akce vyhodí výjimku, zkusí to znovu, nejvýš `pokusu` krát. Selže-li i poslední pokus, výjimku nech projít ven.

? Ve smyčce `for i in range(pokusu)` měj `try: return akce()`. V `except` při posledním pokusu použij samotné `raise`, které chybu pošle dál.

```start
def opakuj(akce, pokusu):
    return akce()
```
```reseni
def opakuj(akce, pokusu):
    for i in range(pokusu):
        try:
            return akce()
        except Exception:
            if i == pokusu - 1:
                raise
```
```testy
# test: Úspěch na třetí pokus
stav = {"n": 0}
def akce():
    stav["n"] += 1
    if stav["n"] < 3: raise ConnectionError("výpadek")
    return "ok"
assert opakuj(akce, 5) == "ok" and stav["n"] == 3
# test: Po vyčerpání pokusů chyba projde ven
stav2 = {"n": 0}
def vzdy_spatne():
    stav2["n"] += 1
    raise ConnectionError("výpadek")
try:
    opakuj(vzdy_spatne, 3)
except ConnectionError:
    pass
else:
    raise AssertionError("Funkce chybu spolkla.")
assert stav2["n"] == 3, f"Pokusů bylo {stav2['n']}."
```

?? Kdy se provede blok `finally`?
- Jen když nastane chyba
- Jen když chyba nenastane
* Vždy
= Proto patří `finally` na úklid, třeba zavření spojení.

?? Která výjimka nastane při `int("ahoj")`?
* `ValueError`
- `TypeError`
- `KeyError`
= Typ je správný (text), ale hodnotu převést nejde.

?? Proč je holé `except:` špatný nápad?
- Je pomalé
* Schová i chyby, o kterých nevíš
- Python ho nepodporuje
= Zachytí všechno včetně překlepů v názvech proměnných.
