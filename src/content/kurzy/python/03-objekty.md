@ Objektově orientované programování

=== python-18-oop-třídy-a-objekty 20

Zatím jsi měl data zvlášť a funkce zvlášť. **Třída** je spojí: popisuje, jaké vlastnosti objekt má a co umí. **Objekt** je jeden konkrétní kus vyrobený podle třídy.

```python
class Kniha:
    def __init__(self, nazev, stran):
        self.nazev = nazev
        self.stran = stran
        self.precteno = 0

    def cti(self, kolik):
        self.precteno = min(self.precteno + kolik, self.stran)

    def zbyva(self):
        return self.stran - self.precteno

k = Kniha("Hobit", 300)
k.cti(120)
print(k.nazev, k.zbyva())
```
```vystup
Hobit 180
```

- `__init__` se zavolá při vytvoření objektu a nastaví jeho **atributy**
- funkce uvnitř třídy se nazývá **metoda**
- `self` je objekt, na kterém metodu voláš; Python ho doplní sám

`k.cti(120)` je zkratka za `Kniha.cti(k, 120)`. Proto má metoda o parametr víc, než kolik jich píšeš při volání.

## Každý objekt má svá data

```python
class Pocitadlo:
    vytvoreno = 0

    def __init__(self):
        self.n = 0
        Pocitadlo.vytvoreno += 1

a = Pocitadlo()
b = Pocitadlo()
a.n = 5
print(a.n, b.n, Pocitadlo.vytvoreno)
```
```vystup
5 0 2
```

`n` patří objektu, `vytvoreno` celé třídě a je společné.

>! Zapomenuté `self` je nejčastější chyba začátků. `precteno = 5` uvnitř metody vytvoří lokální proměnnou a objekt se nezmění.

Třídu piš, když máš víc hodnot, které patří k sobě, a funkce, které s nimi pracují. Na jednu hodnotu a jednu funkci je zbytečná.

!! Bankovní účet

Napiš třídu `Ucet` s atributem `zustatek` (na začátku 0). Metoda `vloz(castka)` přičte částku. Metoda `vyber(castka)` ji odečte a vrátí `True`, a když na účtu není dost, nic nezmění a vrátí `False`.

? V `__init__` nastav `self.zustatek = 0`. Ve `vyber` nejdřív porovnej částku se `self.zustatek`.

```start
class Ucet:
    pass
```
```reseni
class Ucet:
    def __init__(self):
        self.zustatek = 0

    def vloz(self, castka):
        self.zustatek += castka

    def vyber(self, castka):
        if castka > self.zustatek:
            return False
        self.zustatek -= castka
        return True
```
```testy
# test: Nový účet je prázdný a vklad se přičte
u = Ucet()
assert u.zustatek == 0
u.vloz(500)
assert u.zustatek == 500
# test: Výběr odečte a vrátí True
u = Ucet(); u.vloz(500)
assert u.vyber(200) is True and u.zustatek == 300
# test: Výběr nad zůstatek nic nezmění
u = Ucet(); u.vloz(100)
assert u.vyber(101) is False and u.zustatek == 100
```

!! Knihovna

Napiš třídu `Knihovna`. Metoda `pridej(nazev)` přidá knihu, `pujc(nazev, ctenar)` ji půjčí a vrátí `True`. Když kniha neexistuje nebo je půjčená, vrátí `False`. `vrat(nazev)` ji uvolní a `volne()` vrátí seřazený seznam volných knih.

? Drž si slovník `self.knihy`, kde klíč je název a hodnota jméno čtenáře, nebo `None`.

```start
class Knihovna:
    def __init__(self):
        self.knihy = {}
```
```reseni
class Knihovna:
    def __init__(self):
        self.knihy = {}

    def pridej(self, nazev):
        self.knihy[nazev] = None

    def pujc(self, nazev, ctenar):
        if nazev not in self.knihy or self.knihy[nazev] is not None:
            return False
        self.knihy[nazev] = ctenar
        return True

    def vrat(self, nazev):
        self.knihy[nazev] = None

    def volne(self):
        return sorted(n for n, kdo in self.knihy.items() if kdo is None)
```
```testy
# test: Přidané knihy jsou volné
k = Knihovna(); k.pridej("Hobit"); k.pridej("Duna")
assert k.volne() == ["Duna", "Hobit"]
# test: Půjčená kniha není volná a nejde půjčit znovu
k = Knihovna(); k.pridej("Hobit")
assert k.pujc("Hobit", "Eva") is True and k.volne() == []
assert k.pujc("Hobit", "Jan") is False
# test: Po vrácení je zase volná
k = Knihovna(); k.pridej("Hobit"); k.pujc("Hobit", "Eva"); k.vrat("Hobit")
assert k.volne() == ["Hobit"]
# test: Neznámou knihu půjčit nejde
assert Knihovna().pujc("Nic", "Eva") is False
```

?? Co je `self`?
- Název třídy
* Objekt, na kterém se metoda volá
- Povinné klíčové slovo Pythonu
= Je to jen zvykem ustálené jméno prvního parametru, ale nikdo ho nepíše jinak.

?? Kdy se zavolá `__init__`?
* Při vytvoření objektu
- Při definici třídy
- Při každém volání metody
= `Kniha("Hobit", 300)` vytvoří objekt a předá argumenty do `__init__`.

?? Co je vztah třídy a objektu?
- Totéž
* Třída je předpis, objekt konkrétní kus podle něj
- Objekt je předpis, třída jeho kopie
= Z jedné třídy vyrobíš kolik objektů chceš a každý má vlastní data.

=== python-19-oop-dědičnost 18

Když má několik tříd hodně společného, společnou část dej do **rodičovské** třídy. Potomci ji zdědí a doplní, v čem se liší.

```python
class Zamestnanec:
    def __init__(self, jmeno, plat):
        self.jmeno = jmeno
        self.plat = plat

    def popis(self):
        return f"{self.jmeno}: {self.plat} Kč"

class Manazer(Zamestnanec):
    def __init__(self, jmeno, plat, tym):
        super().__init__(jmeno, plat)
        self.tym = tym

    def popis(self):
        return super().popis() + f", vede {self.tym} lidí"

print(Zamestnanec("Ota", 35000).popis())
print(Manazer("Iva", 60000, 8).popis())
```
```vystup
Ota: 35000 Kč
Iva: 60000 Kč, vede 8 lidí
```

`Manazer` metodu `popis()` **přepisuje**. Přes `super()` se dostane k verzi rodiče, takže nemusí kopírovat její kód.

>! Když potomek definuje vlastní `__init__`, rodičovský se sám nezavolá. Bez `super().__init__(...)` by objekt neměl `jmeno` ani `plat`.

## Ověření typu

```python
class Zvire: pass
class Pes(Zvire): pass

rex = Pes()
print(isinstance(rex, Pes), isinstance(rex, Zvire))
print(issubclass(Pes, Zvire))
```
```vystup
True True
True
```

`isinstance()` platí i pro všechny předky.

## Dědit, nebo skládat?

Dědičnost používej, když platí „**je** druhem“: manažer je zaměstnanec. Když platí „**má**“, dej objekt dovnitř jako atribut: auto má motor, ale není motor. Skládání je pružnější a většinou lepší první volba.

```python
class Motor:
    def __init__(self, vykon):
        self.vykon = vykon

class Auto:
    def __init__(self, motor):
        self.motor = motor

print(Auto(Motor(110)).motor.vykon)
```
```vystup
110
```

!! Firma

K třídě `Zamestnanec` napiš dva potomky. `Vyvojar` má navíc atribut `jazyk` a jeho `rocni_plat()` je 12 platů plus bonus 20 000. `Brigadnik` má `rocni_plat()` jen za 3 měsíce.

? Vývojář: `super().__init__(jmeno, plat)` a pak `self.jazyk = jazyk`. Bonus přičti k `super().rocni_plat()`.

```start
class Zamestnanec:
    def __init__(self, jmeno, plat):
        self.jmeno = jmeno
        self.plat = plat

    def rocni_plat(self):
        return self.plat * 12

class Vyvojar(Zamestnanec):
    pass

class Brigadnik(Zamestnanec):
    pass
```
```reseni
class Zamestnanec:
    def __init__(self, jmeno, plat):
        self.jmeno = jmeno
        self.plat = plat

    def rocni_plat(self):
        return self.plat * 12

class Vyvojar(Zamestnanec):
    def __init__(self, jmeno, plat, jazyk):
        super().__init__(jmeno, plat)
        self.jazyk = jazyk

    def rocni_plat(self):
        return super().rocni_plat() + 20000

class Brigadnik(Zamestnanec):
    def rocni_plat(self):
        return self.plat * 3
```
```testy
# test: Vývojář má jazyk i zděděné atributy
v = Vyvojar("Eva", 50000, "Python")
assert (v.jmeno, v.plat, v.jazyk) == ("Eva", 50000, "Python")
# test: Roční plat vývojáře je 620 000
assert Vyvojar("Eva", 50000, "Python").rocni_plat() == 620000
# test: Brigádník dostane 3 měsíce
assert Brigadnik("Jan", 10000).rocni_plat() == 30000
# test: Oba jsou zaměstnanci
assert issubclass(Vyvojar, Zamestnanec) and issubclass(Brigadnik, Zamestnanec)
```

?? Co dělá `super().__init__(...)`?
* Zavolá `__init__` rodičovské třídy
- Vytvoří nový objekt rodiče
- Smaže atributy
= Rodič tak nastaví svoje atributy na tomtéž objektu.

?? Který vztah **není** vhodný pro dědičnost?
- Kočka a zvíře
* Auto a motor
- Čtverec a tvar
= Auto motor má, není jeho druhem. Motor patří do atributu.

?? `class B(A)`: co platí pro `b = B()`?
- `isinstance(b, A)` je `False`
* `isinstance(b, A)` je `True`
- `isinstance(b, A)` skončí chybou
= Objekt potomka je zároveň druhem rodiče.

=== python-20-oop-zapouzdření 16

Zapouzdření znamená, že se vnitřní data objektu mění jen přes jeho metody. Třída pak může hlídat, aby byl objekt vždy v pořádku.

Python přístup k atributům nezakazuje. Používá dohodu: podtržítko na začátku říká „tohle je vnitřní, nesahej na to“.

```python
class Ucet:
    def __init__(self):
        self._zustatek = 0

    def vloz(self, castka):
        if castka <= 0:
            raise ValueError("Vklad musí být kladný")
        self._zustatek += castka

u = Ucet()
u.vloz(200)
print(u._zustatek)
```
```vystup
200
```

Dvě podtržítka (`__heslo`) jméno uvnitř třídy přejmenují na `_Trida__heslo`. Slouží to proti náhodné kolizi v potomcích, ne jako zámek.

## property

`@property` udělá z metody něco, co se zvenku čte jako atribut. Setter přidá kontrolu při zápisu.

```python
class Teplomer:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, hodnota):
        if hodnota < -273.15:
            raise ValueError("Pod absolutní nulou to nejde")
        self._celsius = hodnota

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

t = Teplomer(20)
t.celsius = 25
print(t.celsius, t.fahrenheit)
try:
    t.celsius = -300
except ValueError as e:
    print(e)
```
```vystup
25 77.0
Pod absolutní nulou to nejde
```

`fahrenheit` nemá setter, takže jde jen číst. Navíc se počítá z jediné uložené hodnoty, takže se obě teploty nemůžou rozejít.

> Začni obyčejným atributem. Na `property` ho změníš, až bude potřeba něco hlídat, a kód, který třídu používá, zůstane stejný.

!! Hráč s životy

Napiš třídu `Hrac`, která má `zivoty` jako property. Začíná na 100. Při zápisu se hodnota ořízne do rozsahu 0 až 100. Přidej property `zije` jen pro čtení, která je `True`, dokud jsou životy větší než 0.

? V setteru: `self._zivoty = max(0, min(100, hodnota))`.

```start
class Hrac:
    def __init__(self):
        self.zivoty = 100
```
```reseni
class Hrac:
    def __init__(self):
        self._zivoty = 100

    @property
    def zivoty(self):
        return self._zivoty

    @zivoty.setter
    def zivoty(self, hodnota):
        self._zivoty = max(0, min(100, hodnota))

    @property
    def zije(self):
        return self._zivoty > 0
```
```testy
# test: Začíná na 100 a žije
h = Hrac()
assert h.zivoty == 100 and h.zije is True
# test: Životy neklesnou pod nulu
h = Hrac(); h.zivoty -= 250
assert h.zivoty == 0 and h.zije is False
# test: Životy nepřesáhnou 100
h = Hrac(); h.zivoty += 50
assert h.zivoty == 100
# test: `zije` nejde přepsat
try:
    Hrac().zije = True
except AttributeError:
    pass
else:
    raise AssertionError("zije má být property bez setteru.")
```

?? Co znamená podtržítko na začátku `self._data`?
* Dohodu, že jde o vnitřní atribut
- Python k němu zvenku zakáže přístup
- Atribut je společný pro celou třídu
= Python nic nevynucuje, spoléhá na slušnost programátorů.

?? Jak se čte `@property def plocha(self)`?
- `obj.plocha()`
* `obj.plocha`
- `plocha(obj)`
= Bez závorek, stejně jako atribut.

?? K čemu je setter?
- Zrychluje čtení
* Umožní hodnotu při zápisu zkontrolovat
- Skryje atribut
= Spustí se při `obj.x = hodnota` a může hodnotu upravit nebo odmítnout.

=== python-21-oop-polymorfismus 18

Polymorfismus znamená, že různé objekty rozumí stejnému volání a každý na něj odpoví po svém. Kód, který je používá, nemusí vědět, s čím přesně pracuje.

```python
class Karta:
    def zaplat(self, castka):
        return f"Kartou {castka} Kč"

class Hotovost:
    def zaplat(self, castka):
        return f"Hotově {castka} Kč"

for zpusob in [Karta(), Hotovost()]:
    print(zpusob.zaplat(150))
```
```vystup
Kartou 150 Kč
Hotově 150 Kč
```

Třídy nemají společného předka. Pythonu stačí, že mají metodu `zaplat`. Říká se tomu **duck typing**: co chodí a kváká jako kachna, s tím zacházíme jako s kachnou.

## Abstraktní třída

Když chceš mít jistotu, že každý potomek metodu opravdu má, použij abstraktní třídu. Objekt neúplného potomka pak nejde ani vytvořit.

```python
from abc import ABC, abstractmethod

class Tvar(ABC):
    @abstractmethod
    def obsah(self): ...

    def popis(self):
        return f"{type(self).__name__} o obsahu {self.obsah()}"

class Ctverec(Tvar):
    def __init__(self, a):
        self.a = a
    def obsah(self):
        return self.a ** 2

class Neuplny(Tvar):
    pass

print(Ctverec(3).popis())
try:
    Neuplny()
except TypeError:
    print("Neuplny nejde vytvořit")
```
```vystup
Ctverec o obsahu 9
Neuplny nejde vytvořit
```

Metoda `popis()` je napsaná jednou a funguje pro všechny tvary, i ty, které teprve vzniknou.

## Protokoly

Editoru a kontrole typů můžeš duck typing popsat třídou `Protocol`. Třída se k protokolu nijak nehlásí, stačí, že má správné metody.

```python
from typing import Protocol

class Platidlo(Protocol):
    def zaplat(self, castka: int) -> str: ...

class Stravenka:
    def zaplat(self, castka: int) -> str:
        return f"Stravenkou {castka} Kč"

def pokladna(p: Platidlo, castka: int) -> None:
    print(p.zaplat(castka))

pokladna(Stravenka(), 120)
```
```vystup
Stravenkou 120 Kč
```

> Dlouhý řetěz `if typ == "karta": ... elif typ == "hotovost": ...` bývá znamením, že má místo něj být víc tříd se stejnou metodou.

!! Tvary

Napiš abstraktní třídu `Tvar` s abstraktní metodou `obsah()` a potomky `Obdelnik(a, b)` a `Kruh(r)`. Funkce `celkem(tvary)` vrátí součet obsahů. Na pí použij `math.pi`.

? `class Tvar(ABC):` a nad metodou `@abstractmethod`. Součet: `sum(t.obsah() for t in tvary)`.

```start
from abc import ABC, abstractmethod
import math

def celkem(tvary):
    return 0
```
```reseni
from abc import ABC, abstractmethod
import math

class Tvar(ABC):
    @abstractmethod
    def obsah(self):
        ...

class Obdelnik(Tvar):
    def __init__(self, a, b):
        self.a = a
        self.b = b
    def obsah(self):
        return self.a * self.b

class Kruh(Tvar):
    def __init__(self, r):
        self.r = r
    def obsah(self):
        return math.pi * self.r ** 2

def celkem(tvary):
    return sum(t.obsah() for t in tvary)
```
```testy
# test: Obsahy jsou správně
import math
assert Obdelnik(2, 5).obsah() == 10 and abs(Kruh(1).obsah() - math.pi) < 1e-9
# test: `celkem` sečte různé tvary
assert abs(celkem([Obdelnik(2, 5), Kruh(2)]) - (10 + 4 * math.pi)) < 1e-9
# test: Samotný `Tvar` vytvořit nejde
try:
    Tvar()
except TypeError:
    pass
else:
    raise AssertionError("Tvar má být abstraktní.")
```

?? Co je duck typing?
- Kontrola typů před spuštěním
* Rozhoduje, jaké metody objekt má, ne jakou má třídu
- Druh dědičnosti
= Python se ptá „umíš `zaplat()`?“, ne „jsi `Platba`?“.

?? Co se stane, když potomek neimplementuje abstraktní metodu?
* Nejde vytvořit jeho objekt
- Metoda vrátí `None`
- Nic, dokud metodu nikdo nezavolá
= `TypeError` přijde hned při vytvoření, takže chybu odhalíš brzy.

?? Co polymorfismus nahrazuje?
- Smyčky
* Větvení podle typu objektu
- Proměnné
= Místo `if` podle typu má každá třída vlastní verzi metody.

=== python-22-magic-methods 18

Metody s dvěma podtržítky na obou stranách volá Python sám. Když je doplníš, bude tvůj objekt fungovat s `print()`, `len()`, `==` i `+` jako vestavěné typy.

```python
class Penize:
    def __init__(self, castka, mena="Kč"):
        self.castka = castka
        self.mena = mena

    def __str__(self):
        return f"{self.castka} {self.mena}"

    def __repr__(self):
        return f"Penize({self.castka!r}, {self.mena!r})"

p = Penize(50)
print(p)
print([p])
```
```vystup
50 Kč
[Penize(50, 'Kč')]
```

`__str__` je text pro uživatele, `__repr__` pro programátora. Ten se použije i při výpisu seznamu. Když napíšeš jen jednu z nich, napiš `__repr__`.

## Porovnávání a operátory

- `==` volá `__eq__`, `<` volá `__lt__`
- `+` volá `__add__`, `*` volá `__mul__`
- `len(x)` volá `__len__`, `x[i]` volá `__getitem__`, `a in x` volá `__contains__`

```python
class Playlist:
    def __init__(self, *skladby):
        self.skladby = list(skladby)
    def __len__(self):
        return len(self.skladby)
    def __getitem__(self, i):
        return self.skladby[i]
    def __add__(self, jiny):
        return Playlist(*self.skladby, *jiny.skladby)
    def __eq__(self, jiny):
        return isinstance(jiny, Playlist) and self.skladby == jiny.skladby

a = Playlist("Yellow", "Clocks")
b = Playlist("Halo")
spolu = a + b
print(len(spolu), spolu[2])
print(a == Playlist("Yellow", "Clocks"))
for s in a:
    print(s)
```
```vystup
3 Halo
True
Yellow
Clocks
```

Díky `__getitem__` funguje i smyčka `for`. Bez `__eq__` by `==` porovnávalo, jestli jde o tentýž objekt, a vyšlo by `False`.

## dataclass

Pro třídy, které hlavně drží data, vygeneruje dekorátor `@dataclass` metody `__init__`, `__repr__` a `__eq__` za tebe.

```python
from dataclasses import dataclass

@dataclass
class Bod:
    x: int
    y: int = 0

print(Bod(3), Bod(1, 2) == Bod(1, 2))
```
```vystup
Bod(x=3, y=0) True
```

!! Vektor

Napiš třídu `Vektor(x, y)`, která umí `+` a `-` s jiným vektorem, `*` číslem, porovnání `==`, délku přes `abs(v)` a `repr` ve tvaru `Vektor(3, 4)`.

? `abs()` volá metodu `__abs__`. Sčítání vrací **nový** `Vektor`, původní se nemění.

```start
class Vektor:
    def __init__(self, x, y):
        self.x = x
        self.y = y
```
```reseni
class Vektor:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, v):
        return Vektor(self.x + v.x, self.y + v.y)

    def __sub__(self, v):
        return Vektor(self.x - v.x, self.y - v.y)

    def __mul__(self, k):
        return Vektor(self.x * k, self.y * k)

    def __eq__(self, v):
        return isinstance(v, Vektor) and (self.x, self.y) == (v.x, v.y)

    def __abs__(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5

    def __repr__(self):
        return f"Vektor({self.x}, {self.y})"
```
```testy
# test: Sčítání, odčítání a násobení
a, b = Vektor(1, 2), Vektor(3, 5)
assert (a + b).x == 4 and (b - a).y == 3 and (a * 3).y == 6
# test: Porovnání podle hodnot
assert Vektor(1, 2) == Vektor(1, 2) and not (Vektor(1, 2) == Vektor(2, 1))
# test: Délka vektoru (3, 4) je 5
assert abs(Vektor(3, 4)) == 5
# test: Výpis
assert repr(Vektor(3, 4)) == "Vektor(3, 4)"
```

?? Kterou metodu volá `print(objekt)`?
* `__str__`
- `__print__`
- `__text__`
= Když `__str__` chybí, použije se `__repr__`.

?? Co porovnává `==`, když třída nemá `__eq__`?
- Všechny atributy
* Jestli jde o tentýž objekt
- Jména tříd
= Dva různé objekty se stejnými daty by se nerovnaly.

?? Co za tebe udělá `@dataclass`?
- Uloží objekt do souboru
* Vytvoří `__init__`, `__repr__` a `__eq__`
- Zakáže měnit atributy
= Neměnnost jde zapnout zvlášť přes `@dataclass(frozen=True)`.

@ Iterace a dekorátory

=== python-23-generátory 16

Funkce, která místo `return` používá `yield`, je **generátor**. Hodnoty nevrátí naráz, ale vydává je po jedné, až když si o ně někdo řekne. Mezi tím stojí na místě a pamatuje si stav.

```python
def odpocet(n):
    while n > 0:
        yield n
        n -= 1
    yield "Start!"

for x in odpocet(3):
    print(x)
```
```vystup
3
2
1
Start!
```

Zavolání `odpocet(3)` ještě nic neprovede, jen vytvoří generátor. O další hodnotu si řekne smyčka `for` nebo funkce `next()`.

```python
def krok():
    print("první kus")
    yield 1
    print("druhý kus")
    yield 2

g = krok()
print(next(g))
print(next(g))
print(next(g, "konec"))
```
```vystup
první kus
1
druhý kus
2
konec
```

## K čemu to je

Seznam milionu čísel zabere desítky megabajtů, generátor pár stovek bajtů. Proto se hodí na velké soubory a na **nekonečné** řady, ze kterých si vezmeš jen kousek.

```python
from itertools import islice

def suda():
    n = 0
    while True:
        yield n
        n += 2

print(list(islice(suda(), 5)))
```
```vystup
[0, 2, 4, 6, 8]
```

## Generátorový výraz

Kulaté závorky místo hranatých udělají z list comprehension generátor. Uvnitř volání funkce stačí jedny závorky.

```python
print(sum(x * x for x in range(1, 5)))
print(any(len(s) > 5 for s in ["pes", "krokodýl"]))
```
```vystup
30
True
```

>! Generátor jde projít jen jednou. Potom je prázdný. Když data potřebuješ víckrát, udělej z nich seznam.

!! Fibonacci bez konce

Napiš generátor `fibonacci()`, který vydává nekonečnou řadu 0, 1, 1, 2, 3, 5, 8, …

? Drž si `a, b = 0, 1`. Ve smyčce `while True` vydej `a` a pak `a, b = b, a + b`.

```start
def fibonacci():
    yield 0
```
```reseni
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b
```
```testy
# test: Prvních deset členů
from itertools import islice
assert list(islice(fibonacci(), 10)) == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
# test: Je to generátor
import types
assert isinstance(fibonacci(), types.GeneratorType)
```

!! Čtení logu

Napiš generátor `chyby(radky)`, který z řádků vydá jen ty začínající `ERROR`, bez tohoto slova a okolních mezer. Nesmí předem načíst všechny řádky.

? `radek.removeprefix("ERROR").strip()` odstraní začátek.

```start
def chyby(radky):
    return []
```
```reseni
def chyby(radky):
    for radek in radky:
        if radek.startswith("ERROR"):
            yield radek.removeprefix("ERROR").strip()
```
```testy
# test: Vydá jen chyby
assert list(chyby(["INFO start\n", "ERROR disk\n", "ERROR síť\n"])) == ["disk", "síť"]
# test: Čte postupně
def nekonecny():
    while True:
        yield "ERROR x"
assert next(iter(chyby(nekonecny()))) == "x"
```

?? Co udělá zavolání generátorové funkce?
- Provede ji celou a vrátí seznam
* Vytvoří generátor, kód se zatím nespustí
- Provede ji do prvního `yield`
= Kód se rozběhne až s prvním `next()` nebo ve smyčce.

?? Proč použít generátor na čtení obřího souboru?
* V paměti je vždy jen jeden řádek
- Čte soubor paralelně
- Soubor zkomprimuje
= Hodnoty vznikají postupně, takže nezáleží na velikosti souboru.

?? Co vrátí druhé `list(g)` nad týmž generátorem?
- Stejný seznam
* Prázdný seznam
- Chybu
= Generátor se první průchodem vyčerpal.

=== python-24-iterátory 15

Smyčka `for` umí procházet seznamy, texty, soubory i slovníky. Všechny dodržují stejnou dohodu: `iter(x)` vrátí **iterátor** a `next()` z něj bere další hodnoty, dokud nepřijde výjimka `StopIteration`.

```python
it = iter(["a", "b"])
print(next(it))
print(next(it))
try:
    next(it)
except StopIteration:
    print("došlo")
```
```vystup
a
b
došlo
```

Přesně tohle dělá `for` na pozadí.

## Vlastní iterovatelná třída

Stačí metoda `__iter__`. Nejkratší cesta je napsat ji jako generátor.

```python
class Zpevnik:
    def __init__(self):
        self.pisne = {}

    def pridej(self, nazev, akordy):
        self.pisne[nazev] = akordy

    def __iter__(self):
        for nazev in sorted(self.pisne):
            yield nazev, self.pisne[nazev]

z = Zpevnik()
z.pridej("Stánky", "D G A")
z.pridej("Jožin", "Am E")
for nazev, akordy in z:
    print(nazev, "→", akordy)
print(len(list(z)))
```
```vystup
Jožin → Am E
Stánky → D G A
2
```

Každé `for` si vyžádá nový iterátor, takže zpěvník jde procházet opakovaně. Úplný zápis má i metodu `__next__`, ale ten potřebuješ málokdy.

## itertools

Modul `itertools` je zásobárna hotových iterátorů.

```python
from itertools import chain, combinations, groupby, cycle, islice

print(list(chain([1, 2], [3])))
print(list(combinations("ABC", 2)))
print(list(islice(cycle(["ráno", "večer"]), 3)))
for delka, slova in groupby(["ať", "my", "pes", "les"], key=len):
    print(delka, list(slova))
```
```vystup
[1, 2, 3]
[('A', 'B'), ('A', 'C'), ('B', 'C')]
['ráno', 'večer', 'ráno']
2 ['ať', 'my']
3 ['pes', 'les']
```

>! `groupby` spojuje jen prvky, které jsou **vedle sebe**. Data nejdřív seřaď podle stejného klíče.

!! Rozsah po krocích

Napiš třídu `Rozsah(od, do, krok)`, kterou jde procházet smyčkou. Vydává hodnoty od `od` po `do` **včetně** a funguje i s desetinným krokem. Procházet ji musí jít opakovaně.

? V `__iter__` si vezmi `x = self.od` a dokud `x <= self.do`, dělej `yield x` a `x += self.krok`.

```start
class Rozsah:
    def __init__(self, od, do, krok=1):
        self.od, self.do, self.krok = od, do, krok
```
```reseni
class Rozsah:
    def __init__(self, od, do, krok=1):
        self.od, self.do, self.krok = od, do, krok

    def __iter__(self):
        x = self.od
        while x <= self.do:
            yield x
            x += self.krok
```
```testy
# test: Horní mez je včetně
assert list(Rozsah(1, 4)) == [1, 2, 3, 4]
# test: Funguje krok 0.5
assert list(Rozsah(0, 1, 0.5)) == [0, 0.5, 1.0]
# test: Jde projít dvakrát
r = Rozsah(1, 3)
assert list(r) == list(r) == [1, 2, 3]
```

!! Všechny zápasy

Do `zapasy` ulož seznam všech zápasů, kde hraje každý s každým jednou. Zápas je text `A – B` v pořadí, v jakém jsou týmy v seznamu.

? `combinations(tymy, 2)` vrátí dvojice.

```start
from itertools import combinations

tymy = ["Sparta", "Slavia", "Plzeň"]
```
```reseni
from itertools import combinations

tymy = ["Sparta", "Slavia", "Plzeň"]
zapasy = [f"{a} – {b}" for a, b in combinations(tymy, 2)]
print(zapasy)
```
```testy
# test: Tři týmy sehrají tři zápasy
assert zapasy == ["Sparta – Slavia", "Sparta – Plzeň", "Slavia – Plzeň"], f"zapasy je {zapasy}"
```

?? Co signalizuje výjimka `StopIteration`?
- Chybu v programu
* Že iterátor nemá další hodnoty
- Že smyčka běží moc dlouho
= Smyčka `for` ji zachytí a normálně skončí.

?? Kterou metodu musí mít třída, aby šla procházet smyčkou?
* `__iter__`
- `__for__`
- `__loop__`
= Vrací iterátor. Nejjednodušší je napsat ji s `yield`.

?? Co vrátí `combinations("ABC", 2)`?
- AB, BA, AC, CA, BC, CB
* AB, AC, BC
- AA, AB, AC
= Kombinace neberou ohled na pořadí. To rozlišují `permutations`.

=== python-25-dekorátory 18

Dekorátor je funkce, která vezme jinou funkci a vrátí její vylepšenou verzi. Přidáš tak chování, aniž bys měnil původní kód.

```python
def hlas(funkce):
    def obal(*args, **kwargs):
        print("volám", funkce.__name__, args)
        vysledek = funkce(*args, **kwargs)
        print("vrátila", vysledek)
        return vysledek
    return obal

@hlas
def secti(a, b):
    return a + b

secti(2, 3)
```
```vystup
volám secti (2, 3)
vrátila 5
```

Řádek `@hlas` je jen zkratka za `secti = hlas(secti)`. Od té chvíle je pod jménem `secti` funkce `obal`. `*args, **kwargs` zařídí, že dekorátor funguje pro funkce s jakýmikoli parametry.

## functools.wraps

Obalená funkce by přišla o jméno a dokumentaci. `@wraps` je zkopíruje, proto ho piš vždy.

```python
from functools import wraps
import time

def zmer(funkce):
    @wraps(funkce)
    def obal(*args, **kwargs):
        start = time.perf_counter()
        try:
            return funkce(*args, **kwargs)
        finally:
            trvani = time.perf_counter() - start
            print(funkce.__name__, "doběhla pod vteřinu:", trvani < 1)
    return obal

@zmer
def prace():
    return sum(range(1000))

print(prace(), prace.__name__)
```
```vystup
prace doběhla pod vteřinu: True
499500 prace
```

## Dekorátor s parametry

Když má dekorátor brát argumenty, přibude ještě jedna vrstva: funkce, která dekorátor teprve vyrobí.

```python
from functools import wraps

def opakuj(kolikrat):
    def dekorator(funkce):
        @wraps(funkce)
        def obal(*args, **kwargs):
            for _ in range(kolikrat):
                funkce(*args, **kwargs)
        return obal
    return dekorator

@opakuj(3)
def pip():
    print("píp", end=" ")

pip()
```
```vystup
píp píp píp 
```

Hotové dekorátory jsi už používal: `@property` nebo `@dataclass`. Další užitečný je `@functools.cache`, který si pamatuje výsledky.

!! Vlastní cache

Napiš dekorátor `pamatuj`, který si ukládá výsledky do slovníku podle argumentů. Při opakovaném volání se stejnými argumenty vrátí uložený výsledek a původní funkci nespustí.

? Slovník `ulozeno = {}` vytvoř v dekorátoru mimo obal. Klíčem je n-tice `args`.

```start
from functools import wraps

def pamatuj(funkce):
    return funkce
```
```reseni
from functools import wraps

def pamatuj(funkce):
    ulozeno = {}
    @wraps(funkce)
    def obal(*args):
        if args not in ulozeno:
            ulozeno[args] = funkce(*args)
        return ulozeno[args]
    return obal
```
```testy
# test: Druhé volání funkci nespustí
volani = []
@pamatuj
def druha(x):
    volani.append(x)
    return x * x
assert druha(4) == 16 and druha(4) == 16 and volani == [4], f"Funkce běžela {len(volani)}×."
# test: Jiné argumenty se počítají znovu
assert druha(5) == 25 and volani == [4, 5]
# test: Jméno funkce zůstalo
assert druha.__name__ == "druha", "Použij @wraps(funkce)."
```

!! Jen kladná čísla

Napiš dekorátor `jen_kladna`. Když je některý z pozičních argumentů záporný, vyhodí `ValueError`, jinak funkci normálně zavolá.

? `if any(a < 0 for a in args): raise ValueError(...)`

```start
from functools import wraps

def jen_kladna(funkce):
    return funkce
```
```reseni
from functools import wraps

def jen_kladna(funkce):
    @wraps(funkce)
    def obal(*args, **kwargs):
        if any(a < 0 for a in args):
            raise ValueError("Čekám nezáporná čísla")
        return funkce(*args, **kwargs)
    return obal
```
```testy
# test: Kladná čísla projdou
@jen_kladna
def obsah(a, b): return a * b
assert obsah(2, 3) == 6
# test: Záporné číslo vyhodí ValueError
try:
    obsah(-1, 3)
except ValueError:
    pass
else:
    raise AssertionError("Chybí výjimka pro záporné číslo.")
```

?? Co znamená `@log` nad `def f()`?
* `f = log(f)`
- `log = f(log)`
- `f()` se hned zavolá
= Dekorátor dostane funkci a její jméno pak ukazuje na to, co vrátil.

?? K čemu je `functools.wraps`?
- Zrychlí funkci
* Zachová jméno a dokumentaci původní funkce
- Umožní dekorátoru parametry
= Bez něj by se funkce všude hlásila jako `obal`.

?? Proč má obal parametry `*args, **kwargs`?
- Jinak by nešel vytvořit
* Aby fungoval pro funkce s libovolnými argumenty
- Aby byl rychlejší
= Vše, co dostane, předá dál původní funkci.

=== python-26-kontextové-managery 14

`with open(...)` už znáš: soubor se zavře, ať se uvnitř stane cokoli. Stejně se dá zařídit úklid čehokoli jiného, třeba spojení s databází, dočasného nastavení nebo měření času.

Objekt použitelný ve `with` má dvě metody. `__enter__` se zavolá na začátku a její výsledek skončí v proměnné za `as`. `__exit__` se zavolá na konci **vždy**.

```python
class Spojeni:
    def __enter__(self):
        print("připojeno")
        return self
    def dotaz(self, text):
        return f"výsledek: {text}"
    def __exit__(self, typ, chyba, trasa):
        print("odpojeno")

with Spojeni() as s:
    print(s.dotaz("SELECT 1"))
```
```vystup
připojeno
výsledek: SELECT 1
odpojeno
```

Parametry `__exit__` popisují výjimku, která uvnitř nastala, nebo jsou `None`. Když metoda vrátí `True`, výjimka se spolkne. To chceš jen výjimečně.

## Kratší zápis s contextlib

Z generátoru s jedním `yield` udělá dekorátor `@contextmanager` kontextový manager. Co je před `yield`, je začátek, co za ním, je úklid.

```python
from contextlib import contextmanager

@contextmanager
def oddil(nazev):
    print("===", nazev)
    try:
        yield
    finally:
        print("=== konec")

try:
    with oddil("Test"):
        print("pracuju")
        1 / 0
except ZeroDivisionError:
    print("chyba prošla ven, úklid proběhl")
```
```vystup
=== Test
pracuju
=== konec
chyba prošla ven, úklid proběhl
```

>! Bez `try` a `finally` kolem `yield` by se při chybě úklid neprovedl.

Modul má i hotové kousky, například `contextlib.suppress(FileNotFoundError)`, který vybranou výjimku ignoruje.

!! Dočasná změna

Slovník `nastaveni` drží konfiguraci. Napiš kontextový manager `docasne(klic, hodnota)`, který uvnitř bloku nastaví novou hodnotu a po skončení vrátí původní, i když nastane chyba.

? Zapamatuj si `puvodni = nastaveni[klic]`, nastav novou, `yield` dej do `try` a návrat do `finally`.

```start
from contextlib import contextmanager

nastaveni = {"jazyk": "cs", "motiv": "tmavý"}
```
```reseni
from contextlib import contextmanager

nastaveni = {"jazyk": "cs", "motiv": "tmavý"}

@contextmanager
def docasne(klic, hodnota):
    puvodni = nastaveni[klic]
    nastaveni[klic] = hodnota
    try:
        yield
    finally:
        nastaveni[klic] = puvodni
```
```testy
# test: Uvnitř platí nová hodnota
with docasne("jazyk", "en"):
    assert nastaveni["jazyk"] == "en"
assert nastaveni["jazyk"] == "cs", "Po bloku se má vrátit původní hodnota."
# test: Vrátí se i po chybě
try:
    with docasne("motiv", "světlý"):
        raise RuntimeError
except RuntimeError:
    pass
assert nastaveni["motiv"] == "tmavý"
```

!! Zásoba spojení

Napiš třídu `Zasoba(kolik)`, která drží seznam volných spojení, čísla 1 až `kolik`. Metoda `pujc()` vrací kontextový manager: na začátku spojení vezme ze seznamu `volna`, na konci ho vrátí. Když žádné není, vyhodí `RuntimeError`.

? `pujc` může být metoda s `@contextmanager`. Spojení vyndej přes `self.volna.pop()` a ve `finally` ho přidej zpět.

```start
from contextlib import contextmanager

class Zasoba:
    def __init__(self, kolik):
        self.volna = list(range(1, kolik + 1))
```
```reseni
from contextlib import contextmanager

class Zasoba:
    def __init__(self, kolik):
        self.volna = list(range(1, kolik + 1))

    @contextmanager
    def pujc(self):
        if not self.volna:
            raise RuntimeError("Žádné volné spojení")
        spojeni = self.volna.pop()
        try:
            yield spojeni
        finally:
            self.volna.append(spojeni)
```
```testy
# test: Spojení se půjčí a vrátí
z = Zasoba(2)
with z.pujc() as s:
    assert s in (1, 2) and len(z.volna) == 1
assert len(z.volna) == 2
# test: Když nic není volné, nastane chyba
z = Zasoba(1)
with z.pujc():
    try:
        with z.pujc(): pass
    except RuntimeError:
        ok = True
    else:
        ok = False
assert ok and len(z.volna) == 1
```

?? Kdy se zavolá `__exit__`?
* Vždy na konci bloku `with`, i při chybě
- Jen když nastane chyba
- Při smazání objektu
= Právě v tom je hlavní výhoda bloku `with`.

?? Co bude v proměnné `x` u `with neco() as x`?
- Objekt `neco()`
* To, co vrátí `__enter__`
- Vždy `None`
= Často `__enter__` vrací `self`, ale nemusí.

?? Kam v `@contextmanager` patří úklid?
- Před `yield`
* Do `finally` za `yield`
- Do `return`
= Jinak by ho výjimka uvnitř bloku přeskočila.
