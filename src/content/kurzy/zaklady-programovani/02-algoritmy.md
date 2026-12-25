@ Algoritmy

=== zaklady-08-vyhledávání 16

Hledat umíš dvěma způsoby. Klíče v bytě hledáš místo po místě. Slovo v papírovém slovníku najdeš tak, že ho otevřeš uprostřed a pak už řešíš jen jednu polovinu.

## Lineární vyhledávání

Projde prvky jeden po druhém. Funguje vždy, ale na milionu prvků může udělat milion porovnání.

```python
def linearni(pole, hledane):
    for i in range(len(pole)):
        if pole[i] == hledane:
            return i
    return -1

print(linearni([7, 3, 9, 4], 9))
print(linearni([7, 3, 9, 4], 5))
```
```vystup
2
-1
```

Hodnota `-1` je domluvené znamení „nenalezeno“. Index -1 jinak nedává smysl.

## Binární vyhledávání

Podívá se doprostřed a podle toho zahodí polovinu. Vyžaduje **seřazená** data.

```python
def binarni(pole, hledane):
    od, do, kroku = 0, len(pole) - 1, 0
    while od <= do:
        kroku = kroku + 1
        stred = (od + do) // 2
        if pole[stred] == hledane:
            return stred, kroku
        if pole[stred] < hledane:
            od = stred + 1
        else:
            do = stred - 1
    return -1, kroku

cisla = list(range(1_000_000))
print(binarni(cisla, 765_432))
```
```vystup
(765432, 17)
```

Milion prvků a zhruba dvacet kroků. Pokaždé totiž zbude jen polovina: milion, 500 tisíc, 250 tisíc a tak dál.

## Co vybrat

- Hledáš jednou v neseřazených datech: lineárně. Řazení by trvalo déle než samotné hledání.
- Hledáš mnohokrát: data jednou seřaď a hledej binárně, nebo použij hash tabulku z pozdější lekce.

!! Poslední výskyt

Napiš `posledni(pole, hledane)`, která vrátí index **posledního** výskytu, nebo `-1`.

? Projdi celé pole a index si při každé shodě přepiš. Vrať ho až po smyčce.

```start
def posledni(pole, hledane):
    return -1
```
```reseni
def posledni(pole, hledane):
    nalezeno = -1
    for i in range(len(pole)):
        if pole[i] == hledane:
            nalezeno = i
    return nalezeno
```
```testy
# test: Najde poslední ze tří výskytů
assert posledni([4, 1, 4, 2, 4, 3], 4) == 4
# test: Jediný výskyt na začátku
assert posledni([9, 1, 2], 9) == 0
# test: Chybějící prvek a prázdné pole
assert posledni([1, 2], 7) == -1 and posledni([], 1) == -1
```

!! Uhodni číslo

Funkce `mensi(x)` prozradí, jestli je tajné číslo menší než `x`. Dopiš `uhodni(maximum, mensi)`, která najde tajné číslo od 1 do `maximum`. Na číslo do milionu smíš použít nejvýš 25 dotazů.

? Drž meze `od` a `do`. Zeptej se na `stred = (od + do + 1) // 2`. Když je tajné menší, nastav `do = stred - 1`, jinak `od = stred`.

```start
def uhodni(maximum, mensi):
    return 1
```
```reseni
def uhodni(maximum, mensi):
    od, do = 1, maximum
    while od < do:
        stred = (od + do + 1) // 2
        if mensi(stred):
            do = stred - 1
        else:
            od = stred
    return od
```
```testy
# test: Najde čísla od 1 do 100
for t in range(1, 101):
    v = uhodni(100, lambda x: t < x)
    assert v == t, f"Místo {t} vrátila {v}."
# test: Do milionu stačí 25 dotazů
for t in [1, 1_000_000, 654_321]:
    n = [0]
    def dotaz(x):
        n[0] += 1
        assert n[0] <= 25, "Příliš mnoho dotazů."
        return t < x
    assert uhodni(1_000_000, dotaz) == t
```

?? Co binární vyhledávání potřebuje?
* Seřazená data
- Pole plné čísel
- Méně než tisíc prvků
= Jinak by nevědělo, kterou polovinu zahodit.

?? Kolik kroků zhruba stojí binární hledání mezi 1000 prvky?
- 500
- 100
* 10
= Tisíc jde rozpůlit asi desetkrát.

?? Kdy je lepší lineární hledání?
- Vždy u velkých dat
* Když hledáš jednou v neseřazených datech
- Nikdy
= Seřadit data stojí víc než je jednou projít.

=== zaklady-09-řazení 18

Seřazená data se lépe čtou i prohledávají. V praxi použiješ hotové řazení, ale na jednoduchých algoritmech se naučíš přemýšlet o krocích.

## Bubble sort

Porovná sousedy a špatně stojící dvojici prohodí. Největší prvek „probublá“ na konec. Pak se kolo opakuje.

```python
def bubble(p):
    p = p[:]                      # kopie
    for kolo in range(len(p) - 1):
        for i in range(len(p) - 1 - kolo):
            if p[i] > p[i + 1]:
                p[i], p[i + 1] = p[i + 1], p[i]
        print("po kole", kolo + 1, p)
    return p

bubble([5, 3, 8, 1])
```
```vystup
po kole 1 [3, 5, 1, 8]
po kole 2 [3, 1, 5, 8]
po kole 3 [1, 3, 5, 8]
```

## Selection sort

Najde nejmenší prvek a dá ho na první místo, pak nejmenší ze zbytku na druhé a tak dál. Prohazuje málo, ale porovnává pořád stejně, i když je pole už seřazené.

## Insertion sort

Tak si řadíš karty v ruce. Vezmeš další kartu a zasuneš ji mezi už seřazené.

```python
def insertion(p):
    p = p[:]
    for i in range(1, len(p)):
        karta = p[i]
        j = i - 1
        while j >= 0 and p[j] > karta:
            p[j + 1] = p[j]
            j = j - 1
        p[j + 1] = karta
        print(p[:i + 1], p[i + 1:])
    return p

insertion([5, 3, 8, 1])
```
```vystup
[3, 5] [8, 1]
[3, 5, 8] [1]
[1, 3, 5, 8] []
```

Vlevo je vždy seřazená část, vpravo zbytek. Na skoro seřazených datech je insertion sort velmi rychlý, a proto ho používají i profesionální řadicí algoritmy na malé úseky.

## Jak jsou na tom

Všechny tři dělají v nejhorším případě zhruba `n²` kroků. Hotové řazení v jazycích potřebuje jen asi `n · log n`. Rozdíl uvidíš v další lekci.

!! Selection sort

Napiš `vyber(pole)`, která seřadí pole výběrem nejmenšího a vrátí nový seznam. Nepoužij `sort`, `sorted` ani `min`.

? Pro každé `i` najdi index nejmenšího prvku od `i` do konce a prohoď ho s prvkem na místě `i`.

```start
def vyber(pole):
    p = pole[:]
    return p
```
```reseni
def vyber(pole):
    p = pole[:]
    for i in range(len(p)):
        nejmensi = i
        for j in range(i + 1, len(p)):
            if p[j] < p[nejmensi]:
                nejmensi = j
        p[i], p[nejmensi] = p[nejmensi], p[i]
    return p
```
```testy
# test: Seřadí čísla
assert vyber([5, 3, 8, 1]) == [1, 3, 5, 8]
# test: Zvládne opakování, záporná čísla i prázdné pole
assert vyber([2, -1, 2, 0]) == [-1, 0, 2, 2] and vyber([]) == []
# test: Původní pole nezmění
p = [2, 1]; vyber(p); assert p == [2, 1]
# test: Bez hotových nástrojů
assert "sort" not in kod and "min(" not in kod
```

!! Je seřazeno?

Napiš `je_serazeno(pole)`, která vrátí `True`, když jsou prvky od nejmenšího po největší. Stejné sousední prvky nevadí.

? Projdi sousední dvojice. Jakmile je levý větší než pravý, vrať `False`. `True` vrať až po smyčce.

```start
def je_serazeno(pole):
    return True
```
```reseni
def je_serazeno(pole):
    for i in range(len(pole) - 1):
        if pole[i] > pole[i + 1]:
            return False
    return True
```
```testy
# test: Pozná seřazené pole
assert je_serazeno([1, 2, 2, 5]) and je_serazeno([]) and je_serazeno([7])
# test: Pozná neseřazené pole
assert not je_serazeno([1, 3, 2]) and not je_serazeno([2, 1])
# test: Chyba na začátku i na konci
assert not je_serazeno([9, 1, 2, 3]) and not je_serazeno([1, 2, 3, 0])
```

?? Co se stane po prvním kole bubble sortu?
- Pole je seřazené
* Největší prvek je na konci
- Nejmenší prvek je na začátku
= Při každém porovnání se větší z dvojice posune doprava.

?? Který algoritmus připomíná řazení karet v ruce?
- Selection sort
- Bubble sort
* Insertion sort
= Novou kartu zasouváš mezi seřazené.

?? Co použiješ v běžném programu?
* Hotové řazení jazyka
- Vlastní bubble sort
- Ruční seřazení dat
= Je rychlejší a otestované. Vlastní algoritmy jsou tu na učení.

=== zaklady-10-složitost-algoritmů 18

„Trvá to vteřinu“ o algoritmu moc neřekne, záleží na počítači. Zajímavější je, **jak čas roste**, když přibývá dat. To popisuje zápis velké O.

## Základní třídy

- **O(1)** konstantní: na velikosti nezáleží. Čtení `pole[5]`.
- **O(log n)** logaritmická: dvojnásobek dat přidá jeden krok. Binární hledání.
- **O(n)** lineární: dvojnásobek dat, dvojnásobek času. Průchod polem.
- **O(n log n)**: dobré řazení.
- **O(n²)** kvadratická: dvojnásobek dat, čtyřnásobek času. Smyčka ve smyčce.
- **O(2ⁿ)** exponenciální: každý další prvek čas zdvojnásobí. Zkoušení všech kombinací.

```python
import math

print("n", "log n", "n log n", "n²")
for n in [10, 1000, 1_000_000]:
    print(n, round(math.log2(n)), round(n * math.log2(n)), n * n)
```
```vystup
n log n n log n n²
10 3 33 100
1000 10 9966 1000000
1000000 20 19931569 1000000000000
```

Počítač zvládne řádově stovky milionů jednoduchých kroků za vteřinu. Na milion prvků tedy O(n log n) stačí zlomek vteřiny, O(n²) hodiny.

## Jak složitost určit

1. Najdi smyčky. Jedna přes data je O(n), dvě vnořené O(n²).
2. Smyčky za sebou se sčítají a počítá se nejhorší z nich.
3. Konstanty se zanedbají: O(2n) je O(n).

Počítá se obvykle **nejhorší případ**. Lineární hledání může mít štěstí hned napoprvé, ale spoléhat na to nejde.

>! Pozor na skryté smyčky. `x in seznam` nebo `seznam.insert(0, x)` vypadají jako jeden krok, ale projdou celý seznam.

## Čas za paměť

Stejně se měří i paměť. Rychlejší řešení často potřebuje víc místa. Hledání duplicit to ukazuje hezky:

```python
def pomalu(p):                  # čas O(n²), paměť O(1)
    for i in range(len(p)):
        for j in range(i + 1, len(p)):
            if p[i] == p[j]:
                return True
    return False

def rychle(p):                  # čas O(n), paměť O(n)
    videne = set()
    for x in p:
        if x in videne:
            return True
        videne.add(x)
    return False

print(pomalu([1, 2, 3, 2]), rychle([1, 2, 3, 2]))
```
```vystup
True True
```

!! Zrychli hledání dvojice

Funkce `dvojice(pole, soucet)` zjišťuje, jestli jdou v poli najít dva prvky s daným součtem. Teď je O(n²). Přepiš ji na O(n) pomocí množiny už viděných čísel.

? Pro každé `x` se zeptej, jestli je `soucet - x` mezi viděnými. Teprve pak `x` přidej.

```start
def dvojice(pole, soucet):
    for i in range(len(pole)):
        for j in range(i + 1, len(pole)):
            if pole[i] + pole[j] == soucet:
                return True
    return False
```
```reseni
def dvojice(pole, soucet):
    videne = set()
    for x in pole:
        if soucet - x in videne:
            return True
        videne.add(x)
    return False
```
```testy
# test: Výsledky zůstaly správné
assert dvojice([1, 4, 6, 9], 10) and not dvojice([1, 4, 7], 10)
# test: Jeden prvek se nepočítá dvakrát
assert not dvojice([5, 1], 10) and dvojice([5, 5], 10)
# test: Zvládne 200 000 prvků
assert kod.count("for ") == 1, "Stačí jedna smyčka."
import time
t = time.perf_counter()
assert not dvojice(list(range(200_000)), -1)
assert time.perf_counter() - t < 2, "Je to pořád pomalé."
```

!! Počítej kroky

Napiš `kroky(n)`, která vrátí, kolikrát jde číslo `n` celočíselně půlit, než z něj zbude 1. To je přesně počet kroků algoritmu O(log n).

? `while n > 1:` a uvnitř `n = n // 2`.

```start
def kroky(n):
    return n
```
```reseni
def kroky(n):
    pocet = 0
    while n > 1:
        n = n // 2
        pocet = pocet + 1
    return pocet
```
```testy
# test: 8 jde půlit třikrát
assert kroky(8) == 3, f"Vyšlo {kroky(8)}."
# test: 1 nejde půlit vůbec
assert kroky(1) == 0
# test: Milion stačí půlit 19×
assert kroky(1_000_000) == 19
```

?? Jakou složitost mají dvě vnořené smyčky přes stejná data?
- O(n)
- O(2n)
* O(n²)
= Pro každý z n prvků proběhne dalších n kroků.

?? Data se zdesetinásobí. Kolikrát déle poběží algoritmus O(n)?
* 10×
- 100×
- Stejně dlouho
= Lineární algoritmus roste stejně jako data.

?? Který zápis popisuje nejrychleji rostoucí čas?
- O(n log n)
- O(n²)
* O(2ⁿ)
= Exponenciální algoritmy jsou nepoužitelné už pro desítky prvků.

@ Datové struktury

=== zaklady-11-zásobník-stack 14

Zásobník je štos talířů. Nový položíš nahoru a nahoře také bereš. Zkratka **LIFO** znamená last in, first out: poslední dovnitř, první ven.

Má jen pár operací a všechny jsou O(1):

- **push** přidá navrch
- **pop** odebere z vrchu
- **peek** se podívá na vrchní prvek

V Pythonu poslouží obyčejný seznam:

```python
zasobnik = []
zasobnik.append("a")     # push
zasobnik.append("b")
zasobnik.append("c")
print(zasobnik[-1])      # peek
print(zasobnik.pop())    # pop
print(zasobnik)
```
```vystup
c
c
['a', 'b']
```

## Kde se používá

- **Zpět** v editoru nebo prohlížeči
- **volání funkcí**: když funkce zavolá jinou, počítač si uloží, kam se má vrátit
- kontrola závorek a výpočet výrazů
- procházení bludiště s vracením ze slepé uličky

```python
def a():
    print("a začíná")
    b()
    print("a končí")

def b():
    print("  b začíná")
    print("  b končí")

a()
```
```vystup
a začíná
  b začíná
  b končí
a končí
```

Funkce `b` se zavolala později, ale skončila dřív. Přesně to je zásobník.

>! Když funkce volá sama sebe bez konce, zásobník volání se zaplní. Tomu se říká stack overflow, přetečení zásobníku.

!! Vlastní zásobník

Napiš třídu `Zasobnik` s metodami `push(x)`, `pop()`, `peek()` a `je_prazdny()`. Metody `pop` a `peek` na prázdném zásobníku vrátí `None`.

? Data drž v seznamu `self.data`. Před čtením ověř, že není prázdný.

```start
class Zasobnik:
    def __init__(self):
        self.data = []
```
```reseni
class Zasobnik:
    def __init__(self):
        self.data = []

    def push(self, x):
        self.data.append(x)

    def pop(self):
        return self.data.pop() if self.data else None

    def peek(self):
        return self.data[-1] if self.data else None

    def je_prazdny(self):
        return len(self.data) == 0
```
```testy
# test: Vrací v opačném pořadí
z = Zasobnik(); z.push(1); z.push(2)
assert z.pop() == 2 and z.pop() == 1
# test: `peek` prvek neodebere
z = Zasobnik(); z.push("x")
assert z.peek() == "x" and z.peek() == "x" and not z.je_prazdny()
# test: Prázdný zásobník
z = Zasobnik()
assert z.je_prazdny() and z.pop() is None and z.peek() is None
```

!! Kalkulačka s obráceným zápisem

V postfixovém zápisu stojí operace až za čísly: `3 4 + 2 *` je (3 + 4) · 2. Napiš `spocitej(vyraz)` pro `+`, `-` a `*`.

? Číslo dej na zásobník. U operace vyzvedni nejdřív `b`, pak `a`, spočítej `a operace b` a výsledek vrať na zásobník.

```start
def spocitej(vyraz):
    zasobnik = []
    for cast in vyraz.split():
        pass
    return 0
```
```reseni
def spocitej(vyraz):
    zasobnik = []
    for cast in vyraz.split():
        if cast in "+-*":
            b = zasobnik.pop()
            a = zasobnik.pop()
            if cast == "+":
                zasobnik.append(a + b)
            elif cast == "-":
                zasobnik.append(a - b)
            else:
                zasobnik.append(a * b)
        else:
            zasobnik.append(int(cast))
    return zasobnik.pop()
```
```testy
# test: `3 4 +` je 7
assert spocitej("3 4 +") == 7
# test: `3 4 + 2 *` je 14
assert spocitej("3 4 + 2 *") == 14
# test: U odčítání záleží na pořadí
assert spocitej("10 3 -") == 7, "Nejdřív vyzvedáváš druhý operand."
```

?? Co vrátí `pop` po vložení 1, 2, 3?
- 1
* 3
- Všechny tři
= Poslední vložený prvek leží nahoře.

?? Co znamená LIFO?
* Poslední dovnitř, první ven
- První dovnitř, první ven
- Nejmenší první
= První dovnitř, první ven je fronta.

?? Co je stack overflow?
- Plný disk
* Zaplněný zásobník volání, typicky nekonečnou rekurzí
- Příliš dlouhé pole
= Každé nedokončené volání funkce zabírá na zásobníku místo.

=== zaklady-12-fronta-queue 14

Fronta funguje jako u pokladny: kdo dřív přišel, je dřív obsloužen. Zkratka je **FIFO**, first in, first out.

- **enqueue** přidá na konec
- **dequeue** odebere ze začátku

Na seznamu by odebrání ze začátku posouvalo všechny prvky, bylo by O(n). Python má proto `deque`, který zvládá oba konce v O(1).

```python
from collections import deque

fronta = deque()
fronta.append("Eva")         # enqueue
fronta.append("Jan")
fronta.append("Iva")
print(fronta.popleft())      # dequeue
print(list(fronta))
```
```vystup
Eva
['Jan', 'Iva']
```

## Kde se používá

- tisk dokumentů, zpracování objednávek
- zprávy mezi částmi systému: jedna přidává, druhá zpracovává svým tempem
- hledání nejkratší cesty v mapě

## Prioritní fronta

Na pohotovosti nejde první ten, kdo přišel dřív, ale kdo je na tom nejhůř. Prioritní fronta vydá vždy prvek s nejnižším číslem priority.

```python
import heapq

cekarna = []
heapq.heappush(cekarna, (3, "rýma"))
heapq.heappush(cekarna, (1, "infarkt"))
heapq.heappush(cekarna, (2, "zlomenina"))
while cekarna:
    print(heapq.heappop(cekarna))
```
```vystup
(1, 'infarkt')
(2, 'zlomenina')
(3, 'rýma')
```

Vložení i odebrání stojí jen O(log n), protože data uvnitř nejsou úplně seřazená, jen uspořádaná do stromu zvaného halda.

!! Horký brambor

Děti stojí v kruhu a podávají si brambor. Po `kroku` podáních vypadne ten, kdo ho drží. Napiš `vitez(deti, kroku)`, která vrátí posledního hráče. První dítě začíná s bramborem v ruce.

? Podání znamená přesun prvního na konec: `f.append(f.popleft())`. Po všech podáních první vypadne přes `f.popleft()`.

```start
from collections import deque

def vitez(deti, kroku):
    f = deque(deti)
    return f[0]
```
```reseni
from collections import deque

def vitez(deti, kroku):
    f = deque(deti)
    while len(f) > 1:
        for _ in range(kroku):
            f.append(f.popleft())
        f.popleft()
    return f[0]
```
```testy
# test: Dvě děti, jedno podání
assert vitez(["A", "B"], 1) == "A", "Po jednom podání drží brambor B a vypadne."
# test: Pět dětí, jedno podání
assert vitez(list("ABCDE"), 1) == "C", vitez(list("ABCDE"), 1)
# test: Jediné dítě vyhrává
assert vitez(["A"], 5) == "A"
```

!! Úkoly podle priority

Napiš `poradi(ukoly)`. Dostane seznam dvojic (priorita, název) a pomocí `heapq` vrátí názvy od nejnižšího čísla priority.

? Všechny dvojice vlož přes `heappush`, pak je ve smyčce vybírej přes `heappop` a z dvojice vezmi název.

```start
import heapq

def poradi(ukoly):
    return [nazev for _, nazev in ukoly]
```
```reseni
import heapq

def poradi(ukoly):
    halda = []
    for u in ukoly:
        heapq.heappush(halda, u)
    vysledek = []
    while halda:
        vysledek.append(heapq.heappop(halda)[1])
    return vysledek
```
```testy
# test: Vrátí názvy podle priority
assert poradi([(2, "úklid"), (1, "oheň"), (3, "seriál")]) == ["oheň", "úklid", "seriál"]
# test: Prázdný seznam
assert poradi([]) == []
# test: Používá `heapq`
assert "heappop" in kod
```

?? Kdo odejde z fronty první?
* Kdo přišel první
- Kdo přišel poslední
- Náhodný prvek
= First in, first out.

?? Proč na frontu nepoužít seznam a `pop(0)`?
- Vrací špatný prvek
* Musí posunout všechny zbylé prvky
- Seznam neumí odebírat
= Na dlouhé frontě je to znatelně pomalé. `deque` tenhle problém nemá.

?? Co vydá prioritní fronta?
- Nejstarší prvek
* Prvek s nejvyšší důležitostí
- Největší prvek
= Pořadí příchodu nerozhoduje.

=== zaklady-13-spojový-seznam 16

Pole leží v paměti v jednom kuse. Spojový seznam je spíš hra na poklad: každé místo obsahuje hodnotu a lístek, kde je další.

- **uzel** drží hodnotu a odkaz na následující uzel
- **hlava** je odkaz na první uzel
- poslední uzel odkazuje na `None`

```python
class Uzel:
    def __init__(self, hodnota, dalsi=None):
        self.hodnota = hodnota
        self.dalsi = dalsi

hlava = Uzel("A", Uzel("B", Uzel("C")))

uzel = hlava
while uzel is not None:
    print(uzel.hodnota)
    uzel = uzel.dalsi
```
```vystup
A
B
C
```

Odkazu na místo v paměti se říká ukazatel, anglicky pointer.

## Vložení a smazání

Nic se neposouvá, jen se přepojí odkazy.

```python
class Uzel:
    def __init__(self, hodnota, dalsi=None):
        self.hodnota = hodnota
        self.dalsi = dalsi

def vypis(uzel):
    while uzel:
        print(uzel.hodnota, end=" ")
        uzel = uzel.dalsi
    print()

c = Uzel("C"); a = Uzel("A", c)
a.dalsi = Uzel("B", c)       # vložení mezi A a C
vypis(a)
a.dalsi = a.dalsi.dalsi      # přeskočení B
vypis(a)
```
```vystup
A B C 
A C 
```

>! Na pořadí záleží. Kdybys nejdřív přepojil `a.dalsi` a na `c` neměl jiný odkaz, zbytek seznamu by se ztratil.

## Srovnání s polem

- Prvek podle indexu: pole O(1), spojový seznam O(n), musíš k němu dojít.
- Vložení na začátek: pole O(n), spojový seznam O(1).
- Paměť: spojový seznam platí navíc za odkazy.

**Obousměrný** seznam má v uzlu i odkaz na předchozí prvek. Jde jím procházet oběma směry, třeba skladbami v přehrávači.

!! Délka a hledání

Dopiš funkce `delka(hlava)` a `obsahuje(hlava, x)`.

? Obě procházejí seznam stejnou smyčkou `while uzel is not None`. Prázdný seznam má hlavu `None`.

```start
class Uzel:
    def __init__(self, hodnota, dalsi=None):
        self.hodnota = hodnota
        self.dalsi = dalsi

def delka(hlava):
    return 0

def obsahuje(hlava, x):
    return False
```
```reseni
class Uzel:
    def __init__(self, hodnota, dalsi=None):
        self.hodnota = hodnota
        self.dalsi = dalsi

def delka(hlava):
    pocet = 0
    uzel = hlava
    while uzel is not None:
        pocet = pocet + 1
        uzel = uzel.dalsi
    return pocet

def obsahuje(hlava, x):
    uzel = hlava
    while uzel is not None:
        if uzel.hodnota == x:
            return True
        uzel = uzel.dalsi
    return False
```
```testy
# test: Délka tří uzlů a prázdného seznamu
s = Uzel(1, Uzel(2, Uzel(3)))
assert delka(s) == 3 and delka(None) == 0
# test: Najde první i poslední prvek
s = Uzel(1, Uzel(2, Uzel(3)))
assert obsahuje(s, 1) and obsahuje(s, 3) and not obsahuje(s, 9)
```

!! Otočení seznamu

Napiš `otoc(hlava)`, která obrátí směr odkazů a vrátí novou hlavu. Klasická otázka z pohovorů.

? Drž si `predchozi = None`. V každém kroku si zapamatuj `dalsi`, přepoj `uzel.dalsi = predchozi` a posuň se.

```start
class Uzel:
    def __init__(self, hodnota, dalsi=None):
        self.hodnota = hodnota
        self.dalsi = dalsi

def otoc(hlava):
    return hlava
```
```reseni
class Uzel:
    def __init__(self, hodnota, dalsi=None):
        self.hodnota = hodnota
        self.dalsi = dalsi

def otoc(hlava):
    predchozi = None
    uzel = hlava
    while uzel is not None:
        dalsi = uzel.dalsi
        uzel.dalsi = predchozi
        predchozi = uzel
        uzel = dalsi
    return predchozi
```
```testy
# test: 1 → 2 → 3 se obrátí
u, v = otoc(Uzel(1, Uzel(2, Uzel(3)))), []
while u and len(v) < 10:
    v.append(u.hodnota); u = u.dalsi
assert v == [3, 2, 1], v
# test: Prázdný a jednoprvkový seznam
assert otoc(None) is None and otoc(Uzel(5)).hodnota == 5
```

?? Co obsahuje uzel spojového seznamu?
- Celý zbytek seznamu
* Hodnotu a odkaz na další uzel
- Index a hodnotu
= Uzly mohou v paměti ležet kdekoli, drží je pohromadě odkazy.

?? V čem je spojový seznam rychlejší než pole?
* Ve vkládání na začátek
- Ve čtení podle indexu
- V řazení
= Stačí vytvořit uzel a přepojit hlavu.

?? Jak poznáš konec seznamu?
- Hodnota je 0
* Odkaz na další uzel je prázdný
- Seznam si pamatuje svou délku
= V Pythonu je to `None`, v jiných jazycích `null`.

=== zaklady-14-stromová-struktura 18

Složky v počítači, rodokmen nebo webová stránka mají společný tvar: strom. Jeden prvek je nahoře a větví se dolů.

- **kořen**: uzel nahoře, nemá rodiče
- **potomek** a **rodič**: sousední uzly
- **list**: uzel bez potomků
- **hloubka**: nejdelší cesta od kořene k listu

## Binární strom

Každý uzel má nejvýš dva potomky, levého a pravého.

```python
class Uzel:
    def __init__(self, hodnota, levy=None, pravy=None):
        self.hodnota = hodnota
        self.levy = levy
        self.pravy = pravy

#       8
#      / \
#     3   10
#    / \
#   1   6
strom = Uzel(8, Uzel(3, Uzel(1), Uzel(6)), Uzel(10))

def pruchod(uzel):
    if uzel is None:
        return
    pruchod(uzel.levy)
    print(uzel.hodnota, end=" ")
    pruchod(uzel.pravy)

pruchod(strom)
```
```vystup
1 3 6 8 10 
```

Každý potomek je sám kořenem menšího stromu. Proto se stromy skoro vždy procházejí rekurzí: funkce se zavolá na levý a pravý podstrom.

## Vyhledávací strom

Strom nahoře má zvláštní pravidlo: vlevo jsou menší hodnoty, vpravo větší. Průchod v pořadí levý, uzel, pravý pak vypíše čísla seřazená. A hledání v každém kroku zahodí celý podstrom, stejně jako binární vyhledávání.

```python
def najdi(uzel, x):
    kroku = 0
    while uzel:
        kroku += 1
        if x == uzel[0]:
            return kroku
        uzel = uzel[1] if x < uzel[0] else uzel[2]
    return None

strom = (8, (3, (1, None, None), (6, None, None)), (10, None, None))
print(najdi(strom, 6), najdi(strom, 7))
```
```vystup
3 None
```

>! Kdybys do vyhledávacího stromu vložil už seřazená čísla, vznikla by jediná dlouhá větev a výhoda zmizí. Databáze proto používají stromy, které se samy vyvažují.

!! Součet a hloubka

Napiš rekurzivní funkce `soucet(uzel)` a `hloubka(uzel)`. Prázdný strom má součet i hloubku 0, samotný kořen má hloubku 1.

? `hloubka` je 1 plus větší z hloubek obou podstromů. Základní případ je `uzel is None`.

```start
class Uzel:
    def __init__(self, hodnota, levy=None, pravy=None):
        self.hodnota = hodnota
        self.levy = levy
        self.pravy = pravy

def soucet(uzel):
    return uzel.hodnota

def hloubka(uzel):
    return 1
```
```reseni
class Uzel:
    def __init__(self, hodnota, levy=None, pravy=None):
        self.hodnota = hodnota
        self.levy = levy
        self.pravy = pravy

def soucet(uzel):
    if uzel is None:
        return 0
    return uzel.hodnota + soucet(uzel.levy) + soucet(uzel.pravy)

def hloubka(uzel):
    if uzel is None:
        return 0
    return 1 + max(hloubka(uzel.levy), hloubka(uzel.pravy))
```
```testy
# test: Součet celého stromu
s = Uzel(8, Uzel(3, Uzel(1), Uzel(6)), Uzel(10))
assert soucet(s) == 28, f"Vyšlo {soucet(s)}."
# test: Hloubka stromu
s = Uzel(8, Uzel(3, Uzel(1), Uzel(6)), Uzel(10))
assert hloubka(s) == 3 and hloubka(Uzel(1)) == 1
# test: Prázdný strom
assert soucet(None) == 0 and hloubka(None) == 0
```

!! Vkládání do vyhledávacího stromu

Napiš `vloz(uzel, x)`, která vloží hodnotu na správné místo a vrátí kořen. Hodnotu, která už ve stromu je, znovu nevkládej.

? Když je `uzel` prázdný, vrať `Uzel(x)`. Jinak `uzel.levy = vloz(uzel.levy, x)` nebo totéž vpravo.

```start
class Uzel:
    def __init__(self, hodnota, levy=None, pravy=None):
        self.hodnota = hodnota
        self.levy = levy
        self.pravy = pravy

def vloz(uzel, x):
    return uzel
```
```reseni
class Uzel:
    def __init__(self, hodnota, levy=None, pravy=None):
        self.hodnota = hodnota
        self.levy = levy
        self.pravy = pravy

def vloz(uzel, x):
    if uzel is None:
        return Uzel(x)
    if x < uzel.hodnota:
        uzel.levy = vloz(uzel.levy, x)
    elif x > uzel.hodnota:
        uzel.pravy = vloz(uzel.pravy, x)
    return uzel
```
```testy
# test: Průchod vydá seřazená čísla
def _p(u):
    return _p(u.levy) + [u.hodnota] + _p(u.pravy) if u else []
k = None
for x in [5, 2, 8, 1, 9, 3]:
    k = vloz(k, x)
assert _p(k) == [1, 2, 3, 5, 8, 9], _p(k)
# test: Kořen zůstal 5 a menší jsou vlevo
assert k.hodnota == 5 and k.levy.hodnota == 2 and k.pravy.hodnota == 8
# test: Opakovaná hodnota se nevloží
vloz(k, 8); assert _p(k).count(8) == 1
```

?? Co je list stromu?
- Uzel nahoře
* Uzel bez potomků
- Seznam všech uzlů
= Uzel nahoře je kořen.

?? Kde ve vyhledávacím stromu leží menší hodnoty?
* V levém podstromu
- V pravém podstromu
- Vždy u kořene
= Díky tomu hledání v každém kroku vynechá celou jednu stranu.

?? Proč se stromy procházejí rekurzí?
- Smyčky na ně nefungují
* Každý podstrom je zase strom
- Je to rychlejší než smyčka
= Stejná funkce tak vyřeší celek i jeho části.

=== zaklady-15-hash-tabulka 17

Hash tabulka ukládá dvojice **klíč a hodnota** a podle klíče najde hodnotu skoro okamžitě. V Pythonu je to slovník (`dict`), v JavaScriptu `Map`, v Javě `HashMap`.

```python
telefony = {"Eva": "601", "Jan": "602"}
telefony["Iva"] = "603"
print(telefony["Jan"], "Ota" in telefony)
```
```vystup
602 False
```

## Jak to funguje

Uvnitř je obyčejné pole přihrádek. **Hash funkce** z klíče spočítá číslo a zbytek po dělení určí přihrádku. Při hledání se spočítá totéž a jde se rovnou na místo.

```python
def hash_textu(text):
    h = 0
    for znak in text:
        h = h * 31 + ord(znak)
    return h

for jmeno in ["Eva", "Jan", "Iva"]:
    print(jmeno, "→ přihrádka", hash_textu(jmeno) % 8)
```
```vystup
Eva → přihrádka 0
Jan → přihrádka 7
Iva → přihrádka 4
```

Dobrá hash funkce dá pro stejný klíč vždy stejné číslo, je rychlá a různé klíče rozhází rovnoměrně.

## Kolize

Klíčů může být víc než přihrádek, takže se dva občas sejdou na stejném místě. To je **kolize**. Nejjednodušší řešení: v každé přihrádce je malý seznam dvojic a ten se projde.

Když se tabulka zaplní, zvětší se pole a vše se rozmístí znovu. Průměrně proto hledání, vložení i smazání stojí O(1).

## Kdy ji použít

- počítání výskytů
- hledání podle jména, čísla nebo kódu
- zapamatování už spočítaných výsledků

```python
hlasy = ["pes", "kočka", "pes", "had", "pes"]
pocty = {}
for h in hlasy:
    pocty[h] = pocty.get(h, 0) + 1
print(pocty)
```
```vystup
{'pes': 3, 'kočka': 1, 'had': 1}
```

>! Klíč se po vložení nesmí změnit, jinak by ukazoval do špatné přihrádky. Python proto jako klíč nedovolí použít seznam.

!! První neopakovaný znak

Napiš `prvni_unikatni(text)`, která vrátí první znak, který je v textu jen jednou. Když žádný není, vrátí `None`. Text projdi nejvýš dvakrát.

? Prvním průchodem spočítej výskyty do slovníku. Druhým najdi první znak s počtem 1.

```start
def prvni_unikatni(text):
    return text[0]
```
```reseni
def prvni_unikatni(text):
    pocty = {}
    for z in text:
        pocty[z] = pocty.get(z, 0) + 1
    for z in text:
        if pocty[z] == 1:
            return z
    return None
```
```testy
# test: V „abacbd“ je to c
assert prvni_unikatni("abacbd") == "c", prvni_unikatni("abacbd")
# test: Samé opakované znaky vrátí None
assert prvni_unikatni("aabb") is None and prvni_unikatni("") is None
# test: Zvládne dlouhý text
import time
t = time.perf_counter()
assert prvni_unikatni("".join(chr(i) for i in range(1000, 20000)) * 2 + "x") == "x"
assert time.perf_counter() - t < 1.5, "Je to pomalé. Neprocházej text znovu pro každý znak."
```

!! Vlastní hash tabulka

Dopiš třídu `Tabulka` s metodami `uloz(klic, hodnota)` a `najdi(klic)`. Kolize řeš seznamem dvojic v přihrádce. Uložení existujícího klíče hodnotu přepíše a neznámý klíč vrátí `None`.

? Přihrádku vybere `self.prihradky[hash(klic) % len(self.prihradky)]`. Při ukládání ji nejdřív projdi a hledej stejný klíč.

```start
class Tabulka:
    def __init__(self):
        self.prihradky = [[] for _ in range(4)]

    def uloz(self, klic, hodnota):
        pass

    def najdi(self, klic):
        return None
```
```reseni
class Tabulka:
    def __init__(self):
        self.prihradky = [[] for _ in range(4)]

    def prihradka(self, klic):
        return self.prihradky[hash(klic) % len(self.prihradky)]

    def uloz(self, klic, hodnota):
        p = self.prihradka(klic)
        for i in range(len(p)):
            if p[i][0] == klic:
                p[i] = (klic, hodnota)
                return
        p.append((klic, hodnota))

    def najdi(self, klic):
        for k, hodnota in self.prihradka(klic):
            if k == klic:
                return hodnota
        return None
```
```testy
# test: Uloží a najde
t = Tabulka(); t.uloz("a", 1); t.uloz("b", 2)
assert t.najdi("a") == 1 and t.najdi("b") == 2 and t.najdi("c") is None
# test: Přepíše hodnotu a nevytvoří duplicitu
t = Tabulka(); t.uloz("a", 1); t.uloz("a", 5)
assert t.najdi("a") == 5 and sum(len(p) for p in t.prihradky) == 1
# test: Zvládne kolize: 50 klíčů ve čtyřech přihrádkách
t = Tabulka()
for i in range(50): t.uloz(i, i * i)
assert all(t.najdi(i) == i * i for i in range(50)) and len(t.prihradky) == 4
```

?? K čemu slouží hash funkce?
- Šifruje hodnoty
* Z klíče spočítá, kde hodnota leží
- Řadí klíče podle abecedy
= Díky ní se tabulka nemusí prohledávat.

?? Co je kolize?
* Dva klíče připadnou na stejnou přihrádku
- Klíč, který neexistuje
- Dvě stejné hodnoty
= Je to běžná situace, kterou tabulka musí umět vyřešit.

?? Jak rychlé je průměrně hledání v hash tabulce?
* O(1)
- O(log n)
- O(n)
= Na počtu uložených prvků téměř nezáleží.

@ Návrh a praxe

=== zaklady-16-oop-principy 18

Data a funkce, které s nimi pracují, patří k sobě. **Objektově orientované programování** je spojí do jednoho celku.

- **třída** je plán, například plán auta
- **objekt** je konkrétní věc podle plánu, tvoje auto
- **atributy** jsou jeho data, **metody** to, co umí

```python
class Auto:
    def __init__(self, znacka):
        self.znacka = znacka
        self.rychlost = 0

    def pridej(self, o_kolik):
        self.rychlost = self.rychlost + o_kolik

a = Auto("Škoda")
b = Auto("Tatra")
a.pridej(50)
print(a.znacka, a.rychlost)
print(b.znacka, b.rychlost)
```
```vystup
Škoda 50
Tatra 0
```

`__init__` se zavolá při vytvoření objektu, `self` je objekt, se kterým se pracuje. Každý má vlastní rychlost.

## Zapouzdření

Objekt si svá data hlídá sám. Zvenku voláš metody a ty nepustí dál nesmysl. V Pythonu se vnitřní data značí podtržítkem na začátku.

```python
class Ucet:
    def __init__(self):
        self._zustatek = 0

    def vloz(self, castka):
        if castka <= 0:
            raise ValueError("Vklad musí být kladný")
        self._zustatek += castka

    def zustatek(self):
        return self._zustatek

u = Ucet()
u.vloz(500)
try:
    u.vloz(-100)
except ValueError as e:
    print("Odmítnuto:", e)
print(u.zustatek())
```
```vystup
Odmítnuto: Vklad musí být kladný
500
```

## Dědičnost

Nová třída může převzít vše z existující a něco přidat nebo změnit. Použij ji jen tam, kde sedí věta „je druhem“: pes **je** zvíře.

```python
class Zvire:
    def __init__(self, jmeno):
        self.jmeno = jmeno
    def predstav(self):
        return "Jsem " + self.jmeno

class Pes(Zvire):
    def aport(self):
        return self.jmeno + " nese klacek"

p = Pes("Rek")
print(p.predstav())
print(p.aport())
```
```vystup
Jsem Rek
Rek nese klacek
```

Auto **má** motor, ale není druhem motoru. Takový vztah se řeší **skládáním**: auto má motor jako atribut. Ve většině případů je to lepší volba.

!! Teploměr

Napiš třídu `Termostat`. Začíná na 20 °C. Metoda `nastav(t)` přijme jen hodnoty od 5 do 30 včetně, jinak vyhodí `ValueError` a teplotu nezmění. Metoda `teplota()` vrátí aktuální hodnotu.

? Nejdřív kontrola s `raise ValueError(...)`, teprve pak uložení do `self._t`.

```start
class Termostat:
    def __init__(self):
        self._t = 20
```
```reseni
class Termostat:
    def __init__(self):
        self._t = 20

    def nastav(self, t):
        if t < 5 or t > 30:
            raise ValueError("Teplota mimo rozsah")
        self._t = t

    def teplota(self):
        return self._t
```
```testy
# test: Začíná na 20 a jde nastavit
t = Termostat(); assert t.teplota() == 20
t.nastav(23); assert t.teplota() == 23
# test: Krajní hodnoty projdou
t = Termostat(); t.nastav(5); t.nastav(30); assert t.teplota() == 30
# test: Nesmysl odmítne a teplotu nezmění
t = Termostat()
for x in (4, 31):
    try: t.nastav(x)
    except ValueError: pass
    else: raise AssertionError(f"Hodnota {x} měla vyhodit ValueError.")
assert t.teplota() == 20
```

!! Zaměstnanci

Třída `Zamestnanec(jmeno, plat)` má metodu `rocne()`, která vrátí dvanáct platů. Napiš třídu `Vedouci`, která od ní dědí, má navíc parametr `bonus` a její `rocne()` bonus přičte.

? V `__init__` zavolej `super().__init__(jmeno, plat)`. V metodě `rocne` použij `super().rocne() + self.bonus`.

```start
class Zamestnanec:
    def __init__(self, jmeno, plat):
        self.jmeno = jmeno
        self.plat = plat

    def rocne(self):
        return self.plat * 12
```
```reseni
class Zamestnanec:
    def __init__(self, jmeno, plat):
        self.jmeno = jmeno
        self.plat = plat

    def rocne(self):
        return self.plat * 12

class Vedouci(Zamestnanec):
    def __init__(self, jmeno, plat, bonus):
        super().__init__(jmeno, plat)
        self.bonus = bonus

    def rocne(self):
        return super().rocne() + self.bonus
```
```testy
# test: Vedoucí je druh zaměstnance
assert issubclass(Vedouci, Zamestnanec)
# test: K roční mzdě přičte bonus
v = Vedouci("Eva", 1000, 500)
assert v.rocne() == 12500 and v.jmeno == "Eva"
# test: Běžný zaměstnanec se nezměnil
assert Zamestnanec("Jan", 1000).rocne() == 12000
```

?? Jaký je rozdíl mezi třídou a objektem?
* Třída je plán, objekt konkrétní věc podle něj
- Žádný
- Objekt obsahuje víc tříd
= Z jedné třídy vytvoříš libovolně objektů.

?? K čemu je zapouzdření?
- Zmenší program
* Chrání data objektu před neplatnou změnou
- Zrychlí metody
= Data se mění jen přes metody, které je zkontrolují.

?? Který vztah se hodí na dědičnost?
- Auto a motor
- Knihovna a kniha
* Pes a zvíře
= Pes je druh zvířete. Zbylé dvojice jsou vztah „má“, tedy skládání.

=== zaklady-17-polymorfismus 15

Stiskneš tlačítko „play“ na rádiu, telefonu i konzoli. Pokaždé se uvnitř děje něco jiného, ale ovládání je stejné. V programování se tomu říká **polymorfismus**: jedno rozhraní, různé implementace.

```python
class Pes:
    def zvuk(self):
        return "haf"

class Kocka:
    def zvuk(self):
        return "mňau"

for zvire in [Pes(), Kocka()]:
    print(zvire.zvuk())
```
```vystup
haf
mňau
```

Smyčka netuší, s jakým zvířetem pracuje. Stačí jí, že má metodu `zvuk`.

## Proč je to užitečné

Bez polymorfismu by kód byl plný podmínek na typ. Každý nový tvar by znamenal upravit všechna taková místa.

```python
import math

class Ctverec:
    def __init__(self, a):
        self.a = a
    def obsah(self):
        return self.a ** 2

class Kruh:
    def __init__(self, r):
        self.r = r
    def obsah(self):
        return math.pi * self.r ** 2

tvary = [Ctverec(3), Kruh(1)]
print(round(sum(t.obsah() for t in tvary), 2))
```
```vystup
12.14
```

Přidáš trojúhelník s metodou `obsah` a řádek se součtem se nezmění.

## Rozhraní

Dohodě „kdo má tyhle metody, ten se dá použít“ se říká **rozhraní**. Java nebo C# ho zapisují klíčovým slovem `interface` a překladač ho hlídá. Python se ptá až za běhu: když to kváká jako kachna, bere to jako kachnu.

Dohodu jde zapsat i v Pythonu pomocí abstraktní třídy. Kdo metodu nedodá, toho objekt nevytvoříš.

```python
from abc import ABC, abstractmethod

class Platba(ABC):
    @abstractmethod
    def zaplat(self, kc): ...

class Karta(Platba):
    def zaplat(self, kc):
        return f"kartou {kc} Kč"

class Rozbita(Platba):
    pass

print(Karta().zaplat(100))
try:
    Rozbita()
except TypeError:
    print("Rozbita nemá metodu zaplat")
```
```vystup
kartou 100 Kč
Rozbita nemá metodu zaplat
```

!! Upozornění

Funkce `posli_vsem(kanaly, zprava)` je hotová a nesmíš ji měnit. Napiš třídy `Email` a `Sms` s metodou `posli(zprava)`. `Email` vrátí `"E-mail: …"`, `Sms` vrátí `"SMS: …"` a zprávu zkrátí na prvních 10 znaků.

? Obě třídy mají metodu stejného jména. Zkrácení textu: `zprava[:10]`.

```start
def posli_vsem(kanaly, zprava):
    return [k.posli(zprava) for k in kanaly]
```
```reseni
def posli_vsem(kanaly, zprava):
    return [k.posli(zprava) for k in kanaly]

class Email:
    def posli(self, zprava):
        return "E-mail: " + zprava

class Sms:
    def posli(self, zprava):
        return "SMS: " + zprava[:10]
```
```testy
# test: E-mail pošle celou zprávu
assert posli_vsem([Email()], "Zítra není škola") == ["E-mail: Zítra není škola"]
# test: SMS ji zkrátí na 10 znaků
assert posli_vsem([Sms()], "Zítra není škola") == ["SMS: Zítra není"], posli_vsem([Sms()], "Zítra není škola")
# test: Funguje i s kanálem, který neznáš
class _K:
    def posli(self, z): return "K"
assert posli_vsem([_K(), Sms()], "a") == ["K", "SMS: a"]
```

!! Pryč s podmínkami

Funkce `cena(typ, km)` rozhoduje podle textu. Nahraď ji třídami `Autobus` (2 Kč za km), `Taxi` (40 Kč plus 30 Kč za km) a `Kolo` (zdarma), každou s metodou `cena(km)`.

? Každá větev podmínky se stane jednou třídou s jedinou metodou.

```start
def cena(typ, km):
    if typ == "autobus":
        return 2 * km
    elif typ == "taxi":
        return 40 + 30 * km
    else:
        return 0
```
```reseni
class Autobus:
    def cena(self, km):
        return 2 * km

class Taxi:
    def cena(self, km):
        return 40 + 30 * km

class Kolo:
    def cena(self, km):
        return 0
```
```testy
# test: Ceny na 10 km
assert [d.cena(10) for d in (Autobus(), Taxi(), Kolo())] == [20, 340, 0]
# test: Podmínky zmizely
assert "elif" not in kod and "typ ==" not in kod
```

?? Co je polymorfismus?
- Objekt mění svou třídu
* Různé objekty reagují na stejné volání po svém
- Jedna třída má víc jmen
= Volající kód nemusí vědět, s čím přesně pracuje.

?? Co přináší přidání nového tvaru s metodou `obsah`?
* Stávající kód se nemusí měnit
- Musí se upravit všechny podmínky
- Program se zpomalí
= Tohle je hlavní praktický důvod, proč polymorfismus používat.

?? Co je rozhraní?
- Vzhled aplikace
* Dohoda, které metody objekt nabízí
- Základní třída všech objektů
= Kdo dohodu splní, může být použit místo jiného.

=== zaklady-18-clean-code 14

Kód jednou napíšeš a mnohokrát čteš. Nejčastějším čtenářem budeš ty za půl roku, kdy už nebudeš vědět, co jsi tím myslel.

## Jména

```python
# nejasné
def f(l, x):
    return [i for i in l if i[1] >= x]

# jasné
def zaci_s_body(zaci, minimum):
    return [zak for zak in zaci if zak[1] >= minimum]

print(zaci_s_body([("Eva", 80), ("Jan", 40)], 50))
```
```vystup
[('Eva', 80)]
```

- proměnná je podstatné jméno: `pocet_zaku`
- funkce je sloveso: `uloz_fotku`
- pravdivostní hodnota je otázka: `je_prazdny`, `ma_slevu`

## Malé funkce, málo zanoření

Funkce má dělat jednu věc. Neplatné případy vyřiď hned na začátku a zbytek nemusíš odsazovat.

```python
def sleva(zakaznik):
    if zakaznik is None:
        return 0
    if not zakaznik["aktivni"]:
        return 0
    return 10 if zakaznik["nakupu"] > 5 else 5

print(sleva({"aktivni": True, "nakupu": 8}), sleva(None))
```
```vystup
10 0
```

## Čísla potřebují jméno

Co znamená `86400`? Pojmenuj ho: `SEKUND_ZA_DEN = 24 * 60 * 60`.

## Zásady

- **KISS**: nejjednodušší řešení, které funguje, je nejlepší.
- **DRY**: neopakuj se. Stejná logika má být na jednom místě.
- **YAGNI**: nepiš nic do zásoby. Většinou to nikdy nebudeš potřebovat.

Komentář má vysvětlit **proč**, ne **co**. Co se děje, má být vidět z kódu.

> Formátování nech na nástroji, v Pythonu například na programu Ruff nebo Black. Ušetří to spoustu zbytečných dohadů.

!! Uklid funkci

Funkce `f` počítá správně, ale nedá se číst. Přepiš ji jako `cena_objednavky(kusu, cena_za_kus, clen)` se stejným výsledkem. Vnoření nahraď brzkým `return` a sazby pojmenuj konstantami `SLEVA_CLEN` a `DOPRAVA`.

? Nejdřív vyřiď `kusu <= 0`. Pak spočítej cenu, odečti slevu členům a přičti dopravu.

```start
def f(a, b, c):
    if a > 0:
        if c:
            return a * b - a * b * 0.1 + 99
        else:
            return a * b + 99
    else:
        return 0
```
```reseni
SLEVA_CLEN = 0.1
DOPRAVA = 99

def cena_objednavky(kusu, cena_za_kus, clen):
    if kusu <= 0:
        return 0
    cena = kusu * cena_za_kus
    if clen:
        cena -= cena * SLEVA_CLEN
    return cena + DOPRAVA
```
```testy
# test: Počítá stejně jako původní funkce
assert cena_objednavky(2, 100, False) == 299 and cena_objednavky(2, 100, True) == 279 and cena_objednavky(0, 100, True) == 0
# test: Sazby mají jména
assert SLEVA_CLEN == 0.1 and DOPRAVA == 99 and kod.count("99") == 1
# test: Podmínky nejsou vnořené
assert "else" not in kod, "Místo else použij brzký return."
```

!! Neopakuj se

Tři skoro stejné funkce nahraď jedinou `pozdrav(jmeno, cast_dne)`, která vrátí například `Dobré ráno, Eva!`. Podporuj části dne `ráno`, `den` a `večer`.

? Začátky pozdravů dej do slovníku podle části dne. Pozor na „Dobrý den“ a „Dobrý večer“.

```start
def pozdrav_rano(jmeno):
    return "Dobré ráno, " + jmeno + "!"

def pozdrav_den(jmeno):
    return "Dobrý den, " + jmeno + "!"

def pozdrav_vecer(jmeno):
    return "Dobrý večer, " + jmeno + "!"
```
```reseni
POZDRAVY = {"ráno": "Dobré ráno", "den": "Dobrý den", "večer": "Dobrý večer"}

def pozdrav(jmeno, cast_dne):
    return f"{POZDRAVY[cast_dne]}, {jmeno}!"
```
```testy
# test: Všechny tři pozdravy
assert pozdrav("Eva", "ráno") == "Dobré ráno, Eva!"
assert pozdrav("Eva", "den") == "Dobrý den, Eva!" and pozdrav("Jan", "večer") == "Dobrý večer, Jan!"
# test: Zbyla jediná funkce
assert kod.count("def ") == 1
```

?? Co má vysvětlovat komentář?
- Co dělá každý řádek
* Proč je kód napsaný právě takhle
- Kdo ho napsal
= Co se děje, má být jasné z kódu a jmen.

?? Co říká zásada YAGNI?
* Nepiš, co teď nepotřebuješ
- Piš vždy nejkratší kód
- Vždy vytvoř třídu
= Kód do zásoby musíš udržovat, i když ho nikdo nepoužívá.

?? Které jméno sedí na pravdivostní hodnotu?
- `slevy`
- `spocitej_slevu`
* `ma_slevu`
= Čte se jako otázka, na kterou je odpověď ano nebo ne.

=== zaklady-19-debugging 15

Chyby dělá každý, i lidé, kteří programují dvacet let. Rozdíl je v tom, jak rychle je najdou.

## Tři druhy chyb

- **Syntaktická**: program se ani nespustí. Chybí závorka nebo dvojtečka.
- **Běhová**: program spadne při práci. Dělení nulou, index mimo pole.
- **Logická**: program běží, ale počítá špatně. Ta je nejhorší, protože o ní nic neřekne.

## Čti chybovou hlášku

```text
Traceback (most recent call last):
  File "ucet.py", line 7, in <module>
    print(prumer([]))
  File "ucet.py", line 4, in prumer
    return soucet / len(cisla)
ZeroDivisionError: division by zero
```

Začni **posledním řádkem**: dělení nulou. O řádek výš je místo, kde to nastalo. Ještě výš je cesta, kudy se tam program dostal. Příčina je tady prázdný seznam na řádku 7.

## Postup

1. **Zopakuj** chybu a najdi nejmenší vstup, který ji vyvolá.
2. **Řekni si, co čekáš**, a porovnej to se skutečností.
3. **Půl prostor.** Ověř stav uprostřed programu. Je v pořádku? Chyba je v druhé půlce.
4. **Měň jednu věc** a po každé změně vyzkoušej.
5. Oprav příčinu a zkontroluj, jestli stejná chyba není i jinde.

```python
def prumer(cisla):
    soucet = 0
    for c in cisla:
        soucet = c
        print("ladění:", c, soucet)
    return soucet / len(cisla)

print(prumer([2, 4, 6]))
```
```vystup
ladění: 2 2
ladění: 4 4
ladění: 6 6
2.0
```

Výpis hned ukáže, že se `soucet` nesčítá, ale přepisuje.

## Breakpoint

Vývojové prostředí umí program na zvoleném řádku zastavit. Prohlédneš si všechny proměnné a pokračuješ po jednom kroku. Zarážka se většinou nastavuje kliknutím vedle čísla řádku.

> Zasekl ses? Vysvětli problém nahlas, klidně gumové kachničce. Při popisování často najdeš místo, kde se tvoje představa rozchází s kódem.

!! Oprav průměr

Oprav funkci `prumer` z lekce. Pro prázdný seznam má vrátit 0.

? Jsou tu dvě chyby: přepisování místo přičítání a dělení nulou.

```start
def prumer(cisla):
    soucet = 0
    for c in cisla:
        soucet = c
    return soucet / len(cisla)
```
```reseni
def prumer(cisla):
    if len(cisla) == 0:
        return 0
    soucet = 0
    for c in cisla:
        soucet = soucet + c
    return soucet / len(cisla)
```
```testy
# test: Průměr 2, 4, 6 je 4
assert prumer([2, 4, 6]) == 4, f"Vyšlo {prumer([2, 4, 6])}."
# test: Prázdný seznam vrátí 0
assert prumer([]) == 0
```

!! Chyba o jedna

Funkce `odpocet(n)` má vrátit seznam od `n` do 1 a `je_prvocislo(n)` poznat prvočíslo. V každé je chyba na hranici. Najdi je a oprav.

? Vyzkoušej malé vstupy: `odpocet(3)`, `je_prvocislo(9)`, `je_prvocislo(1)`. Horní mez `range` se nepočítá.

```start
def odpocet(n):
    vysledek = []
    while n > 1:
        vysledek.append(n)
        n = n - 1
    return vysledek

def je_prvocislo(n):
    for d in range(2, int(n ** 0.5)):
        if n % d == 0:
            return False
    return True
```
```reseni
def odpocet(n):
    vysledek = []
    while n >= 1:
        vysledek.append(n)
        n = n - 1
    return vysledek

def je_prvocislo(n):
    if n < 2:
        return False
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            return False
    return True
```
```testy
# test: Odpočet končí jedničkou
assert odpocet(3) == [3, 2, 1], odpocet(3)
# test: 9 ani 4 nejsou prvočísla
assert not je_prvocislo(9) and not je_prvocislo(4)
# test: 1 a 0 nejsou prvočísla
assert not je_prvocislo(1) and not je_prvocislo(0)
# test: Skutečná prvočísla pozná
assert [n for n in range(20) if je_prvocislo(n)] == [2, 3, 5, 7, 11, 13, 17, 19]
```

?? Která chyba se hledá nejhůř?
- Syntaktická
- Běhová
* Logická
= Program neohlásí nic, jen dává špatný výsledek.

?? Kterým řádkem chybové hlášky začít?
- Prvním
* Posledním
- Nejdelším
= Obsahuje druh chyby a její popis.

?? Proč při hledání chyby měnit jen jednu věc?
* Jinak nepoznáš, která změna pomohla
- Víc změn najednou počítač nezvládne
- Šetří to paměť
= Když změníš pět věcí, můžeš zároveň jednu chybu opravit a druhou přidat.
