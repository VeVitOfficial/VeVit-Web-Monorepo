@ Stavební kameny

=== zaklady-01-co-je-programování 10

Počítač nic neuhodne. Udělá přesně to, co mu napíšeš, krok za krokem. **Programovat** znamená rozložit úkol na tak malé kroky, aby je zvládl i někdo, kdo vůbec nepřemýšlí.

## Algoritmus

Algoritmus je přesný postup, který vede k výsledku. Recept na palačinky je skoro algoritmus. „Přidej špetku soli“ ale počítači nestačí, chtěl by vědět, kolik gramů.

Dobrý algoritmus:

- má jasný vstup a výstup
- každý krok je jednoznačný
- jednou skončí

## Kód a jazyk

Algoritmus zapsaný tak, aby mu rozuměl počítač, je **kód**. Jazyků jsou stovky, ale stavební kameny mají skoro stejné: proměnné, podmínky, smyčky, funkce. V tomhle kurzu píšeme v Pythonu, protože se čte téměř jako věta. Co se tu naučíš, použiješ v každém dalším.

```python
print("Ahoj!")
print(3 + 4)
```
```vystup
Ahoj!
7
```

`print` vypíše, co je v závorce. Text patří do uvozovek, čísla ne.

## Od kódu ke spuštění

Procesor rozumí jen číslům. Kód je proto potřeba přeložit:

- **Kompilace**: celý program se přeloží předem a vznikne spustitelný soubor. Tak funguje C++, Rust nebo Go.
- **Interpretace**: program se překládá za běhu. Tak se používá Python.

Hranice není ostrá. JavaScript nebo Java překládají často používané části až za běhu.

> Cvičení v tomto kurzu běží přímo v prohlížeči. Napiš kód, klikni na Spustit a hned vidíš výsledek. Rozbít se nedá nic.

!! První program

Napiš program, který na první řádek vypíše `Umím programovat` a na druhý výsledek výpočtu 12 krát 12. Výsledek nech spočítat počítač.

? Na každý řádek je potřeba jeden `print`. Krát se zapisuje hvězdičkou.

```start
print("Ahoj")
```
```reseni
print("Umím programovat")
print(12 * 12)
```
```testy
# test: První řádek je `Umím programovat`
assert vystup.splitlines()[0].strip() == "Umím programovat"
# test: Druhý řádek je 144
assert vystup.splitlines()[1].strip() == "144", "Na druhém řádku má být 144."
# test: Počítá počítač, ne ty
assert "*" in kod and "144" not in kod, "Napiš výpočet 12 * 12."
```

!! Pořadí kroků

Počítač provádí řádky shora dolů. Kroky ranní rutiny jsou zpřeházené. Přesuň řádky tak, aby dávaly smysl: vstát, obléct se, obout se, vyjít ven.

? Celé řádky vyjmi a vlož na správné místo. Obout se musíš před odchodem.

```start
print("obout se")
print("vyjít ven")
print("vstát")
print("obléct se")
```
```reseni
print("vstát")
print("obléct se")
print("obout se")
print("vyjít ven")
```
```testy
# test: Kroky jdou správně za sebou
assert [r.strip() for r in vystup.splitlines()] == ["vstát", "obléct se", "obout se", "vyjít ven"], "Pořadí ještě nesedí."
```

?? Co je algoritmus?
- Programovací jazyk
* Přesný postup, který vede k výsledku
- Součástka počítače
= Stejný algoritmus můžeš zapsat v různých jazycích.

?? Čím se liší kompilace od interpretace?
* Kompilace přeloží program předem, interpretace za běhu
- Kompilace je jen pro hry
- Interpretace nepotřebuje kód
= U kompilovaného jazyka spouštíš hotový přeložený soubor.

?? Proč počítači nestačí pokyn „přidej trochu soli“?
- Nezná slovo sůl
* Není jednoznačný
- Je moc dlouhý
= Každý krok musí jít provést jen jedním způsobem.

=== zaklady-02-proměnné-a-paměť 12

Program si potřebuje věci pamatovat: skóre, jméno hráče, cenu. K tomu slouží **proměnná**, pojmenované místo pro hodnotu.

```python
skore = 0
skore = 10
jmeno = "Eva"
print(jmeno, skore)
```
```vystup
Eva 10
```

Znaménko `=` tu neznamená „rovná se“. Čti ho jako „ulož do“: vpravo je hodnota, vlevo jméno. Nové uložení předchozí hodnotu přepíše.

## Změna podle staré hodnoty

Nejdřív se spočítá pravá strana, pak se výsledek uloží. Proto dává smysl i tohle:

```python
penize = 100
penize = penize - 30
penize = penize + 5
print(penize)
```
```vystup
75
```

V matematice by `x = x + 5` byl nesmysl. V programu to znamená „vezmi, co je v x, přičti 5 a ulož zpátky“.

## Kde to je

Hodnoty leží v operační paměti (RAM). Je rychlá, ale po vypnutí se vymaže. Co má přežít, musí program uložit do souboru nebo databáze.

## Různé jazyky

Python pozná typ hodnoty sám. Jiné jazyky chtějí, abys ho napsal nebo aspoň řekl, že zakládáš novou proměnnou:

```text
Python       vek = 15
JavaScript   let vek = 15;
Java         int vek = 15;
```

## Dobrá jména

Jméno má říct, co uvnitř je. `cena_s_dph` je lepší než `x2`. V Pythonu se píše malými písmeny s podtržítky, nesmí začínat číslicí a mezera v něm být nemůže.

!! Prohoď hodnoty

V proměnné `a` je káva a v `b` čaj. Prohoď je pomocí třetí proměnné. Texty „káva“ a „čaj“ znovu nepiš.

? Představ si dvě sklenice a jednu prázdnou navíc. Nejdřív přelij `a` do prázdné.

```start
a = "káva"
b = "čaj"

print(a, b)
```
```reseni
a = "káva"
b = "čaj"
pomocna = a
a = b
b = pomocna
print(a, b)
```
```testy
# test: V `a` je čaj a v `b` káva
assert a == "čaj" and b == "káva", f"V a je {a}, v b je {b}."
# test: Texty jsi nepsal znovu
assert kod.count("káva") == 1 and kod.count("čaj") == 1, "Prohoď hodnoty, nepřepisuj je."
```

!! Peněženka

Začínáš s 500 Kč v proměnné `penize`. Utratíš 120, dostaneš 50 a zbytek rozdělíš na polovinu. Každý krok zapiš jako změnu proměnné `penize` a nakonec ji vypiš.

? Tři řádky ve tvaru `penize = penize …`. Dělení se zapisuje lomítkem.

```start
penize = 500
```
```reseni
penize = 500
penize = penize - 120
penize = penize + 50
penize = penize / 2
print(penize)
```
```testy
# test: Zbude 215
assert penize == 215, f"V proměnné je {penize}."
# test: Výsledek je vypsaný
assert "215" in vystup
```

?? Co je v `x` po řádcích `x = 5` a `x = x + 2`?
- 5
* 7
- Nastane chyba
= Pravá strana se spočítá se starou hodnotou a výsledek ji přepíše.

?? Co se stane s proměnnými po ukončení programu?
* Zmizí z paměti
- Uloží se do souboru
- Zůstanou pro příští spuštění
= Trvalé uložení musí program zařídit sám.

?? Které jméno proměnné je nejlepší?
- `x`
- `promenna1`
* `pocet_zaku`
= Jméno má napovědět, co v proměnné je.

=== zaklady-03-datové-typy 12

Každá hodnota má typ. Ten určuje, co s ní jde dělat. Čísla se násobí, texty se spojují.

- **celé číslo** (`int`): `42`, `-7`
- **desetinné číslo** (`float`): `3.14`, vždy s tečkou
- **text** (`str`): `"Ahoj"`
- **pravdivostní hodnota** (`bool`): `True` nebo `False`
- **kolekce**: víc hodnot pohromadě, třeba seznam `[1, 2, 3]`

```python
print(5 + 5)
print("5" + "5")
print(type(5).__name__, type("5").__name__)
```
```vystup
10
55
int str
```

`5` a `"5"` jsou různé věci. První je číslo, druhé text, který jako číslo jen vypadá.

## Převody

Text od uživatele nebo ze souboru je potřeba na číslo převést. Obráceně to jde také.

```python
vek = int("15")
print(vek + 1)
print("Je mi " + str(vek))
print(int(3.9))
```
```vystup
16
Je mi 15
3
```

`int()` desetinnou část zahodí, nezaokrouhluje. Zaokrouhlí `round()`.

## Nepřesná desetinná čísla

Počítač ukládá čísla ve dvojkové soustavě a desetina se v ní nedá zapsat přesně. Stejně jako třetina v desítkové.

```python
print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
```
```vystup
0.30000000000000004
0.3
```

Tohle není chyba Pythonu, dělají to skoro všechny jazyky. Peníze proto počítej v celých haléřích.

## Pravda a nepravda

Výsledkem porovnání je `bool`. Budeš ho potřebovat v podmínkách.

```python
print(7 > 3, 7 == 3)
```
```vystup
True False
```

!! Oprav součet

Čísla přišla jako texty, takže se místo sečtení spojila. Uprav výpočet, aby v `soucet` bylo číslo 30.

? Každý text převeď přes `int()` ještě před sčítáním.

```start
a = "10"
b = "20"
soucet = a + b
print(soucet)
```
```reseni
a = "10"
b = "20"
soucet = int(a) + int(b)
print(soucet)
```
```testy
# test: Součet je číslo 30
assert soucet == 30, f"V soucet je {soucet!r}."
# test: Vstupy zůstaly texty
assert a == "10" and b == "20"
```

!! Účet na korunu

Tři lidé dělí účet 1000 Kč. Do `kazdy` ulož, kolik celých korun zaplatí každý, a do `zbytek`, kolik korun zbude.

? Celočíselné dělení je `//`, zbytek po dělení `%`.

```start
ucet = 1000
lidi = 3
```
```reseni
ucet = 1000
lidi = 3
kazdy = ucet // lidi
zbytek = ucet % lidi
print(kazdy, zbytek)
```
```testy
# test: Každý zaplatí 333
assert kazdy == 333 and isinstance(kazdy, int), f"V kazdy je {kazdy!r}."
# test: Zbude 1
assert zbytek == 1
```

?? Co je `"2" + "3"`?
- 5
* `"23"`
- Chyba
= Oba operandy jsou texty, takže se spojí.

?? Jaký typ má výsledek `4 < 9`?
- `int`
- `str`
* `bool`
= Porovnání vrací `True` nebo `False`.

?? Proč `0.1 + 0.2` není přesně `0.3`?
* Desetinná čísla se ukládají ve dvojkové soustavě jen přibližně
- Python špatně sčítá
- Chybí uvozovky
= Odchylka je nepatrná, ale při porovnávání vadí.

=== zaklady-04-podmínky 14

Program bez podmínek udělá pokaždé totéž. Podmínka mu dovolí rozhodnout se podle situace.

```python
teplota = 31
if teplota > 30:
    print("Jdeme k vodě.")
elif teplota > 15:
    print("Jdeme ven.")
else:
    print("Zůstaneme doma.")
```
```vystup
Jdeme k vodě.
```

Větve se zkoušejí shora a provede se **jen první**, která platí. Odsazení říká, které řádky do větve patří. V jiných jazycích tuhle roli hrají složené závorky.

## Porovnání

- `==` rovná se, `!=` nerovná se
- `<`, `>`, `<=`, `>=`

>! Jedno `=` ukládá, dvě `==` porovnávají. Záměna je nejčastější začátečnická chyba vůbec.

## Skládání podmínek

- `and`: musí platit obě
- `or`: stačí jedna
- `not`: obrátí výsledek

```python
vek = 16
ma_listek = True
if vek >= 15 and ma_listek:
    print("Vstup povolen")
if not ma_listek:
    print("Kup si lístek")
```
```vystup
Vstup povolen
```

## Rozhodovací strom

Složitější rozhodování si nejdřív nakresli. Otázka je uzel, odpovědi jsou větve:

```text
Prší?
├── ano → Máš deštník?
│         ├── ano → jdi
│         └── ne  → počkej
└── ne  → jdi
```

Z nákresu často uvidíš, že jde podmínky zjednodušit: „počkej“ platí jen tehdy, když prší **a** nemáš deštník.

!! Vstupné

Dopiš funkci `vstupne(vek)`, která vrátí cenu: do 5 let včetně 0, do 17 let včetně 80, od 65 let 100, ostatní 160.

? Zkoušej věk od nejnižší hranice: `if vek <= 5`, `elif vek <= 17`, `elif vek >= 65`, `else`.

```start
def vstupne(vek):
    return 160
```
```reseni
def vstupne(vek):
    if vek <= 5:
        return 0
    elif vek <= 17:
        return 80
    elif vek >= 65:
        return 100
    else:
        return 160
```
```testy
# test: Malé děti zdarma, i přesně v 5 letech
assert vstupne(3) == 0 and vstupne(5) == 0
# test: Od 6 do 17 let 80 Kč
assert vstupne(6) == 80 and vstupne(17) == 80
# test: Dospělí 160 Kč
assert vstupne(18) == 160 and vstupne(64) == 160
# test: Od 65 let 100 Kč
assert vstupne(65) == 100
```

!! Jít ven?

Napiš funkci `jit_ven(prsi, destnik)`, která vrátí `True`, když máš jít ven podle rozhodovacího stromu z lekce.

? Ven jdeš, když neprší, nebo když máš deštník. Stačí jeden řádek s `or`.

```start
def jit_ven(prsi, destnik):
    return False
```
```reseni
def jit_ven(prsi, destnik):
    return not prsi or destnik
```
```testy
# test: Když neprší, jdeš vždy
assert jit_ven(False, False) and jit_ven(False, True)
# test: V dešti jen s deštníkem
assert jit_ven(True, True) and not jit_ven(True, False)
```

?? Kolik větví `if / elif / else` se provede?
- Všechny, které platí
* Nejvýš jedna
- Vždy první a poslední
= Po první platné větvi se zbytek přeskočí.

?? Kdy platí `a and b`?
* Když platí obě
- Když platí aspoň jedna
- Když neplatí žádná
= Pro „aspoň jedna“ slouží `or`.

?? Co znamená `x == 5`?
- Ulož do x pětku
* Zeptej se, jestli je v x pětka
- Totéž co `x = 5`
= Dvě rovnítka porovnávají, jedno ukládá.

=== zaklady-05-smyčky 14

Opakování je práce pro počítač. **Smyčka** provede stejný blok víckrát. Jednomu průchodu se říká **iterace**.

## Předem víš kolikrát: for

```python
for i in range(3):
    print("kolo", i)

for jidlo in ["polévka", "řízek"]:
    print(jidlo)
```
```vystup
kolo 0
kolo 1
kolo 2
polévka
řízek
```

`range(3)` dá čísla 0, 1, 2. Programátoři počítají od nuly. `range(1, 11)` dá čísla od 1 do 10, horní mez se nepočítá.

## Dokud něco platí: while

```python
uspory = 100
mesice = 0
while uspory < 500:
    uspory = uspory + 150
    mesice = mesice + 1
print(mesice, uspory)
```
```vystup
3 550
```

Podmínka se ověřuje před každým kolem. Některé jazyky znají i `do-while`, které ověřuje až po něm, a proto proběhne vždy aspoň jednou. V Pythonu ho nahradí `while True` a `break`.

>! Když se podmínka nikdy nezmění, vznikne nekonečná smyčka. Uvnitř `while` musí být něco, co ho jednou ukončí.

## Vzor: sbírání výsledku

Většina smyček dělá totéž. Před smyčkou si připraví proměnnou, uvnitř ji mění a po smyčce ji použije.

```python
soucet = 0
for cislo in [4, 8, 15]:
    soucet = soucet + cislo
print(soucet)
```
```vystup
27
```

Stejně se hledá maximum, počítají výskyty nebo skládá text.

!! Největší číslo

Najdi ve smyčce největší číslo ze seznamu `cisla` a ulož ho do `nejvetsi`. Funkci `max` nepoužívej.

? Začni s `nejvetsi = cisla[0]`. Uvnitř smyčky ho přepiš pokaždé, když narazíš na větší.

```start
cisla = [12, 45, 7, 89, 23]
nejvetsi = 0
```
```reseni
cisla = [12, 45, 7, 89, 23]
nejvetsi = cisla[0]
for c in cisla:
    if c > nejvetsi:
        nejvetsi = c
print(nejvetsi)
```
```testy
# test: Největší je 89
assert nejvetsi == 89, f"Vyšlo {nejvetsi}."
# test: Hledá smyčkou, ne funkcí `max`
assert "for " in kod and "max(" not in kod
```

!! Skládání papíru

Papír je silný 0,1 mm. Každým přeložením se tloušťka zdvojnásobí. Do `prelozeni` spočítej, kolikrát ho musíš přeložit, aby byl vyšší než Sněžka (1 603 000 mm).

? `while tloustka <= 1603000:` a uvnitř zdvojnásob tloušťku a přičti jedno přeložení.

```start
tloustka = 0.1
prelozeni = 0
```
```reseni
tloustka = 0.1
prelozeni = 0
while tloustka <= 1603000:
    tloustka = tloustka * 2
    prelozeni = prelozeni + 1
print(prelozeni)
```
```testy
# test: Stačí 24 přeložení
assert prelozeni == 24, f"Vyšlo {prelozeni}."
# test: Použil jsi smyčku `while`
assert "while" in kod
```

?? Která čísla dá `range(1, 5)`?
- 1, 2, 3, 4, 5
* 1, 2, 3, 4
- 0, 1, 2, 3, 4
= Horní mez do rozsahu nepatří.

?? Kdy použít `while` místo `for`?
* Když předem nevíš, kolikrát se bude opakovat
- Když je kol víc než deset
- Když počítáš s textem
= `for` je na známý počet kol nebo procházení kolekce.

?? Co je iterace?
- Druh proměnné
* Jeden průchod smyčkou
- Konec smyčky
= Smyčka přes tři prvky má tři iterace.

=== zaklady-06-funkce 14

Funkce je pojmenovaný kus programu. Napíšeš ho jednou a používáš, kolikrát chceš.

```python
def pozdrav(jmeno):
    return "Ahoj, " + jmeno + "!"

print(pozdrav("Evo"))
print(pozdrav("Jane"))
```
```vystup
Ahoj, Evo!
Ahoj, Jane!
```

- `jmeno` je **parametr**, místo pro vstup
- `"Evo"` je **argument**, konkrétní hodnota při volání
- `return` určí **návratovou hodnotu**, výsledek

Funkce je jako automat na kávu: něco vhodíš, něco vypadne a co je uvnitř, tě nezajímá.

## Return a print

`print` ukáže hodnotu člověku. `return` ji předá zpět programu, který s ní může dál počítat. Funkce, která jen vypisuje, se nedá použít ve výpočtu.

```python
def dvojnasobek(x):
    return x * 2

print(dvojnasobek(5) + dvojnasobek(10))
```
```vystup
30
```

## Rozklad úlohy

Velký úkol rozděl na malé funkce. Každá má dělat jednu věc a její jméno říct jakou.

```python
def cena_celkem(kusu, cena):
    return kusu * cena

def sleva(castka):
    return castka * 0.9 if castka >= 1000 else castka

def uctenka(kusu, cena):
    return "K úhradě: " + str(sleva(cena_celkem(kusu, cena))) + " Kč"

print(uctenka(3, 500))
```
```vystup
K úhradě: 1350.0 Kč
```

Když se změní výše slevy, upravíš jediné místo.

> Kopíruješ potřetí stejný kus kódu? Udělej z něj funkci.

!! Obsah a obvod

Napiš funkce `obsah(a, b)` a `obvod(a, b)` pro obdélník. Obě výsledek **vrátí**, nic nevypisují.

? Obvod je `2 * (a + b)`. Nezapomeň na `return`.

```start
def obsah(a, b):
    print(a * b)
```
```reseni
def obsah(a, b):
    return a * b

def obvod(a, b):
    return 2 * (a + b)
```
```testy
# test: Obsah 3 × 4 je 12
assert obsah(3, 4) == 12, "Vrací funkce výsledek přes return?"
# test: Obvod 3 × 4 je 14
assert obvod(3, 4) == 14
# test: Funkce nic nevypisují
assert "print" not in kod
```

!! Převod teploty

Napiš `na_celsia(f)` podle vzorce (f − 32) · 5 / 9. Pak napiš `popis(f)`, která teplotu převede pomocí první funkce a vrátí `"mrzne"`, když je pod nulou, jinak `"nemrzne"`.

? Ve funkci `popis` zavolej `na_celsia(f)` a výsledek porovnej s nulou.

```start
def na_celsia(f):
    return f
```
```reseni
def na_celsia(f):
    return (f - 32) * 5 / 9

def popis(f):
    if na_celsia(f) < 0:
        return "mrzne"
    return "nemrzne"
```
```testy
# test: 212 °F je 100 °C a 32 °F je 0 °C
assert na_celsia(212) == 100 and na_celsia(32) == 0
# test: Při 20 °F mrzne, při 50 °F ne
assert popis(20) == "mrzne" and popis(50) == "nemrzne"
# test: `popis` používá `na_celsia`
assert kod.count("na_celsia(") >= 2
```

?? Co dělá `return`?
- Vypíše hodnotu
* Předá výsledek tomu, kdo funkci zavolal
- Spustí funkci znovu
= Zároveň funkci ukončí.

?? Co je parametr?
* Proměnná, do které funkce dostane vstup
- Výsledek funkce
- Jméno funkce
= Konkrétní hodnotě při volání se říká argument.

?? Proč dělit program na funkce?
- Program pak běží rychleji
* Každá část jde samostatně napsat, otestovat a opravit
- Bez funkcí program nefunguje
= Navíc se nic nemusí psát dvakrát.

=== zaklady-07-pole-a-seznamy 13

Třicet žáků nebudeš ukládat do třiceti proměnných. **Pole** drží víc hodnot pod jedním jménem a každá má své číslo, **index**. V Pythonu se mu říká seznam.

```python
jmena = ["Eva", "Jan", "Iva"]
print(jmena[0], jmena[2])
print(len(jmena))
```
```vystup
Eva Iva
3
```

Indexy začínají nulou. Seznam o třech prvcích má indexy 0, 1, 2. Dotaz na `jmena[3]` skončí chybou.

## Proč od nuly

Pole leží v paměti jako řada stejně velkých přihrádek. Index říká, o kolik přihrádek se posunout od začátku. První prvek je posunutý o nula. Počítač tak na libovolný prvek dosáhne okamžitě, ať je pole jakkoli dlouhé.

## Základní operace

```python
s = [10, 20, 30]
s[1] = 25          # změna
s.append(40)       # přidání na konec
s.insert(0, 5)     # vložení na začátek
s.pop()            # odebrání posledního
s.remove(30)       # odebrání podle hodnoty
print(s, 25 in s)
```
```vystup
[5, 10, 25] True
```

Přidat na konec je levné. Vložit na začátek je drahé, protože se všechny ostatní prvky musí posunout.

## Procházení

```python
teploty = [18, 22, 25, 19]
teple = 0
for t in teploty:
    if t > 20:
        teple = teple + 1
print("teplých dnů:", teple)
```
```vystup
teplých dnů: 2
```

V jazycích jako C nebo Java má pole pevnou velikost a jeden typ prvků. Seznam v Pythonu roste sám.

!! Úprava seznamu

Seznam `nakup` uprav takhle: první položku změň na `"rohlíky"`, na konec přidej `"sýr"` a odeber `"cola"`.

? `nakup[0] = …`, `append` a `remove`.

```start
nakup = ["chleba", "cola", "máslo"]
```
```reseni
nakup = ["chleba", "cola", "máslo"]
nakup[0] = "rohlíky"
nakup.append("sýr")
nakup.remove("cola")
print(nakup)
```
```testy
# test: V seznamu jsou rohlíky, máslo a sýr
assert nakup == ["rohlíky", "máslo", "sýr"], nakup
# test: Seznam jsi upravil, ne přepsal
assert kod.count("[\"") <= 1 and "append" in kod
```

!! Otoč pole

Napiš funkci `otoc(pole)`, která vrátí nový seznam s prvky v opačném pořadí. Nepoužij `reversed`, `.reverse` ani `[::-1]`.

? Projdi pole a každý prvek vlož na začátek nového: `novy.insert(0, prvek)`.

```start
def otoc(pole):
    return pole
```
```reseni
def otoc(pole):
    novy = []
    for prvek in pole:
        novy.insert(0, prvek)
    return novy
```
```testy
# test: Otočí čísla
assert otoc([1, 2, 3]) == [3, 2, 1]
# test: Zvládne prázdné pole
assert otoc([]) == []
# test: Původní pole nezmění
p = [1, 2]; otoc(p); assert p == [1, 2]
# test: Bez hotových nástrojů
assert "revers" not in kod and "::-1" not in kod
```

?? Jaký index má poslední prvek pole o pěti prvcích?
- 5
* 4
- 0
= Indexuje se od nuly, takže poslední je délka minus jedna.

?? Proč je čtení `pole[1000]` stejně rychlé jako `pole[0]`?
* Umístění prvku se z indexu rovnou spočítá
- Počítač si pole seřadí
- Není, je tisíckrát pomalejší
= Prvky leží v paměti v řadě za sebou.

?? Která operace na dlouhém poli je nejpomalejší?
- Přidání na konec
- Čtení podle indexu
* Vložení na začátek
= Všechny prvky se musí o jedno místo posunout.
