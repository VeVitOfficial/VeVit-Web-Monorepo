@ Algoritmy a funkcionální styl

=== python-27-rekurze 16

Rekurzivní funkce volá sama sebe na menší verzi stejné úlohy. Potřebuje dvě části: **základní případ**, který už se dál nevolá, a krok, který úlohu zmenší.

```python
def faktorial(n):
    if n <= 1:
        return 1
    return n * faktorial(n - 1)

print(faktorial(5))
```
```vystup
120
```

Výpočet probíhá takhle: `5 * faktorial(4)` čeká na `4 * faktorial(3)` a tak dál, až `faktorial(1)` vrátí 1 a všechna čekající násobení se dopočítají zpátky.

>! Bez základního případu se funkce volá donekonečna. Python ji zastaví po zhruba tisíci zanořeních chybou `RecursionError`.

## Kde je rekurze přirozená

Hodí se na data, která jsou sama v sobě zanořená: složky ve složkách, komentáře s odpověďmi, stromy.

```python
slozka = {"foto": {"hory.jpg": 5, "léto": {"more.jpg": 7}}, "text.txt": 1}

def velikost(polozka):
    if isinstance(polozka, int):
        return polozka
    return sum(velikost(p) for p in polozka.values())

print(velikost(slozka))
```
```vystup
13
```

Smyčkou by se to psalo těžko, protože předem nevíš, jak hluboko složky jdou.

## Zapamatování výsledků

Naivní rekurzivní Fibonacci počítá tytéž hodnoty pořád dokola. Dekorátor `@cache` si je pamatuje a z minut udělá zlomek vteřiny.

```python
from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))
```
```vystup
23416728348467685
```

!! Součet číslic

Napiš **rekurzivní** funkci `soucet_cislic(n)`. Pro 1234 vrátí 10.

? Poslední číslice je `n % 10`, zbytek čísla `n // 10`. Základní případ: číslo menší než 10.

```start
def soucet_cislic(n):
    return n
```
```reseni
def soucet_cislic(n):
    if n < 10:
        return n
    return n % 10 + soucet_cislic(n // 10)
```
```testy
# test: 1234 dá 10
assert soucet_cislic(1234) == 10
# test: Jednociferné číslo a nula
assert soucet_cislic(7) == 7 and soucet_cislic(0) == 0
# test: Funkce volá sama sebe
assert kod.count("soucet_cislic(") >= 2, "Použij rekurzi."
```

!! Hanojské věže

Přesuň `n` kotoučů z kolíku `z` na kolík `na` s pomocí kolíku `pres`. Najednou smíš přesunout jeden a větší nesmí ležet na menším. Funkce vrátí seznam tahů jako dvojic (odkud, kam).

? Přesuň `n - 1` kotoučů na pomocný kolík, pak největší na cíl a nakonec `n - 1` z pomocného na cíl.

```start
def hanoj(n, z="A", na="C", pres="B"):
    return []
```
```reseni
def hanoj(n, z="A", na="C", pres="B"):
    if n == 0:
        return []
    return hanoj(n - 1, z, pres, na) + [(z, na)] + hanoj(n - 1, pres, na, z)
```
```testy
# test: Jeden kotouč je jeden tah
assert hanoj(1) == [("A", "C")]
# test: Počet tahů je 2^n − 1
assert len(hanoj(3)) == 7 and len(hanoj(6)) == 63
# test: Tahy dodržují pravidla
v = {"A": [4, 3, 2, 1], "B": [], "C": []}
for a, b in hanoj(4):
    k = v[a].pop()
    assert not v[b] or v[b][-1] > k, "Větší kotouč leží na menším."
    v[b].append(k)
assert v["C"] == [4, 3, 2, 1]
```

?? Co je základní případ?
- První volání funkce
* Situace, kterou funkce vyřeší bez dalšího volání sebe
- Nejčastější vstup
= Bez něj by se rekurze nikdy nezastavila.

?? Proč je `fib` bez `@cache` pomalá?
- Sčítání velkých čísel trvá dlouho
* Stejné hodnoty počítá znovu a znovu
- Rekurze v Pythonu je zakázaná
= Počet volání roste exponenciálně. S pamětí se každá hodnota spočítá jednou.

?? Co znamená `RecursionError`?
* Zanoření překročilo povolenou hloubku
- Funkce vrátila špatný typ
- Funkce volá jinou funkci
= Nejčastější příčinou je chybějící nebo nedosažitelný základní případ.

=== python-28-algoritmy-řazení 18

V praxi vždycky použiješ `sorted()`. Vlastní řazení si ale zkus, protože na něm dobře uvidíš, proč na volbě algoritmu záleží.

## Řazení výběrem

Najdi nejmenší prvek a dej ho na začátek. Ve zbytku najdi další nejmenší a tak dál.

```python
def vyberem(s):
    s = s.copy()
    for i in range(len(s)):
        nejmensi = i
        for j in range(i + 1, len(s)):
            if s[j] < s[nejmensi]:
                nejmensi = j
        s[i], s[nejmensi] = s[nejmensi], s[i]
        print(s)
    return s

vyberem([4, 3, 1, 2])
```
```vystup
[1, 3, 4, 2]
[1, 2, 4, 3]
[1, 2, 3, 4]
[1, 2, 3, 4]
```

Dvě vnořené smyčky přes `n` prvků znamenají zhruba `n²` kroků. Desetkrát víc dat trvá stokrát déle.

## Řazení sléváním

Merge sort rozdělí seznam na půlky, každou seřadí (rekurzí) a dvě seřazené půlky slije. Kroků je přibližně `n · log n`.

```python
def slevani(s):
    if len(s) <= 1:
        return s
    stred = len(s) // 2
    a, b = slevani(s[:stred]), slevani(s[stred:])
    vysledek = []
    while a and b:
        vysledek.append(a.pop(0) if a[0] <= b[0] else b.pop(0))
    return vysledek + a + b

print(slevani([5, 2, 4, 1, 3]))
```
```vystup
[1, 2, 3, 4, 5]
```

Pro milion prvků je `n²` bilion kroků, `n · log n` asi dvacet milionů. První běží hodiny, druhé vteřiny.

> `pop(0)` je na dlouhém seznamu pomalé, protože posune všechny zbylé prvky. Tady dává přednost čitelnosti. V ostrém kódu by se místo něj posouvaly dva indexy.

## Řazení v praxi

`sorted()` používá algoritmus Timsort: je rychlý, umí využít už seřazené kusy a je **stabilní**. To znamená, že prvky se stejným klíčem nechá v původním pořadí. Klíčem může být i n-tice.

```python
lide = [("Ota", 17), ("Iva", 15), ("Eva", 17)]
print(sorted(lide, key=lambda x: (-x[1], x[0])))
```
```vystup
[('Eva', 17), ('Ota', 17), ('Iva', 15)]
```

!! Bublinkové řazení

Napiš `bublinkove(s)`: opakovaně procházej seznam a prohazuj sousedy, kteří jsou ve špatném pořadí. Vrať nový seznam, původní neměň a nepoužij `sorted` ani `.sort`.

? Vnější smyčka běží `len(s)` krát, vnitřní porovnává `s[j]` a `s[j + 1]` pro `j` do `len(s) - 1`.

```start
def bublinkove(s):
    s = s.copy()
    return s
```
```reseni
def bublinkove(s):
    s = s.copy()
    for i in range(len(s)):
        for j in range(len(s) - 1 - i):
            if s[j] > s[j + 1]:
                s[j], s[j + 1] = s[j + 1], s[j]
    return s
```
```testy
# test: Seřadí čísla
assert bublinkove([5, 1, 4, 2, 8]) == [1, 2, 4, 5, 8]
# test: Zvládne prázdný seznam i opakování
assert bublinkove([]) == [] and bublinkove([3, 3, 1]) == [1, 3, 3]
# test: Původní seznam se nezměnil
p = [2, 1]; bublinkove(p)
assert p == [2, 1]
# test: Bez hotového řazení
assert "sorted" not in kod and ".sort" not in kod
```

!! Výsledková listina

Seřaď `zavodnici` od nejvíc bodů. Při shodě bodů rozhoduje jméno podle abecedy. Výsledek ulož do `poradi`.

? Klíč může být n-tice: `(-z["body"], z["jmeno"])`.

```start
zavodnici = [
    {"jmeno": "Petr", "body": 8},
    {"jmeno": "Anna", "body": 12},
    {"jmeno": "Karel", "body": 12},
    {"jmeno": "Beáta", "body": 8},
]
```
```reseni
zavodnici = [
    {"jmeno": "Petr", "body": 8},
    {"jmeno": "Anna", "body": 12},
    {"jmeno": "Karel", "body": 12},
    {"jmeno": "Beáta", "body": 8},
]
poradi = sorted(zavodnici, key=lambda z: (-z["body"], z["jmeno"]))
for z in poradi:
    print(z["jmeno"], z["body"])
```
```testy
# test: Pořadí je Anna, Karel, Beáta, Petr
assert [z["jmeno"] for z in poradi] == ["Anna", "Karel", "Beáta", "Petr"], [z["jmeno"] for z in poradi]
```

?? Kolikrát déle poběží algoritmus s `n²` kroky na desetkrát větších datech?
- 10×
- 20×
* 100×
= Deset na druhou je sto.

?? Co znamená, že je řazení stabilní?
* Prvky se stejným klíčem si zachovají pořadí
- Trvá vždy stejně dlouho
- Nemění původní seznam
= Díky tomu jde řadit postupně podle několika kritérií.

?? Který algoritmus dělí seznam na půlky a pak je spojuje?
- Bublinkové řazení
* Merge sort
- Řazení výběrem
= Rozděl a panuj: malé úlohy se řeší snadno a výsledky se slijí.

=== python-29-algoritmy-vyhledávání 16

## Lineární hledání

Když data nejsou nijak uspořádaná, musíš je projít od začátku. V seznamu o milionu prvků to může být milion porovnání. Tohle dělá i `x in seznam`.

## Binární hledání

V **seřazeném** seznamu jde hledat jako ve slovníku na papíře: otevřeš prostředek a podle něj zahodíš polovinu. Milion prvků zvládneš na dvacet kroků.

```python
def binarni(s, hledane):
    od, do = 0, len(s) - 1
    while od <= do:
        stred = (od + do) // 2
        print(f"zkouším index {stred}: {s[stred]}")
        if s[stred] == hledane:
            return stred
        if s[stred] < hledane:
            od = stred + 1
        else:
            do = stred - 1
    return -1

cisla = [2, 5, 8, 12, 16, 23, 38, 56, 72]
print(binarni(cisla, 23))
```
```vystup
zkouším index 4: 16
zkouším index 6: 38
zkouším index 5: 23
5
```

Hotové je v modulu `bisect`. `bisect_left(s, x)` vrátí místo, kam `x` patří.

```python
from bisect import bisect_left, insort

s = [10, 20, 30]
print(bisect_left(s, 20), bisect_left(s, 25))
insort(s, 25)
print(s)
```
```vystup
1 2
[10, 20, 25, 30]
```

## Hašování

Slovník a množina jdou ještě dál. Z klíče spočítají číslo (hash) a to rovnou určí, kde v paměti hledat. Čas skoro nezávisí na počtu prvků.

```python
import time

n = 200_000
seznam = list(range(n))
mnozina = set(seznam)

def zmer(kde):
    t = time.perf_counter()
    for _ in range(50):
        (n - 1) in kde
    return time.perf_counter() - t

print("množina je aspoň 100× rychlejší:", zmer(seznam) > 100 * zmer(mnozina))
```
```vystup
množina je aspoň 100× rychlejší: True
```

> Když ve smyčce mnohokrát ověřuješ `x in seznam`, udělej si ze seznamu nejdřív množinu. Bývá to nejjednodušší zrychlení programu vůbec.

!! Binární hledání

Napiš `najdi(s, x)`, která v seřazeném seznamu najde index prvku `x`, nebo vrátí `-1`. Nesmí projít všechny prvky.

? Drž si meze `od` a `do`. Podle prostředního prvku posuň jednu z nich o jedna za střed.

```start
def najdi(s, x):
    return -1
```
```reseni
def najdi(s, x):
    od, do = 0, len(s) - 1
    while od <= do:
        stred = (od + do) // 2
        if s[stred] == x:
            return stred
        if s[stred] < x:
            od = stred + 1
        else:
            do = stred - 1
    return -1
```
```testy
# test: Najde každý prvek
s = [1, 3, 5, 7, 9, 11]
assert [najdi(s, x) for x in s] == [0, 1, 2, 3, 4, 5]
# test: Chybějící prvek vrátí -1
assert najdi([1, 3, 5, 7], 4) == -1 and najdi([], 1) == -1
# test: Na milion prvků stačí pár kroků
class S(list):
    cteni = 0
    def __getitem__(self, i):
        S.cteni += 1
        return super().__getitem__(i)
velky = S(range(1_000_000))
assert najdi(velky, 765_432) == 765_432 and S.cteni < 100, f"Přečetl jsi {S.cteni} prvků."
```

!! Našeptávač

Napiš `naseptej(slova, zacatek)`. Seznam `slova` je seřazený podle abecedy. Funkce vrátí nejvýš tři slova, která začínají na `zacatek`.

? `bisect_left(slova, zacatek)` vrátí index prvního slova, které může vyhovovat. Od něj zkontroluj tři slova přes `startswith`.

```start
from bisect import bisect_left

def naseptej(slova, zacatek):
    return []
```
```reseni
from bisect import bisect_left

def naseptej(slova, zacatek):
    i = bisect_left(slova, zacatek)
    return [s for s in slova[i:i + 3] if s.startswith(zacatek)]
```
```testy
# test: Najde slova na „pro“
sl = ["noc", "pes", "program", "projekt", "prosba", "prozatim", "zima"]
assert naseptej(sl, "pro") == ["program", "projekt", "prosba"]
# test: Neznámý začátek vrátí prázdný seznam
assert naseptej(["noc", "pes"], "x") == []
# test: Méně než tři výsledky
assert naseptej(["noc", "pes", "zima"], "pe") == ["pes"]
```

?? Co je podmínkou binárního hledání?
* Data musí být seřazená
- Data musí být čísla
- Prvků musí být sudý počet
= Jen v seřazených datech jde podle prostředku zahodit polovinu.

?? Kolik kroků zhruba potřebuje binární hledání v miliardě prvků?
- Miliardu
- Tisíc
* Třicet
= Miliardu jde rozpůlit asi třicetkrát (2³⁰ je zhruba miliarda).

?? Proč je `x in mnozina` rychlé?
- Množina je seřazená
* Umístění prvku se spočítá z jeho hashe
- Množina je vždy malá
= Python se podívá rovnou na správné místo a nic neprochází.

=== python-30-datové-struktury 18

Datová struktura určuje, které operace budou rychlé. Vedle seznamu a slovníku se vyplatí znát tři další.

## Zásobník

Poslední dovnitř, první ven, jako štos talířů. Stojí na něm tlačítko Zpět i volání funkcí. V Pythonu stačí seznam a metody `append()` a `pop()`.

```python
historie = []
for stranka in ["úvod", "články", "detail"]:
    historie.append(stranka)
historie.pop()
print("po kliknutí na Zpět:", historie[-1])
```
```vystup
po kliknutí na Zpět: články
```

## Fronta

První dovnitř, první ven, jako u pokladny. Na seznamu by `pop(0)` musel posunout všechny prvky, proto je tu `deque`, který je rychlý na obou koncích.

```python
from collections import deque

fronta = deque(["Eva", "Jan"])
fronta.append("Ota")
print(fronta.popleft(), "je na řadě, čekají", list(fronta))

posledni = deque(maxlen=3)
for x in range(6):
    posledni.append(x)
print(posledni)
```
```vystup
Eva je na řadě, čekají ['Jan', 'Ota']
deque([3, 4, 5], maxlen=3)
```

S `maxlen` si pamatuje jen poslední prvky a staré sám zahazuje.

## Spojový seznam

Každý uzel drží hodnotu a odkaz na další. Vložení na začátek je okamžité, ale na desátý prvek musíš dojít přes devět předchozích.

```python
class Uzel:
    def __init__(self, hodnota, dalsi=None):
        self.hodnota = hodnota
        self.dalsi = dalsi

hlava = Uzel("a", Uzel("b", Uzel("c")))
hlava = Uzel("nový", hlava)

uzel = hlava
while uzel:
    print(uzel.hodnota, end=" → ")
    uzel = uzel.dalsi
print("konec")
```
```vystup
nový → a → b → c → konec
```

V Pythonu ho sám psát nebudeš, ale na stejném principu stojí stromy a grafy.

!! Zpět a znovu

Napiš třídu `Editor` s atributem `text` (na začátku `""`). `napis(kus)` přidá text na konec, `zpet()` vrátí poslední změnu, `znovu()` ji zase provede. Když není co vracet, nic se nestane. Nové psaní zapomene, co šlo provést znovu.

? Použij dva zásobníky, `minulost` a `budoucnost`, a ukládej do nich celé texty.

```start
class Editor:
    def __init__(self):
        self.text = ""
```
```reseni
class Editor:
    def __init__(self):
        self.text = ""
        self.minulost = []
        self.budoucnost = []

    def napis(self, kus):
        self.minulost.append(self.text)
        self.budoucnost.clear()
        self.text += kus

    def zpet(self):
        if self.minulost:
            self.budoucnost.append(self.text)
            self.text = self.minulost.pop()

    def znovu(self):
        if self.budoucnost:
            self.minulost.append(self.text)
            self.text = self.budoucnost.pop()
```
```testy
# test: Zpět vrátí poslední změnu
e = Editor(); e.napis("Ahoj"); e.napis(" světe"); e.zpet()
assert e.text == "Ahoj"
# test: Znovu ji provede
e = Editor(); e.napis("a"); e.napis("b"); e.zpet(); e.zpet(); e.znovu(); e.znovu()
assert e.text == "ab"
# test: Na prázdné historii se nic nestane
e = Editor(); e.zpet(); e.znovu()
assert e.text == ""
# test: Nové psaní smaže budoucnost
e = Editor(); e.napis("a"); e.zpet(); e.napis("x"); e.znovu()
assert e.text == "x"
```

!! Správné závorky

Napiš `zavorky_ok(text)`, která vrátí `True`, když jsou závorky `()`, `[]` a `{}` správně spárované a nekříží se.

? Otevírací dej na zásobník. U zavírací musí být nahoře její protějšek. Na konci musí být zásobník prázdný.

```start
def zavorky_ok(text):
    return True
```
```reseni
def zavorky_ok(text):
    pary = {")": "(", "]": "[", "}": "{"}
    zasobnik = []
    for z in text:
        if z in "([{":
            zasobnik.append(z)
        elif z in pary:
            if not zasobnik or zasobnik.pop() != pary[z]:
                return False
    return not zasobnik
```
```testy
# test: Správné závorky
assert zavorky_ok("a(b[c]{d})") and zavorky_ok("")
# test: Křížení a špatné pořadí
assert not zavorky_ok("([)]") and not zavorky_ok(")(")
# test: Neuzavřená závorka
assert not zavorky_ok("((")
```

?? Která struktura se hodí na tlačítko Zpět?
* Zásobník
- Fronta
- Množina
= Vracíš se k tomu, co bylo naposled.

?? Proč na frontu nepoužít `seznam.pop(0)`?
- Nefunguje na prázdném seznamu
* Musí posunout všechny zbylé prvky
- Vrací poslední prvek
= `deque.popleft()` to zvládne okamžitě, ať je fronta jakkoli dlouhá.

?? Co je slabinou spojového seznamu?
- Vložení na začátek
* Přístup k prvku uprostřed
- Nemůže obsahovat texty
= K prvku se musíš prokousat od začátku přes všechny předchozí.

=== python-31-list-comprehensions 14

Vytvořit seznam z jiného seznamu je tak běžné, že na to má Python zkrácený zápis.

```python
cisla = [1, 2, 3, 4]

mocniny = []
for c in cisla:
    mocniny.append(c * c)

totez = [c * c for c in cisla]
print(mocniny == totez, totez)
```
```vystup
True [1, 4, 9, 16]
```

Čti ho takhle: „`c * c` pro každé `c` v `cisla`“.

## S podmínkou

Podmínka na konci **vybírá** prvky. Podmínka na začátku s `else` určuje **hodnotu** a prvků zůstane stejně.

```python
cisla = [1, 2, 3, 4, 5, 6]
print([c for c in cisla if c % 2 == 0])
print(["sudé" if c % 2 == 0 else "liché" for c in cisla[:3]])
```
```vystup
[2, 4, 6]
['liché', 'sudé', 'liché']
```

## Víc smyček

Smyčky se píšou ve stejném pořadí, jako by byly vnořené pod sebou.

```python
print([a + b for a in "AB" for b in "12"])

tabulka = [[1, 2, 3], [4, 5, 6]]
print([x for radek in tabulka for x in radek])
print([[radek[i] for radek in tabulka] for i in range(3)])
```
```vystup
['A1', 'A2', 'B1', 'B2']
[1, 2, 3, 4, 5, 6]
[[1, 4], [2, 5], [3, 6]]
```

>! Zkrácený zápis má být čitelnější než smyčka. Když se nevejde na řádek nebo má dvě podmínky a tři smyčky, napiš obyčejnou smyčku.

!! Čtyři jednořádkové

Doplň čtyři seznamy pomocí list comprehension:

`velka`: slova velkými písmeny
`dlouha`: slova delší než 4 znaky
`delky`: délky všech slov
`prvni`: první písmena slov, která začínají samohláskou `a`, `e`, `i`, `o` nebo `u`

? Vzor je `[co for s in slova if podmínka]`. Samohlásku ověříš přes `s[0] in "aeiou"`.

```start
slova = ["auto", "program", "ulice", "pes"]
velka = []
dlouha = []
delky = []
prvni = []
```
```reseni
slova = ["auto", "program", "ulice", "pes"]
velka = [s.upper() for s in slova]
dlouha = [s for s in slova if len(s) > 4]
delky = [len(s) for s in slova]
prvni = [s[0] for s in slova if s[0] in "aeiou"]
```
```testy
# test: `velka`
assert velka == ["AUTO", "PROGRAM", "ULICE", "PES"]
# test: `dlouha`
assert dlouha == ["program", "ulice"]
# test: `delky`
assert delky == [4, 7, 5, 3]
# test: `prvni`
assert prvni == ["a", "u"]
# test: Bez metody append
assert "append" not in kod
```

!! Šachovnice

Do `sachovnice` vytvoř seznam osmi řádků, každý o osmi znacích. Střídají se v nich `#` a `.`, levý horní roh je `#`.

? Znak na řádku `r` a sloupci `s` je `"#"`, když `(r + s) % 2 == 0`. Řádek slož přes `"".join(...)`.

```start
sachovnice = []
```
```reseni
sachovnice = ["".join("#" if (r + s) % 2 == 0 else "." for s in range(8)) for r in range(8)]
print("\n".join(sachovnice))
```
```testy
# test: Osm řádků po osmi znacích
assert len(sachovnice) == 8 and all(len(r) == 8 for r in sachovnice)
# test: Barvy se střídají
assert sachovnice[0] == "#.#.#.#." and sachovnice[1] == ".#.#.#.#" and sachovnice[7] == ".#.#.#.#"
```

?? Co je `[x * 2 for x in [1, 2, 3] if x > 1]`?
- `[2, 4, 6]`
* `[4, 6]`
- `[2, 3]`
= Nejdřív se vyberou prvky větší než 1, pak se vynásobí.

?? Kam patří `if` s `else`?
* Před `for`
- Za `for` na konec
- Do závorek za seznam
= `[a if podmínka else b for x in s]`. Na konci stojí jen podmínka výběru bez `else`.

?? Kdy je lepší obyčejná smyčka?
- Vždy, je rychlejší
* Když je zápis dlouhý nebo má vedlejší efekty
- Když seznam obsahuje texty
= Comprehension je na vytvoření seznamu, ne na vypisování nebo složitou logiku.

=== python-32-dictset-comprehensions 12

Stejný zkrácený zápis funguje i pro slovníky a množiny. Stačí složené závorky.

```python
slova = ["pes", "kočka", "pes", "had"]
print({s: len(s) for s in slova})
print(sorted({len(s) for s in slova}))
```
```vystup
{'pes': 3, 'kočka': 5, 'had': 3}
[3, 5]
```

S dvojtečkou vznikne slovník, bez ní množina. Opakující se klíč přepíše předchozí hodnotu.

## Praktické vzory

```python
ceny = {"kafe": 45, "čaj": 35, "limo": 40}

# výběr
print({k: v for k, v in ceny.items() if v <= 40})
# úprava hodnot
print({k: round(v * 1.1) for k, v in ceny.items()})
# prohození klíče a hodnoty
print({v: k for k, v in ceny.items()})
# ze dvou seznamů
print(dict(zip(["a", "b"], [1, 2])))
```
```vystup
{'čaj': 35, 'limo': 40}
{'kafe': 50, 'čaj': 38, 'limo': 44}
{45: 'kafe', 35: 'čaj', 40: 'limo'}
{'a': 1, 'b': 2}
```

Velmi častý je **index podle klíče**. Ze seznamu objektů uděláš slovník, ve kterém se hledá okamžitě.

```python
uzivatele = [{"id": 7, "jmeno": "Eva"}, {"id": 9, "jmeno": "Jan"}]
podle_id = {u["id"]: u for u in uzivatele}
print(podle_id[9]["jmeno"])
```
```vystup
Jan
```

>! Při prohazování klíčů a hodnot se ztratí záznamy, které mají stejnou hodnotu. Zůstane jen poslední.

!! Rozbor textu

Z textu `veta` vytvoř:

`delky`: slovník slovo a jeho délka
`cetnost`: slovník písmeno a počet jeho výskytů, bez mezer
`spolecna`: množinu písmen, která jsou ve `veta` i v `druha`, bez mezer

? Četnost: `{z: veta.count(z) for z in set(veta) if z != " "}`. Společná písmena: procházej `set(veta)` a testuj `z in druha`.

```start
veta = "ema mele maso"
druha = "sova"
```
```reseni
veta = "ema mele maso"
druha = "sova"
delky = {s: len(s) for s in veta.split()}
cetnost = {z: veta.count(z) for z in set(veta) if z != " "}
spolecna = {z for z in set(veta) if z != " " and z in druha}
print(delky, cetnost, spolecna)
```
```testy
# test: `delky`
assert delky == {"ema": 3, "mele": 4, "maso": 4}
# test: `cetnost`
assert cetnost == {"e": 3, "m": 3, "a": 2, "l": 1, "s": 1, "o": 1}, cetnost
# test: `spolecna`
assert spolecna == {"s", "o", "a"}, spolecna
```

!! Index produktů

Ze seznamu `produkty` vytvoř slovník `sklad`, kde klíč je kód a hodnota počet kusů. Vynech produkty, které na skladě nejsou.

? `{p["kod"]: p["ks"] for p in produkty if ...}`

```start
produkty = [{"kod": "A1", "ks": 5}, {"kod": "B2", "ks": 0}, {"kod": "C3", "ks": 12}]
```
```reseni
produkty = [{"kod": "A1", "ks": 5}, {"kod": "B2", "ks": 0}, {"kod": "C3", "ks": 12}]
sklad = {p["kod"]: p["ks"] for p in produkty if p["ks"] > 0}
print(sklad)
```
```testy
# test: Ve skladu jsou A1 a C3
assert sklad == {"A1": 5, "C3": 12}, sklad
```

?? Čím se liší `{x for x in s}` a `{x: 1 for x in s}`?
* První je množina, druhé slovník
- Ničím
- První je slovník, druhé množina
= Rozhoduje dvojtečka mezi klíčem a hodnotou.

?? Co je `{len(s) for s in ["a", "b", "cc"]}`?
- `{1, 1, 2}`
* `{1, 2}`
- `[1, 1, 2]`
= Množina nedrží duplicity.

?? Co se stane, když v dict comprehension vyjde stejný klíč dvakrát?
- Nastane chyba
* Zůstane poslední hodnota
- Zůstanou obě
= Je to stejné, jako kdybys do slovníku zapsal dvakrát pod tentýž klíč.

=== python-33-map-filter-reduce 14

Funkcionální styl skládá zpracování dat z malých funkcí. Tři základní stavební kameny potkáš skoro v každém jazyce:

- `map(f, data)` použije funkci na každý prvek
- `filter(f, data)` nechá jen prvky, pro které funkce vrátí pravdu
- `reduce(f, data)` všechny prvky postupně složí do jednoho

```python
from functools import reduce

ceny = ["120", "80", "300"]
cisla = list(map(int, ceny))
drahe = list(filter(lambda c: c >= 100, cisla))
soucin = reduce(lambda a, b: a * b, [1, 2, 3, 4])
print(cisla, drahe, soucin)
```
```vystup
[120, 80, 300] [120, 300] 24
```

`map` a `filter` vracejí iterátor, který počítá, až když je potřeba. Proto ten `list()`.

## Co použít v Pythonu

Zápis s comprehension bývá čitelnější, protože se obejde bez lambdy. `map` je hezký, když funkci už máš: `map(int, casti)`.

```python
cisla = [120, 80, 300]
print([c for c in cisla if c >= 100])
print(sum(cisla), max(cisla), all(c > 0 for c in cisla))
```
```vystup
[120, 300]
500 300 True
```

`reduce` v Pythonu potřebuješ zřídka. Nejčastější skládání mají vlastní funkce: `sum`, `max`, `min`, `any`, `all`, `"".join`.

## Zpracování po krocích

Generátory jde řetězit za sebe. Data protékají po jednom a nikde se neskládá celý seznam.

```python
radky = ["GET /uvod 200", "GET /tajne 404", "POST /login 500", "chybný řádek"]

rozdelene = (r.split() for r in radky)
platne = (c for c in rozdelene if len(c) == 3)
chyby = (cesta for metoda, cesta, kod in platne if int(kod) >= 400)
print(list(chyby))
```
```vystup
['/tajne', '/login']
```

> Funkce, která jen z vstupu spočítá výstup a nic kolem nemění, se nazývá **čistá**. Snadno se testuje a skládá.

!! Statistika logu

Řádky logu mají tvar `metoda cesta kód čas`. Řádky s jiným počtem částí ignoruj. Do `prumerny_cas` spočítej průměrný čas úspěšných požadavků (kód 200) a do `chybne_cesty` seřazený seznam cest s kódem 400 a víc, každou jednou.

? Nejdřív si vytvoř seznam platných řádků rozdělených přes `split()`. Čas i kód převeď na `int`.

```start
log = [
    "GET /uvod 200 30",
    "GET /foto 404 5",
    "???",
    "POST /login 200 90",
    "GET /foto 404 7",
    "GET /api 500 120",
]
```
```reseni
log = [
    "GET /uvod 200 30",
    "GET /foto 404 5",
    "???",
    "POST /login 200 90",
    "GET /foto 404 7",
    "GET /api 500 120",
]
platne = [r.split() for r in log if len(r.split()) == 4]
casy = [int(cas) for _, _, kod_, cas in platne if kod_ == "200"]
prumerny_cas = sum(casy) / len(casy)
chybne_cesty = sorted({cesta for _, cesta, kod_, _ in platne if int(kod_) >= 400})
print(prumerny_cas, chybne_cesty)
```
```testy
# test: Průměrný čas je 60
assert prumerny_cas == 60, f"prumerny_cas je {prumerny_cas}"
# test: Chybné cesty jsou /api a /foto
assert chybne_cesty == ["/api", "/foto"], chybne_cesty
```

!! Skládání funkcí

Napiš funkci `sloz(*funkce)`, která vrátí novou funkci. Ta svůj argument prožene všemi funkcemi zleva doprava.

? Uvnitř vrácené funkce projdi `funkce` smyčkou: `x = f(x)`. Jde to i přes `reduce`.

```start
def sloz(*funkce):
    return lambda x: x
```
```reseni
def sloz(*funkce):
    def vysledna(x):
        for f in funkce:
            x = f(x)
        return x
    return vysledna
```
```testy
# test: Nejdřív ořízne, pak převede na velká písmena
assert sloz(str.strip, str.upper)("  ahoj ") == "AHOJ"
# test: Pořadí je zleva doprava
assert sloz(lambda x: x + 1, lambda x: x * 10)(2) == 30
# test: Bez funkcí vrátí vstup
assert sloz()(5) == 5
```

?? Co vrátí `map(str, [1, 2])`?
- `["1", "2"]`
* Iterátor, seznam z něj udělá `list()`
- `"12"`
= Od Pythonu 3 se hodnoty počítají až při čtení.

?? Co dělá `filter`?
- Změní každý prvek
* Nechá prvky, které splní podmínku
- Seřadí prvky
= Hodnoty prvků nemění, jen vybírá.

?? Čím nahradíš `reduce(lambda a, b: a + b, cisla)`?
* `sum(cisla)`
- `len(cisla)`
- `max(cisla)`
= Sčítání je tak běžné, že má vlastní funkci.
