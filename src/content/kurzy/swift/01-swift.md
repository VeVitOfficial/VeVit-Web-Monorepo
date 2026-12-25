@ Základy

=== swift-01-úvod-do-swiftu 10

Swift je jazyk od Applu. Píšou se v něm aplikace pro iPhone, iPad, Mac i Apple Watch. Funguje také na Linuxu a Windows, třeba pro servery.

```swift
print("Ahoj, světe!")
let jmeno = "Eva"
print("Jmenuji se \(jmeno) a 6 × 7 = \(6 * 7)")
```
```vystup
Ahoj, světe!
Jmenuji se Eva a 6 × 7 = 42
```

- žádná funkce `main`, program začíná prvním řádkem
- středníky se nepíšou
- hodnotu do textu vložíš přes `\( )`

## Kde psát

- **Xcode** na Macu, zdarma z App Storu. Na aplikace pro iPhone je nutný.
- **Swift Playgrounds** na iPadu a Macu, nejhezčí začátek
- **swift.org** pro Linux a Windows, k tomu VS Code

**Playground** ukazuje výsledek hned vedle kódu. V terminálu poslouží **REPL**: napíšeš `swift`, potom příkazy a odpověď vidíš ihned.

```bash nespoustet
swift pozdrav.swift
swift package init --type executable
swift run
```

První příkaz spustí jeden soubor, další dva založí a spustí projekt.

## Komentáře a výpis

```swift
// jeden řádek
/* víc
   řádků */
print("a", "b", 3, separator: "-")
print("bez nového řádku", terminator: " ")
print("hotovo")
```
```vystup
a-b-3
bez nového řádku hotovo
```

> Jazyk Swift si vyzkoušíš kdekoli. Vzhled aplikace (SwiftUI) jen na Macu nebo iPadu.

!! První program

Vypiš tři řádky: `Učím se Swift`, `12 * 12 = 144` (výsledek spočítej uvnitř textu) a `Hotovo`.

? `print("12 * 12 = \(12 * 12)")`

```start
print("Učím se Swift")
```
```reseni
print("Učím se Swift")
print("12 * 12 = \(12 * 12)")
print("Hotovo")
```
```vystup
Učím se Swift
12 * 12 = 144
Hotovo
```

!! Oddělovač

Jedním voláním `print` vypiš `2027/01/20` ze tří textů `"2027"`, `"01"`, `"20"`.

? Použij parametr `separator`.

```start
print("2027", "01", "20")
```
```reseni
print("2027", "01", "20", separator: "/")
```
```vystup
2027/01/20
```

?? Jak vložíš hodnotu do textu?
- `${x}`
* `\(x)`
- `{x}`
= Uvnitř závorek může být i výpočet.

?? Na co potřebuješ Xcode?
* Na aplikace pro iPhone
- Na každý program ve Swiftu
- Na čtení dokumentace
= Samotný jazyk běží i na Linuxu a Windows.

?? Co je REPL?
- Překladač
* Prostředí, které příkaz hned provede a ukáže výsledek
- Knihovna
= Spustíš ho příkazem `swift`.

=== swift-02-konstanty-a-proměnné 12

```swift
let jmeno = "Eva"
var vek = 16
vek += 1
let cena: Double = 99.5
let aktivni = true
print(jmeno, vek, cena, aktivni, type(of: cena))
```
```vystup
Eva 17 99.5 true Double
```

- `let` konstanta, změnit nejde
- `var` proměnná
- typ se odvodí, nebo ho napíšeš za dvojtečku

Začínej s `let`. Překladač tě sám upozorní, když je `var` zbytečné.

Základní typy: `Int`, `Double`, `Bool`, `String`, `Character`.

## Čísla

```swift
print(7 / 2, 7 % 2, 7.0 / 2)
let kusu = 3
let cenaKusu = 45.5
print(Double(kusu) * cenaKusu)
print(Int(9.99), (9.5).rounded(), Int("42")! + 1)
```
```vystup
3 1 3.5
136.5
9 10.0 43
```

>! Swift typy nikdy nemíchá sám. `kusu * cenaKusu` nejde přeložit, číslo musíš převést přes `Double(…)`.

## Text

```swift
let s = "Žába skáče"
print(s.count, s.uppercased(), s.contains("skáče"))
print(s.hasPrefix("Žá"), s.isEmpty, String(s.reversed()))
print(s.split(separator: " "))
let vic = """
    První řádek
    Druhý řádek
    """
print(vic)
```
```vystup
10 ŽÁBA SKÁČE true
true false ečáks abáŽ
["Žába", "skáče"]
První řádek
Druhý řádek
```

`count` počítá opravdové znaky, i diakritika a emoji jsou jeden. Přístup přes číslo `s[0]` proto nefunguje, první znak je `s.first`.

## Tuple

Několik hodnot pohromadě:

```swift
let bod = (x: 3, y: 4)
print(bod.x, bod.1)
let (a, b) = bod
print(a + b)
var p = 1, q = 2
(p, q) = (q, p)
print(p, q)
```
```vystup
3 4
7
2 1
```

!! Účtenka

Konstanty: název `Káva`, cena 45.5, kusů 3. Vypiš `Káva: 136.5 Kč`.

? `Double(kusu) * cena`

```start
let nazev = "Káva"
print(nazev)
```
```reseni
let nazev = "Káva"
let cena = 45.5
let kusu = 3
print("\(nazev): \(Double(kusu) * cena) Kč")
```
```vystup
Káva: 136.5 Kč
```

!! Iniciály

Ze jména a příjmení vypiš iniciály, pro Evu Malou `E. M.`.

? `jmeno.prefix(1)` vrátí první znak.

```start
let jmeno = "Eva"
let prijmeni = "Malá"
print(jmeno, prijmeni)
```
```reseni
let jmeno = "Eva"
let prijmeni = "Malá"
print("\(jmeno.prefix(1)). \(prijmeni.prefix(1)).")
```
```vystup
E. M.
```

?? Kdy použít `let`?
* Vždy, když se hodnota nebude měnit
- Jen u čísel
- Nikdy uvnitř funkcí
= `var` je pro hodnoty, které se opravdu mění.

?? Konstanta `kusu` je 3 a `cena` je 45.5. Proč nejde `kusu * cena`?
- Konstanty nejde násobit
* `kusu` je `Int` a typy se samy nepřevádějí
- Chybí závorky
= Pomůže `Double(kusu)`.

?? Kolik je `"Žába".count`?
- 6
* 4
- 5
= Počítají se znaky, ne bajty.

=== swift-03-optionals 13

Hodnota, která může chybět, má za typem otazník:

```swift
var prezdivka: String? = nil
print(prezdivka ?? "žádná")
prezdivka = "Evka"
print(prezdivka ?? "žádná")
print(Int("42") as Any, Int("abc") as Any)
```
```vystup
žádná
Evka
Optional(42) nil
```

`String?` je krabička: buď je v ní text, nebo `nil`. Dokud ji neotevřeš, s textem nepracuješ. Tak ti překladač nedovolí zapomenout na prázdný případ.

## Bezpečné otevření

```swift
let vstup = "21"
if let n = Int(vstup) {
    print("dvojnásobek \(n * 2)")
} else {
    print("není číslo")
}

let jmeno: String? = "Eva"
if let jmeno {
    print(jmeno.count)
}
```
```vystup
dvojnásobek 42
3
```

`if let jmeno` je zkratka za `if let jmeno = jmeno`.

## guard: chyby hned na začátku

```swift
func pozdrav(_ jmeno: String?, vek: Int?) -> String {
    guard let jmeno, !jmeno.isEmpty else {
        return "chybí jméno"
    }
    guard let vek else {
        return "chybí věk"
    }
    return "\(jmeno), \(vek)"
}
print(pozdrav("Eva", vek: 16))
print(pozdrav(nil, vek: 16))
print(pozdrav("Jan", vek: nil))
```
```vystup
Eva, 16
chybí jméno
chybí věk
```

Po `guard` je proměnná otevřená po zbytek funkce. Hlavní kód se neodsazuje pořád hlouběji.

## Řetězení

```swift
struct Adresa { var mesto: String }
struct Osoba { var adresa: Adresa? }

let a = Osoba(adresa: Adresa(mesto: "Brno"))
let b = Osoba(adresa: nil)
print(a.adresa?.mesto.uppercased() ?? "neznámé")
print(b.adresa?.mesto.uppercased() ?? "neznámé")
```
```vystup
BRNO
neznámé
```

`?.` u `nil` zbytek přeskočí.

>! Vykřičník `hodnota!` otevře krabičku násilím. Je-li prázdná, aplikace spadne. Použij ho, jen když prázdná být opravdu nemůže.

!! Bezpečný součet

Napiš funkci `soucet(_ a: String, _ b: String) -> Int?`, která sečte čísla v textech, nebo vrátí `nil`.

? `guard let x = Int(a), let y = Int(b) else { return nil }`

```start
func soucet(_ a: String, _ b: String) -> Int? {
    return Int(a)! + Int(b)!
}

print(soucet("2", "3").map(String.init) ?? "nejde")
print(soucet("2", "x").map(String.init) ?? "nejde")
```
```reseni
func soucet(_ a: String, _ b: String) -> Int? {
    guard let x = Int(a), let y = Int(b) else {
        return nil
    }
    return x + y
}

print(soucet("2", "3").map(String.init) ?? "nejde")
print(soucet("2", "x").map(String.init) ?? "nejde")
```
```vystup
5
nejde
```

!! Délka přezdívky

Pro každou položku vypiš délku přezdívky, u chybějící 0. Vykřičník nepoužívej.

? `p?.count ?? 0`

```start
let prezdivky: [String?] = ["Evka", nil, "Honza"]
for p in prezdivky {
    print(p!.count)
}
```
```reseni
let prezdivky: [String?] = ["Evka", nil, "Honza"]
for p in prezdivky {
    print(p?.count ?? 0)
}
```
```vystup
4
0
5
```

?? Co znamená `Int?`?
* Číslo, nebo nic
- Neznámý typ
- Náhodné číslo
= Prázdné hodnotě se říká `nil`.

?? Co udělá `x!`, když je `x` prázdné?
- Vrátí 0
* Aplikace spadne
- Přeskočí řádek
= Bezpečnější jsou `if let`, `guard let` a `??`.

?? Výhoda `guard let` proti `if let`?
- Je rychlejší
* Otevřená hodnota platí po zbytek funkce
- Nepotřebuje `else`
= `else` má povinné a musí z funkce odejít.

=== swift-04-kolekce 13

## Array

```swift
var ukoly = ["nákup", "úklid"]
ukoly.append("běh")
ukoly.insert("snídaně", at: 0)
ukoly.remove(at: 1)
print(ukoly, ukoly.count, ukoly[0], ukoly.last ?? "nic")
print(ukoly.contains("běh"), ukoly.firstIndex(of: "úklid") ?? -1)

let prazdne: [Int] = []
print(prazdne.isEmpty, prazdne.first ?? 0)
```
```vystup
["snídaně", "úklid", "běh"] 3 snídaně běh
true 1
true 0
```

Pole v `let` měnit nejde, ani přidávat.

>! Index mimo rozsah aplikaci shodí. `first` a `last` vracejí optional a jsou bezpečné.

## Dictionary

```swift
var sklad = ["pero": 10, "sešit": 4]
sklad["pero"] = 12
sklad["guma", default: 0] += 1
sklad["sešit"] = nil
print(sklad["pero"] ?? 0, sklad["křída"] ?? 0, sklad.count)
for (nazev, kusu) in sklad.sorted(by: { $0.key < $1.key }) {
    print(nazev, kusu)
}
```
```vystup
12 0 2
guma 1
pero 12
```

Čtení vrátí optional, klíč tam být nemusí. Přiřazením `nil` klíč smažeš. Pořadí není zaručené, proto `sorted`.

## Set

```swift
let a: Set = [1, 2, 3, 3]
let b: Set = [2, 3, 4]
print(a.count, a.intersection(b).sorted(), a.union(b).sorted(), a.contains(1))
```
```vystup
3 [2, 3] [1, 2, 3, 4] true
```

## Zpracování

```swift
let c = [5, 2, 8, 1, 9, 4]
print(c.filter { $0 % 2 == 0 }.map { $0 * 10 }.sorted())
print(c.reduce(0, +), c.max() ?? 0, c.allSatisfy { $0 > 0 })
print(["1", "x", "3"].compactMap { Int($0) })
print(c.sorted(by: >).prefix(3))
let skupiny = Dictionary(grouping: ["pes", "kos", "kočka"]) { $0.count }
print(skupiny[3] ?? [], skupiny[5] ?? [])
```
```vystup
[20, 40, 80]
29 9 true
[1, 3]
[9, 8, 5]
["pes", "kos"] ["kočka"]
```

`$0` je první parametr. `compactMap` zahodí prázdné výsledky.

Kolekce jsou **hodnoty**. Přiřazením vznikne kopie:

```swift
let x = [1, 2]
var y = x
y.append(3)
print(x, y)
```
```vystup
[1, 2] [1, 2, 3]
```

!! Počet slov

Spočítej výskyty slov ve větě a vypiš je podle abecedy jako `slovo: počet`.

? `pocty[String(slovo), default: 0] += 1`

```start
let veta = "pes a kocka a pes"
var pocty: [String: Int] = [:]
```
```reseni
let veta = "pes a kocka a pes"
var pocty: [String: Int] = [:]
for slovo in veta.split(separator: " ") {
    pocty[String(slovo), default: 0] += 1
}
for (slovo, pocet) in pocty.sorted(by: { $0.key < $1.key }) {
    print("\(slovo): \(pocet)")
}
```
```vystup
a: 2
kocka: 1
pes: 2
```

!! Průměr platných

Z textů vyber platná čísla a vypiš jejich průměr jako desetinné číslo.

? `compactMap { Double($0) }`, potom `reduce(0, +)` a počet.

```start
let vstupy = ["10", "abc", "5", "", "6"]
print(vstupy.count)
```
```reseni
let vstupy = ["10", "abc", "5", "", "6"]
let cisla = vstupy.compactMap { Double($0) }
print(cisla.reduce(0, +) / Double(cisla.count))
```
```vystup
7.0
```

?? Co vrátí `slovnik["chybi"]`?
- Chybu
* `nil`
- Prázdný text
= Doplň náhradu přes `??`.

?? Co dělá `compactMap`?
* Změní prvky a prázdné výsledky zahodí
- Zmenší pole na polovinu
- Seřadí prvky
= Hodí se na převod textů na čísla.

?? Změní se `x`, když po `var y = x` přidáš prvek do `y`?
- Ano
* Ne, `y` je kopie
- Jen u čísel
= Kolekce se ve Swiftu předávají hodnotou.

=== swift-05-řízení-toku 12

```swift
let body = 76
if body >= 90 {
    print("výborně")
} else if body >= 60 {
    print("prošel")
} else {
    print("neprošel")
}
let znak = body % 2 == 0 ? "sudé" : "liché"
let slovy = if body > 50 { "víc než půl" } else { "méně" }
print(znak, slovy)
```
```vystup
prošel
sudé víc než půl
```

Závorky kolem podmínky se nepíšou, složené jsou povinné.

## switch

```swift
for n in [0, 7, 42, 150, -1] {
    switch n {
    case 0:
        print("nula")
    case 1...9:
        print("jednociferné")
    case let x where x < 0:
        print("záporné \(x)")
    case 42, 43:
        print("oblíbené")
    default:
        print("velké")
    }
}
```
```vystup
nula
jednociferné
oblíbené
velké
záporné -1
```

Musí pokrýt všechny možnosti. `break` se nepíše. Umí rozsahy, víc hodnot i podmínku `where`.

## enum

Vyjmenované možnosti, které mohou nést data:

```swift
enum Platba {
    case hotove
    case karta(konec: String)
}

func popis(_ p: Platba) -> String {
    switch p {
    case .hotove: "hotově"
    case .karta(let konec): "karta *\(konec)"
    }
}
print(popis(.hotove), popis(.karta(konec: "4242")))
```
```vystup
hotově karta *4242
```

`default` tu není potřeba. Přidáš-li možnost, překladač ukáže, kde chybí.

## Smyčky

```swift
for i in 1...3 { print(i, terminator: " ") }
for i in 0..<3 { print(i, terminator: " ") }
for i in stride(from: 10, to: 0, by: -4) { print(i, terminator: " ") }
print()
for (i, j) in ["Eva", "Jan"].enumerated() where i > 0 {
    print(i, j)
}
var n = 100
while n > 10 { n /= 2 }
repeat { n += 1 } while n < 9
print(n)
```
```vystup
1 2 3 0 1 2 10 6 2 
1 Jan
9
```

- `1...3` včetně trojky, `0..<3` bez ní
- `repeat … while` proběhne aspoň jednou
- `continue` přejde na další kolo, `break` smyčku ukončí

>! Chceš z vnořených smyček ven najednou? Pojmenuj vnější (`hledani: for …`) a napiš `break hledani`.

!! FizzBuzz

Pro 1 až 15 vypiš na jeden řádek `Fizz` u násobků tří, `Buzz` u pěti, `FizzBuzz` u obou, jinak číslo. Za každým mezera.

? `switch (i % 3, i % 5) { case (0, 0): … case (0, _): … }`

```start
for i in 1...15 {
    print(i, terminator: " ")
}
print()
```
```reseni
for i in 1...15 {
    switch (i % 3, i % 5) {
    case (0, 0): print("FizzBuzz", terminator: " ")
    case (0, _): print("Fizz", terminator: " ")
    case (_, 0): print("Buzz", terminator: " ")
    default: print(i, terminator: " ")
    }
}
print()
```
```vystup
1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz
```

!! Semafor

Vytvoř `enum Semafor` s hodnotami `cervena`, `oranzova`, `zelena` a metodu `dalsi()`. Pořadí: červená, zelená, oranžová a zase červená. Začni červenou a vypiš čtyři stavy po sobě.

? Metoda patří dovnitř enumu: `switch self { case .cervena: return .zelena … }`

```start
enum Semafor {
    case cervena
}

var s = Semafor.cervena
print(s)
```
```reseni
enum Semafor {
    case cervena, oranzova, zelena

    func dalsi() -> Semafor {
        switch self {
        case .cervena: return .zelena
        case .zelena: return .oranzova
        case .oranzova: return .cervena
        }
    }
}

var s = Semafor.cervena
for _ in 1...4 {
    print(s)
    s = s.dalsi()
}
```
```vystup
cervena
zelena
oranzova
cervena
```

?? Která čísla projde `0..<3`?
* 0, 1, 2
- 0, 1, 2, 3
- 1, 2
= S trojkou by to bylo `0...3`.

?? Kdy `switch` nepotřebuje `default`?
- Nikdy
* Když jsou vypsané všechny možnosti enumu
- Když je krátký
= Překladač pak hlídá i možnosti přidané později.

?? Potřebuje větev `switch` příkaz `break`?
- Ano
* Ne
- Jen u čísel
= Do další větve se nepokračuje.

@ Funkce a typy

=== swift-06-funkce-a-closures 14

```swift
func secti(_ a: Int, _ b: Int) -> Int {
    a + b
}
func pozdrav(komu jmeno: String, osloveni: String = "Ahoj") -> String {
    "\(osloveni), \(jmeno)!"
}
func rozsah(_ c: [Int]) -> (min: Int, max: Int)? {
    guard let min = c.min(), let max = c.max() else { return nil }
    return (min, max)
}

print(secti(2, 3))
print(pozdrav(komu: "Evo"))
print(pozdrav(komu: "Jane", osloveni: "Dobrý den"))
if let r = rozsah([4, 9, 1]) { print(r.min, r.max) }
```
```vystup
5
Ahoj, Evo!
Dobrý den, Jane!
1 9
```

Parametry se volají **jménem**. Před jméno můžeš dát jiné pro volajícího (`komu`), podtržítko ho zruší. Funkce s jediným výrazem nepotřebuje `return`.

Hodnotu volajícího změní jen `inout`:

```swift
func zdvojnasob(_ x: inout Int) { x *= 2 }
var n = 5
zdvojnasob(&n)
print(n)
```
```vystup
10
```

## Closure

Funkce bez jména. Zápis jde postupně zkracovat:

```swift
let c = [3, 1, 2]
print(c.sorted(by: { (a: Int, b: Int) -> Bool in return a > b }))
print(c.sorted(by: { a, b in a > b }))
print(c.sorted { $0 > $1 })
print(c.sorted(by: >))
```
```vystup
[3, 2, 1]
[3, 2, 1]
[3, 2, 1]
[3, 2, 1]
```

- typy se odvodí
- `$0`, `$1` jsou parametry podle pořadí
- je-li closure poslední argument, píše se **za závorky** (trailing closure)

## Zachycené proměnné

```swift
func pocitadlo() -> () -> Int {
    var n = 0
    return {
        n += 1
        return n
    }
}
let dalsi = pocitadlo()
_ = dalsi()
print(dalsi(), dalsi())
```
```vystup
2 3
```

## @escaping

Když closure přežije funkci, typicky protože se zavolá až později, označ ji:

```swift
var fronta: [() -> Void] = []

func naplanuj(_ akce: @escaping () -> Void) {
    fronta.append(akce)
}

naplanuj { print("spuštěno později") }
print("naplánováno")
fronta.forEach { $0() }
```
```vystup
naplánováno
spuštěno později
```

>! Uložená closure, která používá `self` třídy, ji drží v paměti. Drží-li třída zároveň tu closure, neuvolní se nikdy. Piš `{ [weak self] in self?.nacti() }`.

!! Vlastní filtr

Napiš `vyber(_ c: [Int], kde podminka: (Int) -> Bool) -> [Int]` bez použití `filter`.

? Projdi pole a volej `podminka(x)`.

```start
let c = [3, 8, 12, 5]
print(c)
```
```reseni
func vyber(_ c: [Int], kde podminka: (Int) -> Bool) -> [Int] {
    var vysledek: [Int] = []
    for x in c where podminka(x) {
        vysledek.append(x)
    }
    return vysledek
}

let c = [3, 8, 12, 5]
print(vyber(c) { $0 > 4 })
print(vyber(c, kde: { $0 % 2 == 0 }))
```
```vystup
[8, 12, 5]
[8, 12]
```

!! Seřaď žáky

Seřaď dvojice podle bodů sestupně a vypiš jména oddělená čárkou a mezerou.

? `zaci.sorted { $0.body > $1.body }.map { $0.jmeno }.joined(separator: ", ")`

```start
let zaci = [(jmeno: "Jan", body: 70), (jmeno: "Eva", body: 95), (jmeno: "Iva", body: 80)]
print(zaci.count)
```
```reseni
let zaci = [(jmeno: "Jan", body: 70), (jmeno: "Eva", body: 95), (jmeno: "Iva", body: 80)]
print(zaci.sorted { $0.body > $1.body }.map { $0.jmeno }.joined(separator: ", "))
```
```vystup
Eva, Iva, Jan
```

?? Co znamená podtržítko před parametrem?
* Při volání se jméno nepíše
- Parametr je nepovinný
- Parametr je soukromý
= Bez něj bys psal `secti(a: 2, b: 3)`.

?? Co je `$0`?
- Cena
* První parametr closure
- Poslední výsledek
= Druhý je `$1`.

?? Kdy je potřeba `@escaping`?
- Vždy
* Když se closure zavolá až po skončení funkce
- Když nemá parametry
= Třeba když se ukládá, nebo čeká na odpověď serveru.

=== swift-07-struct-vs-class 14

`struct` i `class` mají vlastnosti a metody. Liší se tím, co udělá přiřazení:

```swift
struct BodS { var x = 0 }
class BodC { var x = 0 }

let s1 = BodS()
var s2 = s1
s2.x = 9
print(s1.x, s2.x)

let c1 = BodC()
let c2 = c1
c2.x = 9
print(c1.x, c2.x, c1 === c2)
```
```vystup
0 9
9 9 true
```

- `struct` je **hodnota**: vznikne kopie
- `class` je **reference**: obě proměnné ukazují na tentýž objekt

`===` zjišťuje, jestli jde o tentýž objekt.

## Struct

```swift
struct Ucet {
    let majitel: String
    private(set) var zustatek = 0
    var jePrazdny: Bool { zustatek == 0 }

    mutating func vloz(_ kc: Int) {
        zustatek += kc
    }
}

var u = Ucet(majitel: "Eva")
print(u.jePrazdny)
u.vloz(50)
print(u.majitel, u.zustatek)
```
```vystup
true
Eva 50
```

- `init` dostaneš zadarmo
- metoda, která mění vlastnosti, musí být `mutating`
- `jePrazdny` se pokaždé spočítá
- `private(set)` dovolí zvenku jen číst

## Class

`init` musíš napsat sám. `deinit` proběhne, když objekt zaniká:

```swift
class Spojeni {
    let id: Int
    init(id: Int) { self.id = id }
    deinit { print("zavírám \(id)") }
}

var a: Spojeni? = Spojeni(id: 7)
var b = a
a = nil
print("ještě žije")
b = nil
```
```vystup
ještě žije
zavírám 7
```

Paměť se uvolní, jakmile na objekt nikdo neukazuje. Swift ukazatele počítá sám (ARC).

>! Dva objekty, které na sebe ukazují navzájem, se neuvolní nikdy. Jeden směr označ `weak`.

## Co vybrat

Začni se `struct`. Třídu použij, když má víc míst sdílet **jeden** objekt, nebo když potřebuješ dědičnost. Ve SwiftUI jsou obrazovky struktury.

## Sledování změn

```swift
struct Teplomer {
    var stupne = 20 {
        didSet { print("\(oldValue) → \(stupne)") }
    }
}
var t = Teplomer()
t.stupne = 25
```
```vystup
20 → 25
```

!! Obdélník

Napiš strukturu `Obdelnik` se stranami `a`, `b`, počítanou vlastností `obsah` a metodou `zvetsi(_ k: Int)`.

? `mutating func zvetsi(_ k: Int) { a *= k; b *= k }`

```start
var o = Obdelnik(a: 3, b: 4)
let puvodni = o
o.zvetsi(2)
print(puvodni.obsah, o.obsah)
```
```reseni
struct Obdelnik {
    var a: Int
    var b: Int
    var obsah: Int { a * b }

    mutating func zvetsi(_ k: Int) {
        a *= k
        b *= k
    }
}

var o = Obdelnik(a: 3, b: 4)
let puvodni = o
o.zvetsi(2)
print(puvodni.obsah, o.obsah)
```
```vystup
12 48
```

!! Sdílený košík

Košík se má sdílet mezi dvěma obrazovkami, ale každá vidí jen své položky. Změň typ tak, aby program vypsal `2 2`.

? Ze `struct` udělej `class` a smaž slovo `mutating`. Vlastnost má výchozí hodnotu, `init` proto psát nemusíš.

```start
struct Kosik {
    var polozky: [String] = []
    mutating func pridej(_ p: String) { polozky.append(p) }
}

var a = Kosik()
var b = a
a.pridej("pero")
b.pridej("sešit")
print(a.polozky.count, b.polozky.count)
```
```reseni
class Kosik {
    var polozky: [String] = []
    func pridej(_ p: String) { polozky.append(p) }
}

var a = Kosik()
var b = a
a.pridej("pero")
b.pridej("sešit")
print(a.polozky.count, b.polozky.count)
```
```vystup
2 2
```

?? Co se stane při `var b = a` u struktury?
* Vznikne nezávislá kopie
- Obě ukazují na tentýž objekt
- Nejde to
= U třídy by se objekt sdílel.

?? K čemu je `mutating`?
- Změní typ na třídu
* Dovolí metodě struktury měnit vlastnosti
- Zakáže změny
= U tříd se nepíše.

?? Který typ zvolit nejdřív?
* `struct`
- `class`
- Je to jedno
= Třídu až tehdy, když potřebuješ sdílení nebo dědění.

=== swift-08-protocols 14

**Protokol** je seznam toho, co typ slibuje umět:

```swift
protocol Tvar {
    var obsah: Double { get }
    func popis() -> String
}

struct Ctverec: Tvar {
    let a: Double
    var obsah: Double { a * a }
    func popis() -> String { "čtverec \(obsah)" }
}

struct Obdelnik: Tvar {
    let a, b: Double
    var obsah: Double { a * b }
    func popis() -> String { "obdélník \(obsah)" }
}

let tvary: [any Tvar] = [Ctverec(a: 2), Obdelnik(a: 3, b: 4)]
for t in tvary { print(t.popis()) }
print(tvary.reduce(0) { $0 + $1.obsah })
```
```vystup
čtverec 4.0
obdélník 12.0
16.0
```

Splnit ho může struktura, třída i enum. `{ get }` znamená aspoň ke čtení.

## Rozšíření

`extension` přidá funkce existujícímu typu, i cizímu:

```swift
extension Int {
    var kc: String { "\(self) Kč" }
    var jeSude: Bool { self % 2 == 0 }
}
extension String {
    func zkrat(_ max: Int) -> String {
        count <= max ? self : prefix(max) + "…"
    }
}
print(150.kc, 7.jeSude, "Programování".zkrat(7))
```
```vystup
150 Kč false Program…
```

## Výchozí chování

Rozšíření protokolu dodá metodu všem, kdo ho splňují. Tomuhle stylu se říká programování s protokoly a ve Swiftu nahrazuje většinu dědičnosti:

```swift
protocol Pojmenovany {
    var jmeno: String { get }
}
extension Pojmenovany {
    func pozdrav() -> String { "Ahoj, \(jmeno)" }
}

struct Zak: Pojmenovany { let jmeno: String }
struct Robot: Pojmenovany {
    let jmeno: String
    func pozdrav() -> String { "Píp. \(jmeno)" }
}
print(Zak(jmeno: "Eva").pozdrav(), Robot(jmeno: "R2").pozdrav())
```
```vystup
Ahoj, Eva Píp. R2
```

## Skládání a generika

```swift
protocol Bezec { func bez() -> String }
protocol Plavec { func plav() -> String }

struct Pes: Bezec, Plavec {
    func bez() -> String { "běží" }
    func plav() -> String { "plave" }
}

func triatlon(_ z: some Bezec & Plavec) -> String { "\(z.bez()) a \(z.plav())" }
func nejvetsi<T: Comparable>(_ c: [T]) -> T? { c.max() }

print(triatlon(Pes()))
print(nejvetsi([3, 9, 4]) ?? 0, nejvetsi(["a", "c", "b"]) ?? "")
```
```vystup
běží a plave
9 c
```

- `some P` jeden konkrétní typ, který zná překladač
- `any P` jakýkoli typ, i různé vedle sebe v poli

## Protokoly, které potkáš pořád

- `Equatable` porovnání `==`
- `Hashable` klíč slovníku
- `Comparable` řazení
- `Codable` převod na JSON
- `Identifiable` má `id`, potřebují ho seznamy ve SwiftUI

U struktur stačí většinu z nich jen uvést a kód vznikne sám:

```swift
import Foundation

struct Kniha: Codable, Equatable {
    let nazev: String
    let rok: Int
}
let k = try JSONDecoder().decode(Kniha.self, from: Data(#"{"nazev": "Máj", "rok": 1836}"#.utf8))
print(k.nazev, k == Kniha(nazev: "Máj", rok: 1836))
```
```vystup
Máj true
```

!! Upozornění

Protokol `Odesilatel` má vlastnost `nazev`. V rozšíření mu dej metodu `posli(_ text: String) -> String`, která vrátí `název: text`. Splň ho strukturami `Email` a `Sms`.

? `extension Odesilatel { func posli(…) … { "\(nazev): \(text)" } }`

```start
let kanaly: [any Odesilatel] = [Email(), Sms()]
for k in kanaly { print(k.posli("hotovo")) }
```
```reseni
protocol Odesilatel {
    var nazev: String { get }
}
extension Odesilatel {
    func posli(_ text: String) -> String { "\(nazev): \(text)" }
}
struct Email: Odesilatel { let nazev = "E-mail" }
struct Sms: Odesilatel { let nazev = "SMS" }

let kanaly: [any Odesilatel] = [Email(), Sms()]
for k in kanaly { print(k.posli("hotovo")) }
```
```vystup
E-mail: hotovo
SMS: hotovo
```

!! Řaditelná verze

Struktuře `Verze(hlavni:, vedlejsi:)` přidej `Comparable`, aby ji šlo řadit. Rozhoduje hlavní číslo, pak vedlejší.

? `static func < (a: Verze, b: Verze) -> Bool { (a.hlavni, a.vedlejsi) < (b.hlavni, b.vedlejsi) }`

```start
struct Verze {
    let hlavni: Int
    let vedlejsi: Int
}

let v = [Verze(hlavni: 2, vedlejsi: 0), Verze(hlavni: 1, vedlejsi: 9), Verze(hlavni: 1, vedlejsi: 10)]
print(v.sorted().map { "\($0.hlavni).\($0.vedlejsi)" })
```
```reseni
struct Verze: Comparable {
    let hlavni: Int
    let vedlejsi: Int

    static func < (a: Verze, b: Verze) -> Bool {
        (a.hlavni, a.vedlejsi) < (b.hlavni, b.vedlejsi)
    }
}

let v = [Verze(hlavni: 2, vedlejsi: 0), Verze(hlavni: 1, vedlejsi: 9), Verze(hlavni: 1, vedlejsi: 10)]
print(v.sorted().map { "\($0.hlavni).\($0.vedlejsi)" })
```
```vystup
["1.9", "1.10", "2.0"]
```

?? Co může splnit protokol?
- Jen třída
* Struktura, třída i enum
- Jen struktura
= Proto se hodí víc než dědičnost.

?? K čemu je `extension`?
* Přidá funkce existujícímu typu
- Prodlouží text
- Vytvoří potomka
= Funguje i na `Int` nebo `String`.

?? Který protokol převádí typ na JSON?
- `Hashable`
* `Codable`
- `Identifiable`
= Zahrnuje `Encodable` i `Decodable`.

=== swift-09-oop-v-swiftu 12

Dědit umějí jen třídy:

```swift
class Zvire {
    let jmeno: String

    init(jmeno: String) {
        self.jmeno = jmeno
    }

    func zvuk() -> String { "..." }
    func predstav() -> String { "\(jmeno) dělá \(zvuk())" }
}

class Pes: Zvire {
    override func zvuk() -> String { "haf" }
}

class Stene: Pes {
    override func zvuk() -> String { super.zvuk().uppercased() + "!" }
}

let zvirata = [Zvire(jmeno: "Něco"), Pes(jmeno: "Rek"), Stene(jmeno: "Bob")]
for z in zvirata { print(z.predstav()) }
```
```vystup
Něco dělá ...
Rek dělá haf
Bob dělá HAF!
```

- `override` je povinné, překlep se tak prozradí
- `super` volá verzi rodiče
- `final class` dědění zakáže

## init v potomkovi

Nejdřív vlastní vlastnosti, potom `super.init`, až pak zbytek:

```swift
class Osoba {
    let jmeno: String
    init(jmeno: String) { self.jmeno = jmeno }
}

class Zak: Osoba {
    let trida: String

    init(jmeno: String, trida: String) {
        self.trida = trida
        super.init(jmeno: jmeno)
    }

    convenience init(novacek jmeno: String) {
        self.init(jmeno: jmeno, trida: "1.A")
    }
}

let z = Zak(novacek: "Eva")
print(z.jmeno, z.trida)
```
```vystup
Eva 1.A
```

`convenience init` je zkratka. Musí zavolat jiný `init` téže třídy.

>! `self` použiješ, až když mají všechny vlastnosti hodnotu. Jinak překladač hlásí `'self' used before 'super.init' call`.

## Zjištění typu

```swift
class Tvar {}
class Kruh: Tvar { let r = 5 }
class Bod: Tvar {}

let t: [Tvar] = [Kruh(), Bod()]
for x in t {
    if let k = x as? Kruh {
        print("kruh \(k.r)")
    } else {
        print("jiný", x is Kruh)
    }
}
```
```vystup
kruh 5
jiný false
```

`as?` vrátí optional. `as!` by při nesprávném typu aplikaci shodilo.

> V novém kódu dej přednost protokolům. Dědičnost potkáš hlavně ve starší knihovně UIKit.

!! Zaměstnanci

Od třídy `Zamestnanec` odvoď `Vedouci` s vlastností `premie`. Jeho `plat()` je plat rodiče plus prémie.

? V `init` nejdřív `self.premie = premie`, pak `super.init(…)`.

```start
class Zamestnanec {
    let jmeno: String
    let zaklad: Int
    init(jmeno: String, zaklad: Int) {
        self.jmeno = jmeno
        self.zaklad = zaklad
    }
    func plat() -> Int { zaklad }
}

let lide = [Zamestnanec(jmeno: "Jan", zaklad: 30000), Vedouci(jmeno: "Eva", zaklad: 40000, premie: 5000)]
for z in lide { print(z.jmeno, z.plat()) }
```
```reseni
class Zamestnanec {
    let jmeno: String
    let zaklad: Int
    init(jmeno: String, zaklad: Int) {
        self.jmeno = jmeno
        self.zaklad = zaklad
    }
    func plat() -> Int { zaklad }
}

class Vedouci: Zamestnanec {
    let premie: Int
    init(jmeno: String, zaklad: Int, premie: Int) {
        self.premie = premie
        super.init(jmeno: jmeno, zaklad: zaklad)
    }
    override func plat() -> Int { super.plat() + premie }
}

let lide = [Zamestnanec(jmeno: "Jan", zaklad: 30000), Vedouci(jmeno: "Eva", zaklad: 40000, premie: 5000)]
for z in lide { print(z.jmeno, z.plat()) }
```
```vystup
Jan 30000
Eva 45000
```

!! Zkrácený init

Třídě `Okno` přidej `convenience init(ctverec strana: Int)`, který nastaví oba rozměry stejně.

? `self.init(sirka: strana, vyska: strana)`

```start
class Okno {
    let sirka: Int
    let vyska: Int
    init(sirka: Int, vyska: Int) {
        self.sirka = sirka
        self.vyska = vyska
    }
}

let o = Okno(ctverec: 300)
print(o.sirka, o.vyska)
```
```reseni
class Okno {
    let sirka: Int
    let vyska: Int
    init(sirka: Int, vyska: Int) {
        self.sirka = sirka
        self.vyska = vyska
    }
    convenience init(ctverec strana: Int) {
        self.init(sirka: strana, vyska: strana)
    }
}

let o = Okno(ctverec: 300)
print(o.sirka, o.vyska)
```
```vystup
300 300
```

?? Které typy umějí dědit?
- Struktury
* Třídy
- Všechny
= Struktury místo toho používají protokoly.

?? Co musí udělat `convenience init`?
* Zavolat jiný `init` téže třídy
- Zavolat `super.init`
- Nastavit všechny vlastnosti sám
= Je to jen pohodlnější zkratka.

?? Co vrátí `x as? Kruh`, když `x` není kruh?
- Chybu
* `nil`
- Prázdný kruh
= `as!` by aplikaci shodilo.

@ Chyby a aplikace

=== swift-10-error-handling 13

Možné chyby vyjmenuješ v enumu a vyhodíš přes `throw`:

```swift
enum ChybaUctu: Error {
    case nedostatek(chybi: Int)
    case neplatnaCastka
}

func vyber(_ kc: Int, z zustatek: Int) throws -> Int {
    guard kc > 0 else { throw ChybaUctu.neplatnaCastka }
    guard kc <= zustatek else { throw ChybaUctu.nedostatek(chybi: kc - zustatek) }
    return zustatek - kc
}

for kc in [30, 250, 0] {
    do {
        print("zbývá", try vyber(kc, z: 100))
    } catch ChybaUctu.nedostatek(let chybi) {
        print("chybí \(chybi) Kč")
    } catch {
        print("jiná chyba: \(error)")
    }
}
```
```vystup
zbývá 70
chybí 150 Kč
jiná chyba: neplatnaCastka
```

- `throws` v hlavičce: funkce může selhat
- `try` před voláním, aby to bylo vidět
- `do … catch` chybu zachytí, v obecném `catch` je v proměnné `error`

## Kratší cesty

```swift
enum Chyba: Error { case spatne }
func cislo(_ t: String) throws -> Int {
    guard let n = Int(t) else { throw Chyba.spatne }
    return n
}
print((try? cislo("5")) ?? 0, (try? cislo("x")) ?? 0)

func soucet(_ a: String, _ b: String) throws -> Int {
    try cislo(a) + cislo(b)
}
print(try soucet("2", "3"))
```
```vystup
5 0
5
```

- `try?` udělá z chyby `nil`
- `try!` při chybě aplikaci shodí
- uvnitř `throws` funkce se chyba předá dál sama

## defer

Úklid, který proběhne vždy:

```swift
struct Vypadek: Error {}
func prace() throws {
    print("otevírám")
    defer { print("zavírám") }
    throw Vypadek()
}
do { try prace() } catch { print("chyba \(error)") }
```
```vystup
otevírám
zavírám
chyba Vypadek()
```

## Result

Výsledek nebo chyba jako hodnota. Hodí se, když ji potřebuješ uložit nebo předat:

```swift
enum SitovaChyba: Error { case bezSignalu }

func nacti(signal: Bool) -> Result<String, SitovaChyba> {
    signal ? .success("data") : .failure(.bezSignalu)
}
for s in [true, false] {
    switch nacti(signal: s) {
    case .success(let d): print("mám", d)
    case .failure(let e): print("selhalo", e)
    }
}
print(nacti(signal: true).map { $0.count })
```
```vystup
mám data
selhalo bezSignalu
success(4)
```

## async

Stejný zápis funguje i pro čekání na síť:

```swift
func stahni(_ co: String) async throws -> String {
    try await Task.sleep(nanoseconds: 50_000_000)
    return "staženo \(co)"
}
async let a = stahni("kurzy")
async let b = stahni("lekce")
print(try await a, try await b)
```
```vystup
staženo kurzy staženo lekce
```

`async let` spustí obojí zároveň, `await` na výsledek počká.

>! `try?` chybu potichu zahodí. Uživatel pak vidí prázdnou obrazovku a neví proč.

!! Ověření hesla

Vytvoř `enum ChybaHesla: Error` s možnostmi `kratke(minimum: Int)` a `bezCislice`. Funkce `over(_ h: String) throws` vyžaduje 8 znaků a číslici. Vypiš `ok`, `aspoň 8 znaků`, nebo `chybí číslice`.

? `h.contains(where: \.isNumber)`

```start
func over(_ h: String) throws {
}

for h in ["tajneheslo1", "abc1", "tajneheslo"] {
    do {
        try over(h)
        print("ok")
    } catch {
        print(error)
    }
}
```
```reseni
enum ChybaHesla: Error {
    case kratke(minimum: Int)
    case bezCislice
}

func over(_ h: String) throws {
    guard h.count >= 8 else { throw ChybaHesla.kratke(minimum: 8) }
    guard h.contains(where: \.isNumber) else { throw ChybaHesla.bezCislice }
}

for h in ["tajneheslo1", "abc1", "tajneheslo"] {
    do {
        try over(h)
        print("ok")
    } catch ChybaHesla.kratke(let minimum) {
        print("aspoň \(minimum) znaků")
    } catch ChybaHesla.bezCislice {
        print("chybí číslice")
    } catch {
        print(error)
    }
}
```
```vystup
ok
aspoň 8 znaků
chybí číslice
```

!! Dělení s Result

Napiš `vydel(_ a: Int, _ b: Int) -> Result<Int, ChybaDeleni>`. Výsledky pro (10, 2) a (1, 0) vypiš jako číslo, nebo `nulou nejde`.

? `b == 0 ? .failure(.nulou) : .success(a / b)`

```start
enum ChybaDeleni: Error { case nulou }

for (a, b) in [(10, 2), (1, 0)] {
    print(a, b)
}
```
```reseni
enum ChybaDeleni: Error { case nulou }

func vydel(_ a: Int, _ b: Int) -> Result<Int, ChybaDeleni> {
    b == 0 ? .failure(.nulou) : .success(a / b)
}

for (a, b) in [(10, 2), (1, 0)] {
    switch vydel(a, b) {
    case .success(let v): print(v)
    case .failure: print("nulou nejde")
    }
}
```
```vystup
5
nulou nejde
```

?? Co udělá `try?`?
* Při chybě vrátí `nil`
- Zopakuje pokus
- Vypíše chybu
= Důvod chyby se tím ztratí.

?? Co musí být před voláním funkce s `throws`?
- `catch`
* `try`
- `await`
= Je hned vidět, kde může kód selhat.

?? Kdy proběhne `defer`?
- Jen po chybě
* Při každém odchodu z bloku
- Na začátku
= Proto se hodí na zavření souboru.

=== swift-11-swiftui-základy 15

**SwiftUI** popisuje obrazovku kódem. Řekneš, jak má vypadat pro daná data, a o překreslení se postará systém. Potřebuješ Mac s Xcode, nebo Swift Playgrounds na iPadu.

```swift nespoustet
import SwiftUI

struct Pozdrav: View {
    var body: some View {
        VStack(spacing: 12) {
            Image(systemName: "sun.max.fill")
                .font(.largeTitle)
                .foregroundStyle(.orange)
            Text("Dobré ráno")
                .font(.title)
            Text("Dnes tě čekají 3 lekce")
                .foregroundStyle(.secondary)
        }
        .padding()
    }
}

#Preview {
    Pozdrav()
}
```

- každá část obrazovky je struktura s protokolem `View`
- `body` popisuje obsah
- `VStack` skládá pod sebe, `HStack` vedle sebe, `ZStack` přes sebe
- **modifikátory** s tečkou mění vzhled, záleží na jejich pořadí
- `#Preview` ukáže výsledek hned vedle kódu

## @State: data obrazovky

```swift nespoustet
struct Pocitadlo: View {
    @State private var pocet = 0

    var body: some View {
        VStack {
            Text("Klepnuto \(pocet)×")
            Button("Přidat") {
                pocet += 1
            }
            .buttonStyle(.borderedProminent)
        }
    }
}
```

Když se `@State` změní, SwiftUI obrazovku překreslí. Text ručně nenastavuješ.

>! Obyčejnou `var` uvnitř `View` měnit nejde. Data, která se mění, potřebují `@State`.

## @Binding: půjčená data

Dílčí část mění data, která vlastní rodič. Dolar předá spojení, ne hodnotu:

```swift nespoustet
struct Prepinac: View {
    @Binding var zapnuto: Bool

    var body: some View {
        Toggle("Upozornění", isOn: $zapnuto)
    }
}

struct Nastaveni: View {
    @State private var upozorneni = true

    var body: some View {
        Prepinac(zapnuto: $upozorneni)
    }
}
```

Data sdílená mezi obrazovkami patří do třídy označené `@Observable`.

## Seznam a přechod

```swift nespoustet
struct Kurz: Identifiable, Hashable {
    let id: Int
    let nazev: String
}

struct Kurzy: View {
    let kurzy = [Kurz(id: 1, nazev: "Swift"), Kurz(id: 2, nazev: "Kotlin")]

    var body: some View {
        NavigationStack {
            List(kurzy) { kurz in
                NavigationLink(kurz.nazev, value: kurz)
            }
            .navigationTitle("Kurzy")
            .navigationDestination(for: Kurz.self) { kurz in
                Text("Kurz \(kurz.nazev)")
            }
        }
    }
}
```

`List` potřebuje prvky `Identifiable`, podle `id` pozná, co přibylo a zmizelo.

> Logiku drž mimo `View`, v obyčejných strukturách. Vyzkoušíš ji pak i bez obrazovky, třeba tady.

!![fill:swift] Stav obrazovky

Napiš řádek, který uvnitř `View` založí soukromý stav `jmeno` s prázdným textem.

? `@State private var …`

```reseni
@State private var jmeno = ""
```
```prijmi
/@State private var jmeno(: String)? ?= ?""/
```

!! Data pro seznam

Logika obrazovky s úkoly: struktura `Ukoly` má metody `pridej(_:)` (prázdný text ignoruje), `prepni(id:)` a počítanou vlastnost `zbyva`.

? `if let i = polozky.firstIndex(where: { $0.id == id }) { polozky[i].hotovo.toggle() }`

```start
struct Ukol: Identifiable {
    let id: Int
    let text: String
    var hotovo = false
}

struct Ukoly {
    var polozky: [Ukol] = []
}

var u = Ukoly()
u.pridej("Nákup")
u.pridej("")
u.pridej("Běh")
u.prepni(id: 1)
u.prepni(id: 99)
print(u.polozky.count, u.zbyva)
```
```reseni
struct Ukol: Identifiable {
    let id: Int
    let text: String
    var hotovo = false
}

struct Ukoly {
    var polozky: [Ukol] = []
    var zbyva: Int { polozky.filter { !$0.hotovo }.count }

    mutating func pridej(_ text: String) {
        guard !text.isEmpty else { return }
        polozky.append(Ukol(id: polozky.count + 1, text: text))
    }

    mutating func prepni(id: Int) {
        if let i = polozky.firstIndex(where: { $0.id == id }) {
            polozky[i].hotovo.toggle()
        }
    }
}

var u = Ukoly()
u.pridej("Nákup")
u.pridej("")
u.pridej("Běh")
u.prepni(id: 1)
u.prepni(id: 99)
print(u.polozky.count, u.zbyva)
```
```vystup
2 1
```

?? Co se stane při změně `@State`?
* SwiftUI obrazovku překreslí
- Nic, dokud nezavoláš `reload`
- Aplikace se restartuje
= Popisuješ výsledek, ne jednotlivé kroky.

?? K čemu je `@Binding`?
- Ukládá data na disk
* Dovolí menší části měnit data, která vlastní rodič
- Spojuje dvě obrazovky animací
= Předává se s dolarem: `$upozorneni`.

?? Co musí mít prvky pro `List(kurzy)`?
- `Codable`
* `Identifiable`
- `Comparable`
= Podle `id` se poznají změny.

=== swift-12-malý-projekt 60

Postavíš aplikaci s počasím: vybereš město, uvidíš teplotu a předpověď. Data dává zdarma a bez registrace služba Open-Meteo.

## Návrh

- `Predpoved` data z internetu (`Codable`)
- `PocasiSluzba` protokol, skutečná a zkušební verze
- `PocasiModel` stav obrazovky: načítám, hotovo, chyba
- `PocasiView` jen kreslí

## Data

```swift
import Foundation

struct Odpoved: Codable {
    struct Ted: Codable {
        let temperature: Double
        let weathercode: Int
    }
    let currentWeather: Ted
}

let json = #"{"current_weather": {"temperature": 21.4, "weathercode": 2}}"#
let d = JSONDecoder()
d.keyDecodingStrategy = .convertFromSnakeCase
let o = try d.decode(Odpoved.self, from: Data(json.utf8))
print(o.currentWeather.temperature, o.currentWeather.weathercode)
```
```vystup
21.4 2
```

`convertFromSnakeCase` spojí `current_weather` z internetu s `currentWeather` ve Swiftu.

## Stažení

```swift nespoustet
protocol PocasiSluzba {
    func nacti(sirka: Double, delka: Double) async throws -> Odpoved
}

struct OpenMeteo: PocasiSluzba {
    func nacti(sirka: Double, delka: Double) async throws -> Odpoved {
        var c = URLComponents(string: "https://api.open-meteo.com/v1/forecast")!
        c.queryItems = [
            .init(name: "latitude", value: String(sirka)),
            .init(name: "longitude", value: String(delka)),
            .init(name: "current_weather", value: "true"),
        ]
        let (data, odpoved) = try await URLSession.shared.data(from: c.url!)
        guard (odpoved as? HTTPURLResponse)?.statusCode == 200 else {
            throw URLError(.badServerResponse)
        }
        let d = JSONDecoder()
        d.keyDecodingStrategy = .convertFromSnakeCase
        return try d.decode(Odpoved.self, from: data)
    }
}
```

>! Internet selže vždy v nejhorší chvíli. Obrazovka musí umět tři stavy: načítám, hotovo a chyba s tlačítkem „Zkusit znovu“.

## Obrazovka

```swift nespoustet
struct PocasiView: View {
    @State private var model = PocasiModel(sluzba: OpenMeteo())

    var body: some View {
        Group {
            switch model.stav {
            case .nacitam: ProgressView()
            case .hotovo(let p): Text("\(p.teplota)°").font(.largeTitle)
            case .chyba(let text): Button("\(text). Zkusit znovu") { Task { await model.nacti() } }
            }
        }
        .task { await model.nacti() }
    }
}
```

## Postup

1. Převod kódů počasí (první cvičení) a stav (druhé). Jdou vyzkoušet bez Macu.
2. V Xcode založ projekt iOS App a vlož obrazovku.
3. Přidej seznam měst s `NavigationStack`.
4. Ulož poslední město přes `@AppStorage`.
5. Přidej předpověď na týden.

!! 1. Popis počasí

Napiš `popis(kod: Int) -> (text: String, ikona: String)`: 0 `jasno` a `sun.max`, 1 až 3 `oblačno` a `cloud.sun`, 51 až 67 `déšť` a `cloud.rain`, 71 až 77 `sníh` a `snowflake`, jinak `neznámé` a `questionmark`.

? `switch kod { case 0: … case 1...3: … }`

```start
for k in [0, 2, 61, 75, 999] {
    print(k)
}
```
```reseni
func popis(kod: Int) -> (text: String, ikona: String) {
    switch kod {
    case 0: ("jasno", "sun.max")
    case 1...3: ("oblačno", "cloud.sun")
    case 51...67: ("déšť", "cloud.rain")
    case 71...77: ("sníh", "snowflake")
    default: ("neznámé", "questionmark")
    }
}

for k in [0, 2, 61, 75, 999] {
    let p = popis(kod: k)
    print(p.text, p.ikona)
}
```
```vystup
jasno sun.max
oblačno cloud.sun
déšť cloud.rain
sníh snowflake
neznámé questionmark
```

!! 2. Stav obrazovky

Doplň `PocasiModel.nacti()`. Nastaví `.nacitam`, zavolá službu a uloží `.hotovo(teplota)` se zaokrouhlenou teplotou, nebo `.chyba("Nejde načíst")`.

? `do { let t = try await sluzba.teplota(); stav = .hotovo(Int(t.rounded())) } catch { … }`

```start
protocol Sluzba { func teplota() async throws -> Double }
struct Zkusebni: Sluzba { func teplota() async throws -> Double { 21.6 } }
struct Rozbita: Sluzba {
    struct Vypadek: Error {}
    func teplota() async throws -> Double { throw Vypadek() }
}

enum Stav { case nacitam, hotovo(Int), chyba(String) }

class PocasiModel {
    var stav = Stav.nacitam
    let sluzba: any Sluzba
    init(sluzba: any Sluzba) { self.sluzba = sluzba }

    func nacti() async {
    }
}

for s in [Zkusebni(), Rozbita()] as [any Sluzba] {
    let m = PocasiModel(sluzba: s)
    await m.nacti()
    print(m.stav)
}
```
```reseni
protocol Sluzba { func teplota() async throws -> Double }
struct Zkusebni: Sluzba { func teplota() async throws -> Double { 21.6 } }
struct Rozbita: Sluzba {
    struct Vypadek: Error {}
    func teplota() async throws -> Double { throw Vypadek() }
}

enum Stav { case nacitam, hotovo(Int), chyba(String) }

class PocasiModel {
    var stav = Stav.nacitam
    let sluzba: any Sluzba
    init(sluzba: any Sluzba) { self.sluzba = sluzba }

    func nacti() async {
        stav = .nacitam
        do {
            let t = try await sluzba.teplota()
            stav = .hotovo(Int(t.rounded()))
        } catch {
            stav = .chyba("Nejde načíst")
        }
    }
}

for s in [Zkusebni(), Rozbita()] as [any Sluzba] {
    let m = PocasiModel(sluzba: s)
    await m.nacti()
    print(m.stav)
}
```
```vystup
hotovo(22)
chyba("Nejde načíst")
```

?? Proč je služba za protokolem?
* Ve zkoušce ji nahradí verze bez internetu
- Protokol je rychlejší
- Vyžaduje to Xcode
= Vyzkoušíš tak i výpadek.

?? Které stavy musí obrazovka s daty z internetu umět?
- Jen hotovo
* Načítám, hotovo a chyba
- Hotovo a prázdno
= Bez nich uživatel nepozná, co se děje.

?? Co dělá `convertFromSnakeCase`?
- Překládá jazyky
* Spojí `current_weather` s vlastností `currentWeather`
- Šifruje data
= Nemusíš pak vypisovat jména ručně.
