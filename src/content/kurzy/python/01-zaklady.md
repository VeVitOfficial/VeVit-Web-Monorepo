@ První kroky

=== python-01-ahoj-světe 10

Program je seznam příkazů, které počítač provede shora dolů, jeden po druhém. Pro první program v Pythonu stačí jediný: `print()` vypíše na obrazovku to, co mu dáš do závorek.

```python
print("Ahoj, světe!")
```
```vystup
Ahoj, světe!
```

Text musí být v uvozovkách, aby Python poznal, že nejde o příkaz. Uvozovky můžou být dvojité i jednoduché, jen musí být na obou koncích stejné. Text v uvozovkách se nazývá **řetězec**.

## Víc hodnot najednou

Do `print()` můžeš dát víc hodnot oddělených čárkou. Python mezi ně sám vloží mezeru. Čísla píšeš bez uvozovek a můžeš s nimi rovnou počítat.

```python
print("Dnes je mi", 16, "let")
print("Za rok mi bude", 16 + 1)
print()
print("Konec")
```
```vystup
Dnes je mi 16 let
Za rok mi bude 17

Konec
```

Prázdné `print()` vypíše prázdný řádek. Každý `print()` jinak začíná na novém řádku.

## Komentáře

Všechno od znaku `#` do konce řádku Python přeskočí. Komentáře píšeš pro lidi: vysvětlují, **proč** tam kód je.

```python
# Pozdrav pro nové hráče
print("Vítej ve hře")  # tohle uvidí jako první
```
```vystup
Vítej ve hře
```

>! Python rozlišuje velká a malá písmena. `Print("ahoj")` skončí chybou, protože příkaz se jmenuje `print`.

!! Vizitka

Vypiš přesně tyto tři řádky:

`Jmenuji se Eva`
`Bydlím v Brně`
`Programuji v Pythonu`

? Na každý řádek použij jeden `print()`. Texty patří do uvozovek.

```start
print("Jmenuji se Eva")
```
```reseni
print("Jmenuji se Eva")
print("Bydlím v Brně")
print("Programuji v Pythonu")
```
```testy
# test: Program vypíše tři řádky
r = vystup.strip().split("\n")
assert len(r) == 3, f"Řádků je {len(r)}."
# test: Texty jsou správně
assert vystup.split("\n")[:3] == ["Jmenuji se Eva", "Bydlím v Brně", "Programuji v Pythonu"], "Zkontroluj každé písmeno a mezeru."
```

!! Oprav chyby

Program má vypsat dva řádky, ale jsou v něm dvě chyby. Spusť ho, přečti si, co Python hlásí, a oprav je.

? První chyba je v názvu příkazu, druhá v uvozovkách.

```start
Print("Start")
print("Cíl')
```
```reseni
print("Start")
print("Cíl")
```
```testy
# test: Vypíše Start a Cíl
assert vystup.split() == ["Start", "Cíl"], f"Program vypsal: {vystup!r}"
```

?? Co vypíše `print("3 + 4")`?
* `3 + 4`
- `7`
- Nic, je to chyba
= V uvozovkách je text, takže ho Python vypíše tak, jak je. Sečetl by až `print(3 + 4)`.

?? K čemu je znak `#`?
- Vypíše text tučně
* Zbytek řádku Python přeskočí
- Ukončí program
= Za `#` je komentář pro lidi, program ho ignoruje.

?? Který řádek skončí chybou?
- `print('Ahoj')`
- `print("Ahoj", 5)`
* `print(Ahoj)`
= Bez uvozovek Python hledá proměnnou jménem `Ahoj`, a ta neexistuje.

=== python-02-proměnné-a-datové-typy 15

Proměnná je pojmenovaná hodnota. Vytvoříš ji znakem `=`: vlevo je jméno, vpravo hodnota. Kdykoli pak jméno napíšeš, Python místo něj použije uloženou hodnotu.

```python
jmeno = "Tomáš"
body = 120
print(jmeno, "má", body, "bodů")

body = body + 30
print("Teď má", body)
```
```vystup
Tomáš má 120 bodů
Teď má 150
```

Řádek `body = body + 30` není rovnice. Python nejdřív spočítá pravou stranu (120 + 30) a výsledek uloží zpátky pod jméno `body`.

## Čtyři základní typy

- `int` je celé číslo: `42`, `-7`
- `float` je desetinné číslo, píše se s tečkou: `3.14`
- `str` je text: `"Praha"`
- `bool` je pravda, nebo nepravda: `True`, `False`

Typ zjistíš funkcí `type()`.

```python
print(type(42))
print(type(3.5))
print(type("42"))
print(type(True))
```
```vystup
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
```

`42` a `"42"` nejsou totéž. První je číslo, druhé text složený ze dvou znaků. Sečíst text s číslem Python odmítne.

## Převody

Typ změníš funkcí se jménem cílového typu.

```python
text = "15"
print(int(text) + 5)
print("Mám " + str(20) + " korun")
print(int(9.99))
print(float("2.5") * 2)
```
```vystup
20
Mám 20 korun
9
5.0
```

>! `int(9.99)` nezaokrouhluje, jen odřízne desetinnou část. Na zaokrouhlení je `round()`.

## Jména proměnných

Jméno smí obsahovat písmena, číslice a podtržítko a nesmí začínat číslicí. V Pythonu se víceslovná jména píšou s podtržítkem: `pocet_zivotu`. Dobré jméno říká, co v proměnné je. Po měsíci bude `cena_listku` srozumitelná, `x2` ne.

!! Vstupenka

Vytvoř proměnné `film` s textem `Matrix`, `cena` s číslem `189` a `sleva` s hodnotou `True`. Pak vytvoř `cena_pro_dva`, kterou spočítáš z proměnné `cena`.

? `cena_pro_dva = cena * 2`

```start
film = "Matrix"
```
```reseni
film = "Matrix"
cena = 189
sleva = True
cena_pro_dva = cena * 2
print(film, cena_pro_dva)
```
```testy
# test: `film` je text Matrix
assert film == "Matrix"
# test: `cena` je celé číslo 189
assert type(cena) is int and cena == 189, "cena má být číslo bez uvozovek."
# test: `sleva` je typu bool
assert sleva is True, "Hodnota True se píše s velkým T a bez uvozovek."
# test: `cena_pro_dva` se počítá z ceny
assert cena_pro_dva == 378
assert "378" not in kod, "Cenu pro dva nech spočítat Python."
```

!! Text na číslo

V proměnných `a` a `b` jsou čísla uložená jako text. Do proměnné `soucet` ulož jejich číselný součet.

? Každou proměnnou převeď funkcí `int()`.

```start
a = "12"
b = "30"
soucet = a + b
print(soucet)
```
```reseni
a = "12"
b = "30"
soucet = int(a) + int(b)
print(soucet)
```
```testy
# test: `soucet` je číslo 42
assert soucet == 42, f"soucet je {soucet!r}"
```

?? Jaký typ má hodnota `"3.14"`?
- `float`
* `str`
- `int`
= Rozhodují uvozovky. Cokoli je v nich, je text.

?? Co bude v `x` po řádcích `x = 5` a `x = x + 2`?
* `7`
- `5`
- Python ohlásí chybu, protože rovnice neplatí
= `=` je přiřazení: spočítá se pravá strana a výsledek přepíše původní hodnotu.

?? Které jméno proměnné je neplatné?
- `hrac_2`
* `2_hrac`
- `_hrac`
= Jméno nesmí začínat číslicí.

=== python-03-základní-operace 15

Python počítá jako kalkulačka, včetně přednosti násobení před sčítáním a závorek.

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
print(7 / 2)
print(7 // 2)
print(7 % 2)
print(2 ** 10)
```
```vystup
14
20
3.5
3
1
1024
```

- `/` dělí a výsledek je vždy desetinné číslo
- `//` dělí celočíselně, zaokrouhluje dolů
- `%` je zbytek po dělení
- `**` je mocnina

Zbytek po dělení se hodí častěji, než vypadá. `cislo % 2 == 0` znamená sudé číslo a `minuty % 60` kolik minut přebývá přes celé hodiny.

```python
minuty = 135
print(minuty // 60, "h", minuty % 60, "min")
```
```vystup
2 h 15 min
```

## Zkrácený zápis

Místo `body = body + 10` se píše `body += 10`. Stejně fungují `-=`, `*=` a `/=`.

## Operace s textem

Texty jde sčítat a násobit celým číslem.

```python
print("Ha" * 3 + "!")
print("-" * 20)
```
```vystup
HaHaHa!
--------------------
```

## f-řetězce

Když chceš do textu vložit hodnotu, napiš před uvozovky `f` a proměnnou dej do složených závorek. Za dvojtečkou jde určit formát: `.2f` znamená dvě desetinná místa.

```python
jmeno = "Lenka"
cena = 1249.5
print(f"{jmeno} zaplatí {cena:.2f} Kč")
print(f"S DPH je to {cena * 1.21:.0f} Kč")
```
```vystup
Lenka zaplatí 1249.50 Kč
S DPH je to 1512 Kč
```

> `print(f"{cena=}")` vypíše jméno i hodnotu proměnné. Šikovné při hledání chyb.

>! Desetinná čísla nejsou v počítači přesná: `0.1 + 0.2` dá `0.30000000000000004`. Peníze proto počítej v haléřích, nebo výsledek zaokrouhli.

!! Rozděl účet

Účet v restauraci je `ucet` korun, přidáte spropitné `spropitne` procent a dělí se mezi `lidi` lidí. Spočítej `na_osobu` a vypiš přesně `Každý zaplatí 275.00 Kč`.

? Účet se spropitným je `ucet * (1 + spropitne / 100)`. Výpis udělej f-řetězcem s `:.2f`.

```start
ucet = 1000
spropitne = 10
lidi = 4
```
```reseni
ucet = 1000
spropitne = 10
lidi = 4
na_osobu = ucet * (1 + spropitne / 100) / lidi
print(f"Každý zaplatí {na_osobu:.2f} Kč")
```
```testy
# test: `na_osobu` je 275
assert abs(na_osobu - 275) < 0.001, f"na_osobu je {na_osobu}"
# test: Výpis má dvě desetinná místa
assert vystup.strip() == "Každý zaplatí 275.00 Kč", f"Program vypsal: {vystup.strip()}"
```

!! Sekundy na čas

Převeď `celkem` sekund na hodiny, minuty a sekundy. Ulož je do `h`, `m` a `s`.

? Hodiny jsou `celkem // 3600`. Ze zbytku `celkem % 3600` spočítej minuty a sekundy.

```start
celkem = 7384
```
```reseni
celkem = 7384
h = celkem // 3600
m = celkem % 3600 // 60
s = celkem % 60
print(f"{h}:{m}:{s}")
```
```testy
# test: 7384 sekund jsou 2 h 3 min 4 s
assert (h, m, s) == (2, 3, 4), f"Vyšlo {h} h {m} min {s} s."
```

?? Kolik je `17 % 5`?
- `3`
* `2`
- `3.4`
= 5 se do 17 vejde třikrát (15) a zbývají 2.

?? Jaký je výsledek `10 / 2`?
- `5`
* `5.0`
- `"5"`
= Operátor `/` vrací vždy `float`, i když dělení vyjde beze zbytku.

?? Co vypíše `print(f"{2 + 3}")`?
* `5`
- `2 + 3`
- `{2 + 3}`
= Ve složených závorkách f-řetězce se výraz vypočítá.

=== python-04-podmínky-ifelse 15

Podmínka rozhodne, která část programu se provede. Za `if` je výraz, který vyjde `True`, nebo `False`, pak dvojtečka. Řádky, které do větve patří, jsou **odsazené** čtyřmi mezerami.

```python
vek = 16
if vek >= 18:
    print("Můžeš volit")
elif vek >= 15:
    print("Máš občanku, ale volit ještě nemůžeš")
else:
    print("Zatím nic")
print("Konec")
```
```vystup
Máš občanku, ale volit ještě nemůžeš
Konec
```

Python projde větve shora a provede **první**, která platí. Ostatní přeskočí. `elif` i `else` jsou nepovinné a `elif` může být víc.

## Porovnávání

- `==` rovná se, `!=` nerovná se
- `<`, `<=`, `>`, `>=`
- `in` zjistí, jestli je něco uvnitř: `"a" in "ahoj"`

>! Jedno `=` ukládá do proměnné, dvě `==` porovnávají. Zapsat `if vek = 18:` je syntaktická chyba.

## Spojování podmínek

`and` platí, když platí obě strany, `or`, když aspoň jedna, a `not` výsledek obrátí. Rozsah jde v Pythonu zapsat jako v matematice.

```python
teplota = 22
prsi = False
if 18 <= teplota <= 26 and not prsi:
    print("Jdeme ven")

heslo = ""
if not heslo:
    print("Heslo je prázdné")
```
```vystup
Jdeme ven
Heslo je prázdné
```

Druhá podmínka využívá toho, že prázdný text, nula a prázdný seznam se v podmínce chovají jako `False`. Všechno ostatní jako `True`.

## Vstup od uživatele

`input()` počká, až uživatel něco napíše, a vrátí to vždy jako **text**. Číslo z něj uděláš přes `int()`.

```python vstup=7
cislo = int(input("Zadej číslo: "))
if cislo % 2 == 0:
    print("sudé")
else:
    print("liché")
```
```vystup
Zadej číslo: 7
liché
```

!! Známka z testu

Program načte počet bodů a vypíše známku: 90 a víc je `1`, 75 a víc `2`, 50 a víc `3`, 30 a víc `4`, jinak `5`. Vypiš jen číslo.

? Začni od nejvyšší hranice. Když neplatí `body >= 90`, stačí v další větvi `elif body >= 75`.

```start
body = int(input())
```
```vstup
80
```
```reseni
body = int(input())
if body >= 90:
    print(1)
elif body >= 75:
    print(2)
elif body >= 50:
    print(3)
elif body >= 30:
    print(4)
else:
    print(5)
```
```testy
# test: 95 bodů je jednička
assert (await spust(95)).split()[-1] == "1"
# test: Hranice 90, 75, 50 a 30 patří k lepší známce
for b, z in [(90, "1"), (75, "2"), (50, "3"), (30, "4")]:
    assert (await spust(b)).split()[-1] == z, f"Pro {b} bodů čekám {z}."
# test: 89 je dvojka a 0 pětka
assert (await spust(89)).split()[-1] == "2" and (await spust(0)).split()[-1] == "5"
```

!! Uhodni číslo

Tajné číslo je `42`. Program načte tip a vypíše `Trefa`, `Málo`, nebo `Moc`. Když je tip mimo rozsah 1 až 100, vypíše `Mimo rozsah`.

? Nejdřív ověř rozsah: `if tip < 1 or tip > 100:`. Pak porovnávej s tajným číslem.

```start
tajne = 42
tip = int(input())
```
```vstup
50
```
```reseni
tajne = 42
tip = int(input())
if tip < 1 or tip > 100:
    print("Mimo rozsah")
elif tip == tajne:
    print("Trefa")
elif tip < tajne:
    print("Málo")
else:
    print("Moc")
```
```testy
# test: 42 je trefa
assert (await spust(42)).strip() == "Trefa"
# test: 10 je málo, 99 moc
assert (await spust(10)).strip() == "Málo" and (await spust(99)).strip() == "Moc"
# test: 0 a 101 jsou mimo rozsah
assert (await spust(0)).strip() == (await spust(101)).strip() == "Mimo rozsah"
```

?? Co vrátí `input()`, když uživatel napíše 5?
- Číslo `5`
* Text `"5"`
- Hodnotu `True`
= `input()` vrací vždy `str`. Pro počítání ho převeď přes `int()`.

?? Kolik větví se provede v bloku `if` / `elif` / `elif` / `else`?
* Právě jedna
- Všechny, jejichž podmínka platí
- Žádná, pokud neplatí první `if`
= Provede se první platná větev, nebo `else`. Další se už nezkouší.

?? Kdy platí `a > 0 and b > 0`?
- Když je kladné aspoň jedno číslo
* Když jsou kladná obě
- Když je kladný jejich součet
= `and` vyžaduje pravdu na obou stranách. „Aspoň jedno“ vyjádří `or`.

=== python-05-smyčka-for 15

Smyčka `for` zopakuje odsazený blok pro každý prvek. Do proměnné za `for` se postupně ukládají jednotlivé prvky.

```python
for mesto in ["Praha", "Brno", "Ostrava"]:
    print("Jedeme do města", mesto)

for pismeno in "abc":
    print(pismeno)
```
```vystup
Jedeme do města Praha
Jedeme do města Brno
Jedeme do města Ostrava
a
b
c
```

## range()

Když chceš opakovat podle počtu, použij `range()`. Začíná od nuly a **horní mez do rozsahu nepatří**.

- `range(5)` dá 0, 1, 2, 3, 4
- `range(2, 6)` dá 2, 3, 4, 5
- `range(10, 0, -5)` dá 10, 5

```python
soucet = 0
for i in range(1, 5):
    soucet += i
    print(f"po přičtení {i}: {soucet}")
```
```vystup
po přičtení 1: 1
po přičtení 2: 3
po přičtení 3: 6
po přičtení 4: 10
```

Tohle je vzor, který budeš psát pořád: před smyčkou si připravíš proměnnou a uvnitř do ní něco přidáváš.

## Vnořené smyčky

Smyčka může být uvnitř smyčky. Vnitřní proběhne celá pro každý krok vnější.

```python
for radek in range(1, 4):
    for sloupec in range(1, 5):
        print(f"{radek * sloupec:3}", end="")
    print()
```
```vystup
  1  2  3  4
  2  4  6  8
  3  6  9 12
```

`end=""` říká `print()`, aby na konci neodřádkoval. `:3` zarovná číslo na tři znaky.

## enumerate a zip

`enumerate()` přidá k prvkům pořadové číslo, `zip()` prochází dva seznamy zároveň.

```python
jmena = ["Ota", "Iva"]
body = [12, 19]
for poradi, jmeno in enumerate(jmena, start=1):
    print(f"{poradi}. {jmeno}")
for jmeno, b in zip(jmena, body):
    print(jmeno, b)
```
```vystup
1. Ota
2. Iva
Ota 12
Iva 19
```

!! Součet sudých

Sečti všechna sudá čísla od 1 do 100 včetně. Výsledek ulož do proměnné `soucet`.

? Buď projdi `range(1, 101)` a sudá vyber podmínkou, nebo použij krok: `range(2, 101, 2)`.

```start
soucet = 0
```
```reseni
soucet = 0
for i in range(2, 101, 2):
    soucet += i
print(soucet)
```
```testy
# test: Součet je 2550
assert soucet == 2550, f"Vyšlo {soucet}. Patří do rozsahu i stovka?"
# test: Počítá smyčka
assert "for" in kod, "Použij smyčku for."
```

!! Pyramida

Načti výšku a vykresli pyramidu z hvězdiček. Pro výšku 3 vypadá takhle (před hvězdičkami jsou mezery, za nimi nic):

`  *`
` ***`
`*****`

? Na řádku `i` (od 1) je `vyska - i` mezer a `2 * i - 1` hvězdiček. Text jde násobit číslem.

```start
vyska = int(input())
```
```vstup
3
```
```reseni
vyska = int(input())
for i in range(1, vyska + 1):
    print(" " * (vyska - i) + "*" * (2 * i - 1))
```
```testy
# test: Výška 3
o = [r.rstrip() for r in (await spust(3)).rstrip().split("\n")]
assert o == ["  *", " ***", "*****"], "Zkontroluj počet mezer a hvězdiček."
# test: Výška 5 má pět řádků a poslední devět hvězdiček
o = (await spust(5)).rstrip().split("\n")
assert len(o) == 5 and o[-1].strip() == "*" * 9 and o[0].rstrip() == "    *"
```

?? Která čísla dá `range(3, 7)`?
* 3, 4, 5, 6
- 3, 4, 5, 6, 7
- 4, 5, 6
= Dolní mez do rozsahu patří, horní ne.

?? Kolikrát se provede vnitřní blok dvou vnořených smyček `range(3)` a `range(4)`?
- 7
* 12
- 4
= Vnitřní smyčka proběhne čtyřikrát pro každý ze tří kroků vnější.

?? K čemu je `enumerate()`?
- Seřadí prvky
* Dodá k prvkům pořadová čísla
- Spočítá součet
= Vrací dvojice (pořadí, prvek), takže si nemusíš vést vlastní počítadlo.

=== python-06-smyčka-while 15

`for` použiješ, když víš, čím procházíš. `while` opakuje blok, **dokud platí podmínka**. Hodí se, když počet opakování předem neznáš.

```python
penize = 1000
rok = 0
while penize < 1500:
    penize *= 1.1
    rok += 1
print(f"Za {rok} let bude na účtu {penize:.0f} Kč")
```
```vystup
Za 5 let bude na účtu 1611 Kč
```

Uvnitř se musí měnit něco, na čem podmínka závisí. Jinak smyčka nikdy neskončí.

>! Nekonečnou smyčku v terminálu zastavíš klávesami Ctrl+C. Tady na webu ji po deseti sekundách zastaví spouštěč.

## break a continue

`break` smyčku hned ukončí, `continue` přeskočí zbytek bloku a pokračuje dalším kolem. Oba fungují i ve `for`.

```python vstup=pes|kočka|konec
while True:
    slovo = input("Slovo: ")
    if slovo == "konec":
        break
    print(slovo.upper())
print("Hotovo")
```
```vystup
Slovo: pes
PES
Slovo: kočka
KOČKA
Slovo: konec
Hotovo
```

`while True` s `break` uvnitř je běžný způsob, jak číst vstup, dokud uživatel neřekne dost.

```python
for i in range(1, 8):
    if i % 3 == 0:
        continue
    print(i, end=" ")
```
```vystup
1 2 4 5 7 
```

## else u smyčky

Smyčka může mít větev `else`. Provede se, jen když smyčka doběhla do konce **bez** `break`. Využiješ ji při hledání.

```python
cislo = 29
for delitel in range(2, cislo):
    if cislo % delitel == 0:
        print("Dělí ho", delitel)
        break
else:
    print(cislo, "je prvočíslo")
```
```vystup
29 je prvočíslo
```

!! Pokladna

Program čte ceny po jedné, dokud nepřijde prázdný řádek. Pak vypíše `Celkem 90 Kč` se správným součtem.

? Načti řádek do proměnné. Když je to `""`, ukonči smyčku pomocí `break`, jinak přičti `int(radek)`.

```start
celkem = 0
```
```vstup
25
65

```
```reseni
celkem = 0
while True:
    radek = input()
    if radek == "":
        break
    celkem += int(radek)
print(f"Celkem {celkem} Kč")
```
```testy
# test: 25 a 65 dá 90
assert (await spust(25, 65, "")).strip().split("\n")[-1] == "Celkem 90 Kč"
# test: Bez nákupu je součet 0
assert (await spust("")).strip().split("\n")[-1] == "Celkem 0 Kč"
# test: Funguje i pět položek
assert (await spust(1, 2, 3, 4, 5, "")).strip().split("\n")[-1] == "Celkem 15 Kč"
```

!! Collatzova posloupnost

Začni číslem `n`. Dokud není 1, opakuj: sudé číslo vyděl dvěma, liché vynásob třemi a přičti 1. Do proměnné `kroky` spočítej, kolik kroků to trvalo.

? Používej celočíselné dělení `//`, ať z čísla nevznikne `float`.

```start
n = 27
kroky = 0
```
```reseni
n = 27
kroky = 0
while n != 1:
    if n % 2 == 0:
        n //= 2
    else:
        n = 3 * n + 1
    kroky += 1
print(kroky)
```
```testy
# test: Z čísla 27 je to 111 kroků
assert kroky == 111, f"Vyšlo {kroky}."
# test: Na konci je n rovno 1
assert n == 1
```

?? Kdy zvolit `while` místo `for`?
* Když předem nevím, kolikrát se bude opakovat
- Když procházím seznam
- Když chci rychlejší program
= Na procházení a pevný počet opakování je `for`, na čekání na podmínku `while`.

?? Co udělá `continue`?
- Ukončí celou smyčku
* Přejde rovnou na další opakování
- Začne smyčku od začátku
= Zbytek bloku se v tomto kole přeskočí. Smyčku ukončuje `break`.

?? Kdy se provede `else` u smyčky?
- Vždy po jejím konci
* Když smyčka neskončila příkazem `break`
- Když podmínka neplatila hned napoprvé
= Proto se hodí na „prošel jsem všechno a nenašel“.

@ Data a kolekce

=== python-07-seznamy-list 18

Seznam drží víc hodnot v daném pořadí. Prvky mají indexy a ty začínají **nulou**. Záporný index počítá od konce.

```python
nakup = ["mléko", "chleba", "sýr"]
print(nakup[0])
print(nakup[-1])
print(len(nakup))
nakup[1] = "rohlíky"
print(nakup)
```
```vystup
mléko
sýr
3
['mléko', 'rohlíky', 'sýr']
```

Index, který neexistuje, skončí chybou `IndexError`. Seznam o třech prvcích má indexy 0, 1 a 2.

## Přidávání a odebírání

```python
cisla = [5, 2, 9]
cisla.append(7)        # na konec
cisla.insert(0, 1)     # na začátek
cisla.remove(9)        # první výskyt hodnoty
posledni = cisla.pop() # odebere a vrátí poslední
print(cisla, posledni)
print(2 in cisla)
```
```vystup
[1, 5, 2] 7
True
```

## Řazení a souhrny

`sorted()` vrátí nový seřazený seznam, `.sort()` seřadí ten původní a nevrátí nic.

```python
cisla = [5, 2, 9, 1]
print(sorted(cisla), cisla)
cisla.sort(reverse=True)
print(cisla)
print(sum(cisla), min(cisla), max(cisla))
```
```vystup
[1, 2, 5, 9] [5, 2, 9, 1]
[9, 5, 2, 1]
17 1 9
```

## Výřezy

Zápis `seznam[od:do]` vrátí část. Stejně jako u `range()` horní mez do výřezu nepatří a vynechaná mez znamená kraj.

```python
dny = ["po", "út", "st", "čt", "pá"]
print(dny[1:3])
print(dny[:2], dny[-2:])
print(dny[::-1])
```
```vystup
['út', 'st']
['po', 'út'] ['čt', 'pá']
['pá', 'čt', 'st', 'út', 'po']
```

>! `b = a` seznam **nezkopíruje**. Obě jména ukazují na tentýž seznam a změna přes jedno je vidět i přes druhé. Kopii udělá `a.copy()` nebo `a[:]`.

```python
a = [1, 2]
b = a
c = a.copy()
b.append(3)
print(a, c)
```
```vystup
[1, 2, 3] [1, 2]
```

!! Nákupní seznam

Se seznamem `kosik` postupně udělej: přidej na konec `"máslo"`, odeber `"chipsy"` a seznam seřaď podle abecedy.

? Metody `append()`, `remove()` a `sort()`.

```start
kosik = ["rohlíky", "chipsy", "jablka"]
```
```reseni
kosik = ["rohlíky", "chipsy", "jablka"]
kosik.append("máslo")
kosik.remove("chipsy")
kosik.sort()
print(kosik)
```
```testy
# test: Chipsy v košíku nejsou, máslo ano
assert "chipsy" not in kosik and "máslo" in kosik
# test: Seznam je seřazený
assert kosik == ["jablka", "máslo", "rohlíky"], f"kosik je {kosik}"
```

!! Nadprůměrní

Ze seznamu `body` spočítej `prumer` a do nového seznamu `nad` dej jen hodnoty, které jsou **větší** než průměr, v původním pořadí.

? Průměr je `sum(body) / len(body)`. Pak projdi `body` smyčkou a vyhovující přidávej do `nad`.

```start
body = [12, 18, 7, 20, 13]
nad = []
```
```reseni
body = [12, 18, 7, 20, 13]
nad = []
prumer = sum(body) / len(body)
for b in body:
    if b > prumer:
        nad.append(b)
print(prumer, nad)
```
```testy
# test: Průměr je 14
assert prumer == 14, f"prumer je {prumer}"
# test: V `nad` jsou 18 a 20
assert nad == [18, 20], f"nad je {nad}"
# test: Původní seznam zůstal stejný
assert body == [12, 18, 7, 20, 13]
```

?? Co je `["a", "b", "c", "d"][1:3]`?
- `["a", "b", "c"]`
* `["b", "c"]`
- `["b", "c", "d"]`
= Od indexu 1 včetně do indexu 3 mimo.

?? Co bude v `x` po `x = [3, 1, 2].sort()`?
- `[1, 2, 3]`
* `None`
- `[3, 1, 2]`
= `.sort()` řadí na místě a nic nevrací. Seřazený seznam vrátí `sorted()`.

?? Jaký index má poslední prvek seznamu `s`?
- `len(s)`
* `len(s) - 1`
- `0`
= Indexuje se od nuly. Kratší zápis je `s[-1]`.

=== python-08-řetězce-podrobně 18

Text se v mnohém chová jako seznam znaků: má délku, indexy i výřezy a jde procházet smyčkou. Na rozdíl od seznamu ho ale **nejde změnit**. Každá metoda vrací nový text.

```python
jmeno = "  Karel Čapek "
cisty = jmeno.strip()
print(cisty.upper())
print(cisty[0], cisty[-1], len(cisty))
print(cisty.replace("Karel", "Josef"))
print(cisty)
```
```vystup
KAREL ČAPEK
K k 11
Josef Čapek
Karel Čapek
```

Poslední řádek ukazuje, že `replace()` původní text nezměnil. Když chceš výsledek použít, ulož si ho.

## Nejpoužívanější metody

- `lower()`, `upper()`, `title()` mění velikost písmen
- `strip()` odstraní mezery z krajů
- `startswith()`, `endswith()` ověří začátek a konec
- `find()` vrátí index výskytu, nebo `-1`
- `count()` spočítá výskyty
- `isdigit()`, `isalpha()` ověří, z čeho se text skládá

## split a join

`split()` rozdělí text na seznam, `join()` seznam zase spojí.

```python
radek = "Novák;Jan;15"
casti = radek.split(";")
print(casti)
print(" ".join([casti[1], casti[0]]))
print("jedna dvě   tři".split())
```
```vystup
['Novák', 'Jan', '15']
Jan Novák
['jedna', 'dvě', 'tři']
```

`split()` bez argumentu dělí podle libovolného počtu mezer, takže se nemusíš starat o překlepy.

## Znaky a čísla

Každý znak má číselný kód. `ord()` ho vrátí a `chr()` z něj udělá znak. Na tom stojí jednoduché šifry.

```python
print(ord("a"), ord("b"), chr(99))
posun = (ord("y") - ord("a") + 3) % 26
print(chr(posun + ord("a")))
```
```vystup
97 98 c
b
```

Zbytek po dělení 26 zařídí, že se za `z` pokračuje zase od `a`.

## Speciální znaky

`\n` je nový řádek, `\t` tabulátor. Víceřádkový text se píše do trojitých uvozovek.

> Cestu ve Windows piš s `r` před uvozovkami: `r"C:\nove"`. Jinak by `\n` znamenalo nový řádek.

!! Kontrola hesla

Napiš program, který načte heslo a vypíše `OK`, když má aspoň 8 znaků, obsahuje číslici a obsahuje velké písmeno. Jinak vypíše `Slabé`.

? Připrav si `ma_cislici = False`, projdi znaky a při `znak.isdigit()` ji nastav na `True`. Stejně `isupper()` pro velké písmeno.

```start
heslo = input()
```
```vstup
Python314
```
```reseni
heslo = input()
ma_cislici = False
ma_velke = False
for znak in heslo:
    if znak.isdigit():
        ma_cislici = True
    if znak.isupper():
        ma_velke = True
if len(heslo) >= 8 and ma_cislici and ma_velke:
    print("OK")
else:
    print("Slabé")
```
```testy
# test: Python314 projde
assert (await spust("Python314")).strip() == "OK"
# test: Krátké heslo neprojde
assert (await spust("Ab1")).strip() == "Slabé"
# test: Bez číslice nebo velkého písmene neprojde
assert (await spust("Pythonista")).strip() == (await spust("python314")).strip() == "Slabé"
```

!! Caesarova šifra

Zašifruj `text` posunem o `posun` písmen a výsledek ulož do `sifra`. Text obsahuje malá písmena bez diakritiky a mezery. Mezery nech, jak jsou, a za `z` pokračuj od `a`.

? Pro písmeno: `chr((ord(z) - ord("a") + posun) % 26 + ord("a"))`.

```start
text = "zitra utok"
posun = 3
sifra = ""
```
```reseni
text = "zitra utok"
posun = 3
sifra = ""
for z in text:
    if z == " ":
        sifra += z
    else:
        sifra += chr((ord(z) - ord("a") + posun) % 26 + ord("a"))
print(sifra)
```
```testy
# test: Mezery zůstaly
assert sifra.count(" ") == 1 and len(sifra) == 10
# test: Šifra je „clwud xwrn“
assert sifra == "clwud xwrn", f"sifra je {sifra!r}"
```

?? Co je v `s` po `s = "ahoj"` a `s.upper()`?
* `"ahoj"`
- `"AHOJ"`
- `None`
= Text se nemění. Metoda vrátila nový text, který nikdo neuložil.

?? Co vrátí `"a,b,c".split(",")`?
- `"abc"`
* `["a", "b", "c"]`
- `3`
= `split()` vrací seznam částí mezi oddělovači.

?? Co vrátí `"Praha".find("x")`?
- Chybu
* `-1`
- `0`
= `-1` znamená „nenalezeno“. Nula by znamenala, že je na začátku.

=== python-09-slovníky-dict 18

V seznamu hledáš podle pořadí, ve slovníku podle **klíče**. Slovník je soubor dvojic klíč a hodnota a najít v něm hodnotu je rychlé i při milionu položek.

```python
telefony = {"Eva": "601 111 222", "Petr": "602 333 444"}
print(telefony["Eva"])
telefony["Jana"] = "603 555 666"   # přidá
telefony["Petr"] = "777 000 111"   # přepíše
del telefony["Eva"]
print(telefony)
```
```vystup
601 111 222
{'Petr': '777 000 111', 'Jana': '603 555 666'}
```

Každý klíč je ve slovníku jen jednou. Klíčem může být text, číslo nebo n-tice, seznam ne.

## Když klíč chybí

Čtení neexistujícího klíče skončí chybou `KeyError`. Bezpečnější je `get()`, které vrátí `None` nebo náhradní hodnotu.

```python
ceny = {"kafe": 45, "čaj": 35}
print(ceny.get("limo"))
print(ceny.get("limo", 0))
print("kafe" in ceny)
```
```vystup
None
0
True
```

## Procházení

```python
ceny = {"kafe": 45, "čaj": 35}
for napoj, cena in ceny.items():
    print(f"{napoj}: {cena} Kč")
print(list(ceny.keys()), sum(ceny.values()))
```
```vystup
kafe: 45 Kč
čaj: 35 Kč
['kafe', 'čaj'] 80
```

## Počítání výskytů

Tohle je nejčastější použití slovníku. `get(klic, 0)` vyřeší první výskyt.

```python
hlasy = ["pizza", "sushi", "pizza", "burger", "pizza"]
pocty = {}
for h in hlasy:
    pocty[h] = pocty.get(h, 0) + 1
print(pocty)
```
```vystup
{'pizza': 3, 'sushi': 1, 'burger': 1}
```

## Vnořené struktury

Hodnotou může být i seznam nebo další slovník. Takhle vypadají data z většiny webových služeb.

```python
zak = {"jmeno": "Iva", "znamky": {"MAT": [1, 2], "ČJ": [3]}}
zak["znamky"]["MAT"].append(1)
print(zak["znamky"]["MAT"])
```
```vystup
[1, 2, 1]
```

!! Četnost písmen

Spočítej, kolikrát je v `text` každé písmeno. Výsledek ulož do slovníku `pocty`. Mezery nepočítej a velikost písmen nerozlišuj.

? Projdi `text.lower()`, mezery přeskoč přes `continue` a použij `pocty.get(z, 0) + 1`.

```start
text = "Ahoj Anno"
pocty = {}
```
```reseni
text = "Ahoj Anno"
pocty = {}
for z in text.lower():
    if z == " ":
        continue
    pocty[z] = pocty.get(z, 0) + 1
print(pocty)
```
```testy
# test: Písmeno `a` je tam dvakrát
assert pocty.get("a") == 2, "Velké a malé A je pro nás totéž."
# test: Mezera ve slovníku není
assert " " not in pocty
# test: Všechny počty sedí
assert pocty == {"a": 2, "h": 1, "o": 2, "j": 1, "n": 2}, f"pocty je {pocty}"
```

!! Nejlepší průměr

Slovník `tridy` má ke každému žákovi seznam známek. Do `nejlepsi` ulož **jméno** žáka s nejnižším průměrem.

? Drž si `nejlepsi = None` a `nejlepsi_prumer`. Při procházení `items()` spočítej průměr a když je nižší, obojí přepiš.

```start
tridy = {"Ota": [2, 3, 2], "Iva": [1, 2, 1], "Jan": [4, 1]}
nejlepsi = None
```
```reseni
tridy = {"Ota": [2, 3, 2], "Iva": [1, 2, 1], "Jan": [4, 1]}
nejlepsi = None
nejlepsi_prumer = None
for jmeno, znamky in tridy.items():
    prumer = sum(znamky) / len(znamky)
    if nejlepsi is None or prumer < nejlepsi_prumer:
        nejlepsi = jmeno
        nejlepsi_prumer = prumer
print(nejlepsi)
```
```testy
# test: Nejlepší je Iva
assert nejlepsi == "Iva", f"nejlepsi je {nejlepsi!r}"
# test: Jméno není napsané napevno
assert kod.count("Iva") == 1, "Jméno má najít program."
```

?? Co se stane při `d["x"]`, když klíč `"x"` ve slovníku není?
- Vrátí se `None`
* Nastane chyba `KeyError`
- Klíč se vytvoří s prázdnou hodnotou
= `None` vrací metoda `get()`. Hranaté závorky vyžadují, aby klíč existoval.

?? Co procházíš ve smyčce `for x in slovnik:`?
* Klíče
- Hodnoty
- Dvojice klíč a hodnota
= Na dvojice je `.items()`, na hodnoty `.values()`.

?? Co nemůže být klíčem slovníku?
- Číslo `5`
- Text `"a"`
* Seznam `[1, 2]`
= Klíč se nesmí dát měnit. Místo seznamu použij n-tici `(1, 2)`.

=== python-10-n-tice-a-množiny 15

## N-tice

N-tice (`tuple`) je seznam, který po vytvoření nejde změnit. Píše se do kulatých závorek. Hodí se na hodnoty, které patří k sobě, třeba souřadnice.

```python
bod = (3, 7)
x, y = bod
print(x, y)

a, b = 1, 2
a, b = b, a
print(a, b)
```
```vystup
3 7
2 1
```

Řádek `x, y = bod` je **rozbalení**: hodnoty se rozdělí do proměnných podle pořadí. Díky němu jde dvě proměnné prohodit na jednom řádku.

Rozbalení umí i zbytek posbírat hvězdičkou:

```python
prvni, *ostatni = [10, 20, 30, 40]
print(prvni, ostatni)
```
```vystup
10 [20, 30, 40]
```

>! N-tice s jedním prvkem potřebuje čárku: `(5,)`. Zápis `(5)` je jen číslo v závorce.

## Množiny

Množina (`set`) drží každou hodnotu jen jednou a nezná pořadí. Nejčastěji slouží k odstranění duplicit a k rychlému ověření, že v ní něco je.

```python
hlasoval = ["Eva", "Jan", "Eva", "Ota", "Jan"]
print(len(hlasoval), len(set(hlasoval)))
print(sorted(set(hlasoval)))
```
```vystup
5 3
['Eva', 'Jan', 'Ota']
```

Množiny jde porovnávat jako v matematice:

```python
fotbal = {"Eva", "Jan", "Ota"}
sachy = {"Jan", "Iva"}
print(sorted(fotbal & sachy))   # průnik: v obou
print(sorted(fotbal | sachy))   # sjednocení: aspoň v jedné
print(sorted(fotbal - sachy))   # rozdíl: jen fotbal
```
```vystup
['Jan']
['Eva', 'Iva', 'Jan', 'Ota']
['Eva', 'Ota']
```

Prázdná množina je `set()`. Zápis `{}` vytvoří prázdný slovník. `frozenset` je množina, kterou nejde měnit, a proto může být klíčem slovníku.

> Pořadí prvků při výpisu množiny není zaručené. Když na něm záleží, použij `sorted()`.

!! Kdo chybí

Seznam `prihlaseni` obsahuje přihlášené žáky a `prisli` ty, co dorazili. Do `chybi` ulož seřazený seznam přihlášených, kteří nepřišli, a do `navic` seřazený seznam těch, kteří přišli bez přihlášky.

? Převeď oba seznamy na množiny a použij rozdíl v obou směrech. `sorted()` z množiny udělá seřazený seznam.

```start
prihlaseni = ["Eva", "Jan", "Ota", "Iva"]
prisli = ["Jan", "Zdena", "Eva"]
```
```reseni
prihlaseni = ["Eva", "Jan", "Ota", "Iva"]
prisli = ["Jan", "Zdena", "Eva"]
chybi = sorted(set(prihlaseni) - set(prisli))
navic = sorted(set(prisli) - set(prihlaseni))
print(chybi, navic)
```
```testy
# test: Chybí Iva a Ota
assert chybi == ["Iva", "Ota"], f"chybi je {chybi}"
# test: Navíc je Zdena
assert navic == ["Zdena"], f"navic je {navic}"
```

!! Duplicity

Do `duplicity` ulož seřazený seznam čísel, která jsou v `cisla` víc než jednou. Každé uveď jen jednou.

? Veď si množinu `videno`. Když číslo v ní už je, přidej ho do množiny duplicit.

```start
cisla = [4, 7, 4, 1, 9, 7, 4]
```
```reseni
cisla = [4, 7, 4, 1, 9, 7, 4]
videno = set()
opakuje_se = set()
for c in cisla:
    if c in videno:
        opakuje_se.add(c)
    videno.add(c)
duplicity = sorted(opakuje_se)
print(duplicity)
```
```testy
# test: Opakují se 4 a 7
assert duplicity == [4, 7], f"duplicity je {duplicity}"
```

?? Čím se n-tice liší od seznamu?
- Může obsahovat jen čísla
* Po vytvoření nejde změnit
- Nemá indexy
= Indexy i výřezy fungují stejně, ale prvky nejde přidat ani přepsat.

?? Co vytvoří zápis `{}`?
- Prázdnou množinu
* Prázdný slovník
- Prázdnou n-tici
= Prázdná množina se píše `set()`.

?? Co je `{1, 2, 3} & {2, 3, 4}`?
* `{2, 3}`
- `{1, 2, 3, 4}`
- `{1}`
= `&` je průnik, tedy prvky společné oběma množinám.
