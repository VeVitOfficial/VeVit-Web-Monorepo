@ Základy a vlastnictví

=== rust-01-úvod-do-rustu 11

Rust je stejně rychlý jako C++, ale překladač ti nedovolí většinu chyb s pamětí. Používá se v prohlížečích, operačních systémech, na serverech i v nástrojích pro příkazovou řádku.

```rust
fn main() {
    println!("Ahoj, světe!");
}
```
```vystup
Ahoj, světe!
```

- `fn main()` je začátek programu
- `println!` vypíše řádek. Vykřičník znamená **makro**, ne funkci.

## Cargo

Nainstaluj Rust z rustup.rs. Dostaneš i **cargo**, které zakládá projekty, stahuje knihovny, překládá a testuje:

```bash nespoustet
cargo new pozdrav
cd pozdrav
cargo run
```

- `cargo check` rychle ověří, že kód jde přeložit
- `cargo test` spustí testy
- `cargo build --release` vytvoří rychlou verzi pro vydání
- `cargo add serde` přidá knihovnu (v Rustu **crate**)

Nastavení projektu je v `Cargo.toml`, kód v `src/main.rs`.

## Proměnné

```rust
let jmeno = "Eva";
let mut vek = 16;
vek += 1;
println!("{jmeno} má {vek} let, za deset {}", vek + 10);
```
```vystup
Eva má 17 let, za deset 27
```

Proměnné jsou **neměnné**. Změnu povolí `mut`. Typ se odvodí, nebo ho napíšeš: `let vek: i32 = 16;`.

- `i32`, `i64` celá čísla, `u32` jen nezáporná, `usize` pro indexy
- `f64` desetinná, `bool`, `char`

## Podmínky, smyčky a funkce

```rust
fn popis(n: i32) -> &'static str {
    if n % 2 == 0 { "sudé" } else { "liché" }
}

fn main() {
    for i in 1..=3 {
        println!("{i} je {}", popis(i));
    }
    let mut n = 100;
    while n > 10 {
        n /= 2;
    }
    println!("{n}");
}
```
```vystup
1 je liché
2 je sudé
3 je liché
6
```

`1..=3` je rozsah včetně trojky, `1..3` bez ní. Poslední výraz **bez středníku** je výsledek funkce.

> Chybové hlášky Rustu jsou dlouhé, ale výborné. Často obsahují i hotovou opravu. Čti je celé.

!! První program

Napiš funkci `obsah(a: u32, b: u32) -> u32` a vypiš `Obsah 3 × 4 = 12`.

? Poslední výraz bez středníku: `a * b`.

```start
fn main() {
    println!("Obsah 3 × 4 = ?");
}
```
```reseni
fn obsah(a: u32, b: u32) -> u32 {
    a * b
}

fn main() {
    println!("Obsah 3 × 4 = {}", obsah(3, 4));
}
```
```vystup
Obsah 3 × 4 = 12
```

!! FizzBuzz

Pro čísla 1 až 15 vypiš `Fizz` u násobků tří, `Buzz` u násobků pěti, `FizzBuzz` u obou, jinak číslo. Vše na jeden řádek, za každým mezera.

? Nejdřív testuj násobek 15. Bez přechodu na nový řádek vypisuje `print!`.

```start
fn main() {
    for i in 1..=15 {
        print!("{i} ");
    }
}
```
```reseni
fn main() {
    for i in 1..=15 {
        if i % 15 == 0 {
            print!("FizzBuzz ");
        } else if i % 3 == 0 {
            print!("Fizz ");
        } else if i % 5 == 0 {
            print!("Buzz ");
        } else {
            print!("{i} ");
        }
    }
    println!();
}
```
```vystup
1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz
```

?? Jak povolíš změnu proměnné?
- `var x`
* `let mut x`
- `const x`
= Bez `mut` překladač změnu odmítne.

?? Co znamená vykřičník v `println!`?
- Zvýrazněný text
* Je to makro
- Funkce může selhat
= Makro se rozbalí na kód už při překladu.

?? Co udělá `cargo check`?
* Ověří kód bez vytvoření programu
- Spustí testy
- Stáhne Rust
= Je rychlejší než úplný překlad.

=== rust-02-ownership 14

Vlastnictví je hlavní nápad Rustu. Díky němu nepotřebuje `delete` ani úklidového pomocníka na pozadí.

- každá hodnota má **jednoho vlastníka**
- když vlastník zanikne, hodnota se uvolní
- přiřazení nebo předání vlastnictví **přesune**

```rust
let a = String::from("ahoj");
let b = a;
println!("{b}");
// println!("{a}"); // chyba: a už nic nevlastní
```
```vystup
ahoj
```

Po `let b = a` text vlastní `b`. Kdyby ho vlastnily obě proměnné, uvolnil by se dvakrát.

## Kopie na požádání

```rust
let a = String::from("ahoj");
let b = a.clone();
println!("{a} {b}");
```
```vystup
ahoj ahoj
```

`clone` zkopíruje i data. Stojí to čas, proto je to v kódu vidět.

## Copy: jednoduché typy

Čísla, `bool` a `char` jsou malé a kopírují se samy:

```rust
let x = 5;
let y = x;
println!("{x} {y}");
```
```vystup
5 5
```

## Funkce také přebírají

```rust
fn delka(s: String) -> usize {
    s.len()
} // tady s zaniká

fn pridej(mut s: String) -> String {
    s.push('!');
    s
}

fn main() {
    let a = String::from("ahoj");
    let a = pridej(a);
    println!("{a}");
    println!("{}", delka(a));
    // a už nejde použít, převzala ho funkce delka
}
```
```vystup
ahoj!
5
```

Vracet vše zpět by bylo otravné. Od toho je půjčování v další lekci.

## Kdy se uvolní

```rust
struct Stopa(&'static str);

impl Drop for Stopa {
    fn drop(&mut self) {
        println!("uvolňuji {}", self.0);
    }
}

fn main() {
    let _a = Stopa("první");
    {
        let _b = Stopa("vnitřní");
    }
    println!("konec");
}
```
```vystup
uvolňuji vnitřní
konec
uvolňuji první
```

>! Chyba `borrow of moved value` znamená, že hodnotu používáš po přesunu. Většinou stačí předat `&hodnota`. `clone` je až druhá možnost.

!! Oprav přesun

Program nejde přeložit. Uprav ho pomocí `clone` tak, aby vypsal oba řádky.

? `uloz(jmeno.clone());`

```start
fn uloz(s: String) {
    println!("ukládám {s}");
}

fn main() {
    let jmeno = String::from("Eva");
    uloz(jmeno);
    println!("hotovo, {jmeno}");
}
```
```reseni
fn uloz(s: String) {
    println!("ukládám {s}");
}

fn main() {
    let jmeno = String::from("Eva");
    uloz(jmeno.clone());
    println!("hotovo, {jmeno}");
}
```
```vystup
ukládám Eva
hotovo, Eva
```

!! Převezmi a vrať

Napiš funkci `podepis(text: String, jmeno: &str) -> String`, která text převezme, připojí `, ` a jméno a vrátí ho.

? `let mut text = text; text.push_str(jmeno);` nebo `mut` přímo u parametru.

```start
fn main() {
    let dopis = String::from("S pozdravem");
    println!("{dopis}");
}
```
```reseni
fn podepis(mut text: String, jmeno: &str) -> String {
    text.push_str(", ");
    text.push_str(jmeno);
    text
}

fn main() {
    let dopis = String::from("S pozdravem");
    let dopis = podepis(dopis, "Eva");
    println!("{dopis}");
}
```
```vystup
S pozdravem, Eva
```

?? Co se stane s `a` po `let b = a;`, když je `a` typu `String`?
- Obě proměnné sdílejí text
* `a` už nejde použít
- Text se zkopíruje
= Vlastnictví se přesunulo do `b`.

?? Proč po `let y = x;` u čísla `x` dál funguje?
* Čísla jsou `Copy`, vytvoří se kopie
- Čísla nemají vlastníka
- Překladač to přehlédne
= Totéž platí pro `bool` a `char`.

?? Kdy se uvolní paměť hodnoty?
- Po zavolání `delete`
* Když zanikne její vlastník
- Až na konci programu
= Obvykle na konci bloku.

=== rust-03-borrowing 14

Místo předání vlastnictví můžeš hodnotu **půjčit** referencí `&`:

```rust
fn delka(s: &String) -> usize {
    s.len()
}

fn main() {
    let a = String::from("ahoj");
    println!("{} {}", delka(&a), a);
}
```
```vystup
4 ahoj
```

Funkce se jen podívá, vlastníkem zůstává `a`.

## Půjčení ke změně

```rust
fn zakric(s: &mut String) {
    s.push('!');
}

fn main() {
    let mut a = String::from("ahoj");
    zakric(&mut a);
    zakric(&mut a);
    println!("{a}");

    let mut cislo = 5;
    let r = &mut cislo;
    *r += 1;
    println!("{cislo}");
}
```
```vystup
ahoj!!
6
```

`mut` musí být u proměnné i u reference. Hvězdička sáhne na samotnou hodnotu.

## Pravidlo

V jednu chvíli smíš mít **buď**:

- libovolně mnoho referencí ke čtení, **nebo**
- jednu jedinou ke změně

Nikdo tak nemění data, která právě čte někdo jiný. Reference platí do svého **posledního použití**:

```rust
let mut v = vec![1, 2, 3];
let prvni = &v[0];
println!("{prvni}"); // tady výpůjčka končí
v.push(4);
println!("{v:?}");
```
```vystup
1
[1, 2, 3, 4]
```

Kdybys `prvni` vypsal až po `push`, překlad selže. Přidání mohlo seznam v paměti přestěhovat a reference by ukazovala do prázdna.

>! Chyba `cannot borrow as mutable because it is also borrowed as immutable`: posuň poslední použití první reference před změnu, nebo si hodnotu zkopíruj.

## Visící reference

```rust nespoustet
fn vytvor() -> &String {   // nejde přeložit
    let s = String::from("ahoj");
    &s
}                          // s tady zaniká
```

Reference by přežila svá data. Vrať přímo `String` a vlastnictví se přesune ven.

!! Půjč místo přesunu

Uprav funkci `soucet` tak, aby si seznam jen půjčila a program šel přeložit.

? Parametr `&Vec<i32>`, volání `soucet(&cisla)`.

```start
fn soucet(cisla: Vec<i32>) -> i32 {
    let mut s = 0;
    for c in cisla {
        s += c;
    }
    s
}

fn main() {
    let cisla = vec![3, 4, 5];
    println!("{}", soucet(cisla));
    println!("{cisla:?}");
}
```
```reseni
fn soucet(cisla: &Vec<i32>) -> i32 {
    let mut s = 0;
    for c in cisla {
        s += c;
    }
    s
}

fn main() {
    let cisla = vec![3, 4, 5];
    println!("{}", soucet(&cisla));
    println!("{cisla:?}");
}
```
```vystup
12
[3, 4, 5]
```

!! Uprav na místě

Napiš funkci `zdvojnasob(cisla: &mut Vec<i32>)`, která každé číslo vynásobí dvěma přímo v seznamu.

? `for c in cisla.iter_mut() { *c *= 2; }`

```start
fn main() {
    let mut cisla = vec![1, 5, 10];
    println!("{cisla:?}");
}
```
```reseni
fn zdvojnasob(cisla: &mut Vec<i32>) {
    for c in cisla.iter_mut() {
        *c *= 2;
    }
}

fn main() {
    let mut cisla = vec![1, 5, 10];
    zdvojnasob(&mut cisla);
    println!("{cisla:?}");
}
```
```vystup
[2, 10, 20]
```

?? Kolik může být zároveň referencí `&mut` na jednu hodnotu?
* Jedna
- Dvě
- Libovolně mnoho
= A po tu dobu ani žádná ke čtení.

?? Jak dlouho výpůjčka trvá?
- Do konce funkce
* Do posledního použití reference
- Do konce programu
= Proto často stačí přehodit řádky.

?? Proč nejde vrátit referenci na místní proměnnou?
- Je to pomalé
* Proměnná na konci funkce zanikne
- Reference jsou jen pro čísla
= Vrať samotnou hodnotu.

=== rust-04-slices 12

**Slice** (řez) je půjčený pohled na část dat. Nic nekopíruje.

```rust
let cisla = [10, 20, 30, 40, 50];
let cast = &cisla[1..4];
println!("{cast:?} {} {}", cast.len(), cast[0]);
println!("{:?} {:?}", &cisla[..2], &cisla[3..]);
```
```vystup
[20, 30, 40] 3 20
[10, 20] [40, 50]
```

- `[1..4]` od indexu 1 do 3
- `[1..=4]` včetně 4
- `[..2]` od začátku, `[3..]` do konce

Přístup mimo rozsah program bezpečně zastaví (`panic`), cizí paměť nepřečte.

## Slice jako parametr

`&[i32]` přijme pole, vektor i jejich část. Je lepší než `&Vec<i32>`:

```rust
fn nejvetsi(c: &[i32]) -> i32 {
    let mut max = c[0];
    for &x in c {
        if x > max {
            max = x;
        }
    }
    max
}

fn main() {
    let v = vec![3, 9, 4];
    println!("{} {}", nejvetsi(&v), nejvetsi(&[1, 2, 3][..2]));
}
```
```vystup
9 2
```

## Text: String a &str

- `String` vlastní text a může růst
- `&str` je řez textu, jen ke čtení. Je to i každý text v uvozovkách.

Parametry proto piš jako `&str`. Přijmou obojí:

```rust
fn prvni_slovo(s: &str) -> &str {
    match s.find(' ') {
        Some(i) => &s[..i],
        None => s,
    }
}

fn main() {
    let veta = String::from("Rust je rychlý");
    println!("{} {}", prvni_slovo(&veta), prvni_slovo("jedno"));
}
```
```vystup
Rust jedno
```

>! Rozsahy v textu jsou v **bajtech**. Písmeno `ž` má dva a řez uprostřed něj program shodí. Na znaky použij `chars()`.

```rust
let s = "žába";
println!("{} {}", s.len(), s.chars().count());
println!("{}", s.chars().take(2).collect::<String>());
println!("{}", s.chars().rev().collect::<String>());
```
```vystup
6 4
žá
abáž
```

!! Průměr úseku

Napiš funkci `prumer(c: &[f64]) -> f64` a vypiš průměr celého pole a jeho posledních dvou prvků.

? `c.iter().sum::<f64>() / c.len() as f64`

```start
fn main() {
    let c = [1.0, 2.0, 4.0, 5.0];
    println!("{c:?}");
}
```
```reseni
fn prumer(c: &[f64]) -> f64 {
    c.iter().sum::<f64>() / c.len() as f64
}

fn main() {
    let c = [1.0, 2.0, 4.0, 5.0];
    println!("{}", prumer(&c));
    println!("{}", prumer(&c[2..]));
}
```
```vystup
3
4.5
```

!! Přípona souboru

Napiš funkci `pripona(nazev: &str) -> &str`, která vrátí text za poslední tečkou, nebo prázdný text.

? `rfind('.')` vrátí pozici poslední tečky.

```start
fn pripona(nazev: &str) -> &str {
    nazev
}

fn main() {
    for n in ["foto.jpg", "archiv.tar.gz", "README"] {
        println!("[{}]", pripona(n));
    }
}
```
```reseni
fn pripona(nazev: &str) -> &str {
    match nazev.rfind('.') {
        Some(i) => &nazev[i + 1..],
        None => "",
    }
}

fn main() {
    for n in ["foto.jpg", "archiv.tar.gz", "README"] {
        println!("[{}]", pripona(n));
    }
}
```
```vystup
[jpg]
[gz]
[]
```

?? Které prvky vybere `&c[1..3]`?
* S indexy 1 a 2
- S indexy 1, 2 a 3
- První tři
= Konec rozsahu se nepočítá.

?? Jaký typ zvolit pro textový parametr jen ke čtení?
- `String`
* `&str`
- `&String`
= Přijme `String` i text v uvozovkách.

?? Proč může `&s[0..1]` program shodit?
- Text je prázdný vždy
* Rozsah je v bajtech a může rozříznout písmeno
- Řez textu není povolený
= Písmena s diakritikou mají víc bajtů.

@ Vlastní typy

=== rust-05-structs-a-metody 13

```rust
#[derive(Debug, Clone, PartialEq)]
struct Kniha {
    nazev: String,
    stran: u32,
}

impl Kniha {
    fn nova(nazev: &str, stran: u32) -> Self {
        Self { nazev: nazev.to_string(), stran }
    }

    fn je_dlouha(&self) -> bool {
        self.stran > 300
    }

    fn pridej_strany(&mut self, kolik: u32) {
        self.stran += kolik;
    }
}

fn main() {
    let mut k = Kniha::nova("Babička", 280);
    println!("{} {}", k.nazev, k.je_dlouha());
    k.pridej_strany(50);
    println!("{} {k:?}", k.je_dlouha());
}
```
```vystup
Babička false
true Kniha { nazev: "Babička", stran: 330 }
```

Data popisuje `struct`, chování patří do bloku `impl`.

- `&self` metoda jen čte
- `&mut self` metoda mění
- `self` metoda objekt spotřebuje
- bez `self` je to **přidružená funkce**, volá se `Kniha::nova(…)`. Tak se píšou konstruktory.

`Self` je zkratka za jméno typu.

## derive

Překladač doplní běžné schopnosti za tebe:

- `Debug` výpis přes `{:?}`, přehledněji `{:#?}`
- `Clone` metoda `clone`
- `PartialEq` porovnání `==`
- `Default` výchozí hodnoty

## Úprava kopie

```rust
#[derive(Debug, Default, Clone)]
struct Nastaveni {
    hlasitost: u8,
    titulky: bool,
    jazyk: String,
}

fn main() {
    let zaklad = Nastaveni { jazyk: "cs".into(), ..Default::default() };
    let tiche = Nastaveni { titulky: true, ..zaklad.clone() };
    println!("{zaklad:?}");
    println!("{tiche:?}");
}
```
```vystup
Nastaveni { hlasitost: 0, titulky: false, jazyk: "cs" }
Nastaveni { hlasitost: 0, titulky: true, jazyk: "cs" }
```

`..zaklad` doplní zbylé vlastnosti.

## Tuple struct

```rust
struct Metry(f64);
struct Bod(i32, i32);

let d = Metry(3.5);
let b = Bod(1, 2);
println!("{} {} {}", d.0, b.0, b.1);
```
```vystup
3.5 1 2
```

`Metry` a obyčejné `f64` pak nejde splést.

> Vlastnosti jsou mimo svůj modul soukromé. Zpřístupní je `pub`.

!! Obdélník

Doplň struktuře `Obdelnik` konstruktor `novy`, metody `obsah` a `vejde_se(&self, jiny: &Obdelnik) -> bool` (jiný je v obou rozměrech menší).

? `self.sirka > jiny.sirka && self.vyska > jiny.vyska`

```start
struct Obdelnik {
    sirka: u32,
    vyska: u32,
}

fn main() {
    let a = Obdelnik::novy(8, 7);
    let b = Obdelnik::novy(5, 1);
    println!("{} {} {}", a.obsah(), a.vejde_se(&b), b.vejde_se(&a));
}
```
```reseni
struct Obdelnik {
    sirka: u32,
    vyska: u32,
}

impl Obdelnik {
    fn novy(sirka: u32, vyska: u32) -> Self {
        Self { sirka, vyska }
    }

    fn obsah(&self) -> u32 {
        self.sirka * self.vyska
    }

    fn vejde_se(&self, jiny: &Obdelnik) -> bool {
        self.sirka > jiny.sirka && self.vyska > jiny.vyska
    }
}

fn main() {
    let a = Obdelnik::novy(8, 7);
    let b = Obdelnik::novy(5, 1);
    println!("{} {} {}", a.obsah(), a.vejde_se(&b), b.vejde_se(&a));
}
```
```vystup
56 true false
```

!! Počítadlo

Vytvoř `Pocitadlo` s `Default` a `Debug`. Metoda `zvys` přičte 1, `konec(self) -> u32` objekt spotřebuje a vrátí hodnotu. Nakonec vypiš výsledek po třech zvýšeních.

? `#[derive(Debug, Default)]` a `Pocitadlo::default()`.

```start
struct Pocitadlo {
    hodnota: u32,
}

fn main() {
    let mut p = Pocitadlo::default();
    println!("{p:?}");
}
```
```reseni
#[derive(Debug, Default)]
struct Pocitadlo {
    hodnota: u32,
}

impl Pocitadlo {
    fn zvys(&mut self) {
        self.hodnota += 1;
    }

    fn konec(self) -> u32 {
        self.hodnota
    }
}

fn main() {
    let mut p = Pocitadlo::default();
    println!("{p:?}");
    for _ in 0..3 {
        p.zvys();
    }
    println!("{}", p.konec());
}
```
```vystup
Pocitadlo { hodnota: 0 }
3
```

?? Co potřebuje metoda, která mění vlastnosti?
- `&self`
* `&mut self`
- `self`
= A proměnná s objektem musí být `mut`.

?? Jak se volá přidružená funkce `nova`?
* `Kniha::nova(…)`
- `kniha.nova(…)`
- `new Kniha(…)`
= Nemá parametr `self`.

?? Co umožní `#[derive(Debug)]`?
- Rychlejší překlad
* Výpis přes `{:?}`
- Krokování programu
= Pro výpis přes `{}` bys musel napsat vlastní `Display`.

=== rust-06-enums-a-pattern-matching 14

`enum` je hodnota, která má jednu z několika podob. Každá může nést vlastní data:

```rust
enum Platba {
    Hotove,
    Karta(String),
    Prevod { ucet: String, symbol: u32 },
}

fn popis(p: &Platba) -> String {
    match p {
        Platba::Hotove => "hotově".to_string(),
        Platba::Karta(cislo) => format!("karta končící {cislo}"),
        Platba::Prevod { ucet, symbol } => format!("převod {ucet}, VS {symbol}"),
    }
}

fn main() {
    for p in [
        Platba::Hotove,
        Platba::Karta("4242".into()),
        Platba::Prevod { ucet: "123/0100".into(), symbol: 77 },
    ] {
        println!("{}", popis(&p));
    }
}
```
```vystup
hotově
karta končící 4242
převod 123/0100, VS 77
```

`match` musí pokrýt **všechny** podoby. Přidáš-li novou, překladač ukáže každé místo, které ji ještě neřeší.

## Vzory

```rust
for n in [0, 7, 15, 200, -3] {
    let popis = match n {
        0 => "nula",
        1..=9 => "jednociferné",
        x if x < 0 => "záporné",
        10 | 15 | 20 => "oblíbené",
        _ => "jiné",
    };
    print!("{popis}, ");
}
```
```vystup
nula, jednociferné, oblíbené, jiné, záporné,
```

## Option: hodnota, nebo nic

Rust nemá `null`. Místo něj je enum `Option` s podobami `Some(hodnota)` a `None`:

```rust
let jmena = ["Eva", "Jan"];
for i in [1, 5] {
    match jmena.get(i) {
        Some(j) => println!("{j}"),
        None => println!("nikdo"),
    }
}
println!("{}", jmena.first().unwrap_or(&"nikdo"));
```
```vystup
Jan
nikdo
Eva
```

Dokud prázdný případ nevyřešíš, k hodnotě se nedostaneš. Na něj proto nejde zapomenout.

Podobný je `Result` s `Ok(hodnota)` a `Err(chyba)`, má vlastní lekci.

## if let a let else

Když tě zajímá jen jedna podoba:

```rust
fn dvojnasobek(t: &str) -> i32 {
    let Ok(n) = t.parse::<i32>() else {
        return -1;
    };
    n * 2
}

fn main() {
    let v: Option<i32> = Some(7);
    if let Some(x) = v {
        println!("mám {x}");
    }
    println!("{} {}", dvojnasobek("21"), dvojnasobek("abc"));
}
```
```vystup
mám 7
42 -1
```

>! `unwrap()` na `None` program shodí. V hotovém kódu použij `match`, `unwrap_or` nebo `?`.

!! Tvary

Vytvoř enum `Tvar` s podobami `Ctverec(f64)` a `Obdelnik { a: f64, b: f64 }` a metodou `obsah`.

? `impl Tvar { fn obsah(&self) -> f64 { match self { … } } }`

```start
fn main() {
    let tvary = [Tvar::Ctverec(3.0), Tvar::Obdelnik { a: 2.0, b: 5.5 }];
    for t in &tvary {
        println!("{}", t.obsah());
    }
}
```
```reseni
enum Tvar {
    Ctverec(f64),
    Obdelnik { a: f64, b: f64 },
}

impl Tvar {
    fn obsah(&self) -> f64 {
        match self {
            Tvar::Ctverec(a) => a * a,
            Tvar::Obdelnik { a, b } => a * b,
        }
    }
}

fn main() {
    let tvary = [Tvar::Ctverec(3.0), Tvar::Obdelnik { a: 2.0, b: 5.5 }];
    for t in &tvary {
        println!("{}", t.obsah());
    }
}
```
```vystup
9
11
```

!! Bezpečné dělení

Napiš `vydel(a: i32, b: i32) -> Option<i32>`, která pro nulu vrátí `None`. Výsledky pro (10, 2) a (1, 0) vypiš jako číslo, nebo `nejde`.

? `if b == 0 { None } else { Some(a / b) }`

```start
fn main() {
    for (a, b) in [(10, 2), (1, 0)] {
        println!("{}", a + b);
    }
}
```
```reseni
fn vydel(a: i32, b: i32) -> Option<i32> {
    if b == 0 { None } else { Some(a / b) }
}

fn main() {
    for (a, b) in [(10, 2), (1, 0)] {
        match vydel(a, b) {
            Some(v) => println!("{v}"),
            None => println!("nejde"),
        }
    }
}
```
```vystup
5
nejde
```

?? Co používá Rust místo `null`?
- `nil`
* `Option` s hodnotou `None`
- Nulu
= Prázdný případ musíš vždy vyřešit.

?? Co se stane, když v `match` chybí jedna podoba enumu?
* Program nejde přeložit
- Vrátí se `None`
- Podoba se přeskočí
= Všechny zbylé pokryje `_`.

?? Co udělá `unwrap()` na `None`?
- Vrátí nulu
* Shodí program
- Nic
= Bezpečnější je `unwrap_or(výchozí)`.

=== rust-07-collections 14

## Vec

```rust
let mut v = vec![5, 2, 8];
v.push(1);
v.sort();
println!("{v:?} {} {:?}", v.len(), v.pop());
v.retain(|x| x % 2 == 0 || *x == 1);
println!("{v:?} {:?} {}", v.get(9), v.contains(&2));
```
```vystup
[1, 2, 5] 4 Some(8)
[1, 2] None true
```

`v[9]` by program shodilo, `v.get(9)` vrátí `None`.

## Procházení

```rust
let mut jmena = vec![String::from("eva"), String::from("jan")];
for j in &jmena {
    print!("{j} ");
}
for j in &mut jmena {
    j.push('!');
}
for (i, j) in jmena.iter().enumerate() {
    print!("{i}:{j} ");
}
for j in jmena {
    print!("{} ", j.len());
} // jmena jsou spotřebovaná
```
```vystup
eva jan 0:eva! 1:jan! 4 4
```

- `&jmena` jen čte
- `&mut jmena` mění na místě
- `jmena` seznam spotřebuje

## HashMap

```rust
use std::collections::HashMap;

let mut sklad: HashMap<&str, i32> = HashMap::new();
sklad.insert("pero", 10);
sklad.insert("sešit", 4);
*sklad.entry("pero").or_insert(0) += 2;
*sklad.entry("guma").or_insert(0) += 1;

println!("{:?} {:?}", sklad.get("pero"), sklad.get("křída"));
let mut klice: Vec<_> = sklad.iter().collect();
klice.sort();
println!("{klice:?}");
```
```vystup
Some(12) None
[("guma", 1), ("pero", 12), ("sešit", 4)]
```

`entry(…).or_insert(0)` vrátí odkaz na hodnotu, a když klíč chybí, nejdřív ho vytvoří.

`HashMap` nemá pořadí. Klíče seřazené drží `BTreeMap`. Hodnoty bez opakování ukládá `HashSet`.

## String

```rust
let mut s = String::from("Rust");
s.push_str(" je");
let s = format!("{s} fajn");
println!("{} {}", s.to_uppercase(), s.replace("fajn", "rychlý"));
let casti: Vec<&str> = s.split(' ').collect();
println!("{casti:?} {}", casti.join("-"));
```
```vystup
RUST JE FAJN Rust je rychlý
["Rust", "je", "fajn"] Rust-je-fajn
```

>! `s[0]` u textu nejde. Rust neví, jestli chceš bajt, nebo písmeno. Řekni to: `s.chars().nth(0)`.

!! Počet slov

Spočítej výskyty slov ve větě a vypiš je podle abecedy jako `slovo: počet`.

? `BTreeMap` klíče řadí sám. `*pocty.entry(slovo).or_insert(0) += 1;`

```start
use std::collections::BTreeMap;

fn main() {
    let veta = "pes a kočka a pes";
    let mut pocty: BTreeMap<&str, i32> = BTreeMap::new();
}
```
```reseni
use std::collections::BTreeMap;

fn main() {
    let veta = "pes a kočka a pes";
    let mut pocty: BTreeMap<&str, i32> = BTreeMap::new();
    for slovo in veta.split_whitespace() {
        *pocty.entry(slovo).or_insert(0) += 1;
    }
    for (slovo, pocet) in &pocty {
        println!("{slovo}: {pocet}");
    }
}
```
```vystup
a: 2
kočka: 1
pes: 2
```

!! Bez opakování

Napiš funkci `unikatni(v: &[i32]) -> Vec<i32>`, která vrátí čísla bez opakování v původním pořadí.

? `HashSet::insert` vrátí `false`, když už hodnotu má.

```start
fn unikatni(v: &[i32]) -> Vec<i32> {
    v.to_vec()
}

fn main() {
    println!("{:?}", unikatni(&[3, 1, 3, 2, 1]));
}
```
```reseni
use std::collections::HashSet;

fn unikatni(v: &[i32]) -> Vec<i32> {
    let mut videno = HashSet::new();
    let mut vysledek = Vec::new();
    for &x in v {
        if videno.insert(x) {
            vysledek.push(x);
        }
    }
    vysledek
}

fn main() {
    println!("{:?}", unikatni(&[3, 1, 3, 2, 1]));
}
```
```vystup
[3, 1, 2]
```

?? Co vrátí `v.get(100)` u krátkého vektoru?
- Spadne
* `None`
- 0
= Hranaté závorky by program shodily.

?? Co udělá `for x in v` bez `&`?
- Zkopíruje vektor
* Vektor spotřebuje, potom už nejde použít
- Nejde přeložit
= Na pouhé čtení použij `&v`.

?? Která mapa drží klíče seřazené?
- `HashMap`
* `BTreeMap`
- `HashSet`
= Je o něco pomalejší, zato má pořadí.

=== rust-08-error-handling 14

Rust nemá výjimky. Funkce, která může selhat, vrátí `Result`:

```rust
fn vek(text: &str) -> Result<u8, std::num::ParseIntError> {
    text.trim().parse::<u8>()
}

fn main() {
    for t in ["16", "abc", "300"] {
        match vek(t) {
            Ok(v) => println!("věk {v}"),
            Err(e) => println!("chyba: {e}"),
        }
    }
}
```
```vystup
věk 16
chyba: invalid digit found in string
chyba: number too large to fit in target type
```

Na možné selhání upozorní už typ funkce. Přehlédnutý `Result` navíc překladač ohlásí.

## Otazník

`?` rozbalí `Ok`, a při `Err` z funkce hned vrátí chybu volajícímu:

```rust
use std::num::ParseIntError;

fn soucet(a: &str, b: &str) -> Result<i32, ParseIntError> {
    let a: i32 = a.parse()?;
    let b: i32 = b.parse()?;
    Ok(a + b)
}

fn main() {
    println!("{:?}", soucet("2", "3"));
    println!("{}", soucet("2", "x").is_err());
}
```
```vystup
Ok(5)
true
```

## Náhradní hodnota

```rust
let a = "x".parse::<i32>().unwrap_or(0);
let b = "x".parse::<i32>().unwrap_or_else(|e| e.to_string().len() as i32);
let c = "5".parse::<i32>().map(|n| n * 2).unwrap_or_default();
println!("{a} {b} {c}");
```
```vystup
0 29 10
```

`unwrap()` a `expect("proč")` při chybě program shodí. Patří do testů a pokusů.

## Vlastní chyba

```rust
use std::fmt;

#[derive(Debug, PartialEq)]
enum ChybaUctu {
    Nedostatek { chybi: u32 },
    NeplatnaCastka,
}

impl fmt::Display for ChybaUctu {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Self::Nedostatek { chybi } => write!(f, "chybí {chybi} Kč"),
            Self::NeplatnaCastka => write!(f, "neplatná částka"),
        }
    }
}

impl std::error::Error for ChybaUctu {}

fn vyber(zustatek: u32, kc: u32) -> Result<u32, ChybaUctu> {
    if kc == 0 {
        return Err(ChybaUctu::NeplatnaCastka);
    }
    zustatek.checked_sub(kc).ok_or(ChybaUctu::Nedostatek { chybi: kc.saturating_sub(zustatek) })
}

fn main() {
    println!("{:?}", vyber(100, 30));
    println!("{}", vyber(100, 250).unwrap_err());
}
```
```vystup
Ok(70)
chybí 150 Kč
```

Když se ve funkci potká víc druhů chyb, vrať `Result<T, Box<dyn std::error::Error>>`. Otazník je převede sám. V praxi pomáhají knihovny `thiserror` a `anyhow`.

>! `panic!` je pro chyby programátora, `Result` pro situace, které nastat mohou: chybějící soubor, špatný vstup, výpadek sítě.

!! Rozměry

Napiš `rozmer(t: &str) -> Result<(u32, u32), String>`, která z `"3x4"` vrátí `(3, 4)`. Chybí-li `x`, vrátí `Err("chybí x")`, u špatného čísla `Err("špatné číslo")`.

? `t.split_once('x').ok_or("chybí x")?` a `.map_err(|_| "špatné číslo")?`

```start
fn rozmer(t: &str) -> Result<(u32, u32), String> {
    Ok((0, 0))
}

fn main() {
    for t in ["3x4", "34", "3xa"] {
        println!("{:?}", rozmer(t));
    }
}
```
```reseni
fn rozmer(t: &str) -> Result<(u32, u32), String> {
    let (a, b) = t.split_once('x').ok_or("chybí x")?;
    let a = a.parse().map_err(|_| "špatné číslo")?;
    let b = b.parse().map_err(|_| "špatné číslo")?;
    Ok((a, b))
}

fn main() {
    for t in ["3x4", "34", "3xa"] {
        println!("{:?}", rozmer(t));
    }
}
```
```vystup
Ok((3, 4))
Err("chybí x")
Err("špatné číslo")
```

!! Sečti, co jde

Sečti všechna platná čísla ze seznamu textů a spočítej neplatná. Vypiš `součet 15, chyb 2`.

? `match t.parse::<i32>() { Ok(n) => soucet += n, Err(_) => chyb += 1 }`

```start
fn main() {
    let vstupy = ["10", "abc", "5", ""];
    let mut soucet = 0;
    let mut chyb = 0;
    println!("součet {soucet}, chyb {chyb}");
}
```
```reseni
fn main() {
    let vstupy = ["10", "abc", "5", ""];
    let mut soucet = 0;
    let mut chyb = 0;
    for t in vstupy {
        match t.parse::<i32>() {
            Ok(n) => soucet += n,
            Err(_) => chyb += 1,
        }
    }
    println!("součet {soucet}, chyb {chyb}");
}
```
```vystup
součet 15, chyb 2
```

?? Co udělá `?` u hodnoty `Err`?
- Shodí program
* Vrátí chybu z funkce volajícímu
- Chybu zahodí
= Funkce proto musí sama vracet `Result`.

?? Kdy použít `panic!`?
* Když jde o chybu v programu, ze které se nedá pokračovat
- Když uživatel zadá špatné číslo
- Když chybí soubor
= Očekávané potíže patří do `Result`.

?? Co vrátí `"x".parse::<i32>().unwrap_or(0)`?
- Chybu
* 0
- `None`
= `unwrap_or` dodá náhradní hodnotu.

@ Obecný kód

=== rust-09-generics-a-traits 15

## Generika

```rust
fn posledni<T>(v: &[T]) -> Option<&T> {
    v.last()
}

#[derive(Debug)]
struct Dvojice<A, B> {
    a: A,
    b: B,
}

fn main() {
    println!("{:?} {:?}", posledni(&[1, 2, 3]), posledni(&["x"]));
    println!("{:?}", Dvojice { a: 1, b: "dva" });
}
```
```vystup
Some(3) Some("x")
Dvojice { a: 1, b: "dva" }
```

Překladač vytvoří pro každý typ vlastní verzi, za běhu to nestojí nic.

## Traits

**Trait** popisuje schopnost. Je to obdoba rozhraní z jiných jazyků:

```rust
trait Popis {
    fn nazev(&self) -> String;

    fn popis(&self) -> String {
        format!("<{}>", self.nazev())
    }
}

struct Pes;
struct Auto { znacka: String }

impl Popis for Pes {
    fn nazev(&self) -> String { "pes".into() }
}
impl Popis for Auto {
    fn nazev(&self) -> String { self.znacka.clone() }
    fn popis(&self) -> String { format!("auto {}", self.znacka) }
}

fn main() {
    println!("{} {}", Pes.popis(), Auto { znacka: "Škoda".into() }.popis());
}
```
```vystup
<pes> auto Škoda
```

Metoda s tělem je výchozí a typ ji může přepsat.

## Omezení

Obecná funkce smí s hodnotou jen to, co jí slíbíš:

```rust
use std::fmt::{Debug, Display};

fn nejvetsi<T: PartialOrd + Copy>(v: &[T]) -> T {
    let mut max = v[0];
    for &x in v {
        if x > max { max = x; }
    }
    max
}

fn vypis<T, U>(t: T, u: U) -> String
where
    T: Display,
    U: Debug,
{
    format!("{t} {u:?}")
}

fn main() {
    println!("{} {}", nejvetsi(&[3, 9, 4]), nejvetsi(&[1.5, 0.5]));
    println!("{}", vypis("text", vec![1]));
}
```
```vystup
9 1.5
text [1]
```

Krátce jde psát `fn f(x: &impl Popis)`. `where` je přehlednější, když je podmínek víc.

## Různé typy v jednom seznamu

```rust
trait Tvar { fn obsah(&self) -> f64; }
struct Ctverec(f64);
struct Kruh(f64);
impl Tvar for Ctverec { fn obsah(&self) -> f64 { self.0 * self.0 } }
impl Tvar for Kruh { fn obsah(&self) -> f64 { 3.0 * self.0 * self.0 } }

fn main() {
    let tvary: Vec<Box<dyn Tvar>> = vec![Box::new(Ctverec(2.0)), Box::new(Kruh(1.0))];
    println!("{}", tvary.iter().map(|t| t.obsah()).sum::<f64>());
}
```
```vystup
7
```

`dyn Tvar` rozhodne až za běhu, která metoda se zavolá.

>! Cizí trait na cizí typ napojit nejde (třeba `Display` pro `Vec`). Jedno z toho musí být tvoje. Pomůže obalit typ vlastní strukturou.

!! Vlastní výpis

Napiš `Display` pro `Cas { h: u32, m: u32 }`, aby se vypsal jako `08:05`.

? `write!(f, "{:02}:{:02}", self.h, self.m)`

```start
use std::fmt;

struct Cas {
    h: u32,
    m: u32,
}

fn main() {
    println!("{}", Cas { h: 8, m: 5 });
}
```
```reseni
use std::fmt;

struct Cas {
    h: u32,
    m: u32,
}

impl fmt::Display for Cas {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{:02}:{:02}", self.h, self.m)
    }
}

fn main() {
    println!("{}", Cas { h: 8, m: 5 });
}
```
```vystup
08:05
```

!! Upozornění

Vytvoř trait `Odesilatel` s metodou `posli(&self, text: &str) -> String` pro `Email` (`E-mail: …`) a `Sms` (`SMS: …`, prvních 5 znaků). Pošli text oběma ze seznamu `Vec<Box<dyn Odesilatel>>`.

? `text.chars().take(5).collect::<String>()`

```start
struct Email;
struct Sms;

fn main() {
    let kanaly: Vec<Box<dyn Odesilatel>> = vec![Box::new(Email), Box::new(Sms)];
    for k in &kanaly {
        println!("{}", k.posli("Hotovo, vše běží"));
    }
}
```
```reseni
trait Odesilatel {
    fn posli(&self, text: &str) -> String;
}

struct Email;
struct Sms;

impl Odesilatel for Email {
    fn posli(&self, text: &str) -> String {
        format!("E-mail: {text}")
    }
}

impl Odesilatel for Sms {
    fn posli(&self, text: &str) -> String {
        format!("SMS: {}", text.chars().take(5).collect::<String>())
    }
}

fn main() {
    let kanaly: Vec<Box<dyn Odesilatel>> = vec![Box::new(Email), Box::new(Sms)];
    for k in &kanaly {
        println!("{}", k.posli("Hotovo, vše běží"));
    }
}
```
```vystup
E-mail: Hotovo, vše běží
SMS: Hotov
```

?? Co znamená `T: PartialOrd`?
* Typ `T` musí jít porovnávat
- `T` je číslo
- `T` je seřazený seznam
= Bez toho by `x > max` nešlo přeložit.

?? K čemu je `dyn Tvar`?
- K rychlejšímu běhu
* K uložení různých typů se stejnou schopností vedle sebe
- K dědičnosti
= O metodě se rozhodne až za běhu.

?? Co je výchozí metoda traitu?
- Metoda, kterou nejde změnit
* Metoda s tělem, kterou typ může přepsat
- První metoda v traitu
= Typ ji dostane zadarmo.

=== rust-10-lifetimes 13

**Lifetime** (doba života) je úsek programu, po který reference platí. Většinou ji překladač zjistí sám. Někdy potřebuje pomoc.

```rust
fn delsi<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let x = String::from("dlouhý text");
    let vysledek;
    {
        let y = String::from("krátký");
        vysledek = delsi(&x, &y).to_string();
    }
    println!("{vysledek}");
}
```
```vystup
dlouhý text
```

Funkce vrací referenci na `a` nebo `b`, ale na kterou? `'a` říká: výsledek platí jen tak dlouho, dokud platí **oba** vstupy.

Bez `to_string()` by se program nepřeložil. Výsledek by mohl ukazovat na `y`, které zaniklo.

>! Zápis `'a` nic neprodlouží. Jen popisuje, jak spolu reference souvisejí, aby to překladač mohl zkontrolovat.

## Kdy ho psát nemusíš

Překladač má pravidla, kterým se říká **elision**:

- jeden vstup s referencí: výsledek patří k němu
- metoda s `&self`: výsledek patří k `self`

```rust
fn prvni_slovo(s: &str) -> &str {
    s.split(' ').next().unwrap_or("")
}
// totéž celé: fn prvni_slovo<'a>(s: &'a str) -> &'a str

fn main() {
    println!("{}", prvni_slovo("Ahoj světe"));
}
```
```vystup
Ahoj
```

## Struktura s referencí

```rust
struct Vynatek<'a> {
    cast: &'a str,
}

impl<'a> Vynatek<'a> {
    fn text(&self) -> &'a str {
        self.cast
    }
}

fn main() {
    let kniha = String::from("Byl jednou jeden král. A měl tři syny.");
    let v = Vynatek { cast: kniha.split('.').next().unwrap() };
    println!("{}", v.text());
}
```
```vystup
Byl jednou jeden král
```

Výňatek nesmí přežít knihu, ze které je.

## 'static

`&'static str` platí po celý běh programu. Jsou to všechny texty zapsané přímo v kódu.

> Bojuješ s dobami života? Ulož do struktury `String` místo `&str`. Kopie krátkého textu skoro nic nestojí a kód se zjednoduší.

!! Doplň dobu života

Funkce `kratsi` nejde přeložit. Doplň lifetime.

? `fn kratsi<'a>(a: &'a str, b: &'a str) -> &'a str`

```start
fn kratsi(a: &str, b: &str) -> &str {
    if a.len() <= b.len() { a } else { b }
}

fn main() {
    println!("{}", kratsi("jablko", "hruška"));
    println!("{}", kratsi("Rust", "C"));
}
```
```reseni
fn kratsi<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() <= b.len() { a } else { b }
}

fn main() {
    println!("{}", kratsi("jablko", "hruška"));
    println!("{}", kratsi("Rust", "C"));
}
```
```vystup
jablko
C
```

!! Čtečka slov

Struktura `Ctecka` drží referenci na text a metoda `dalsi` vrací postupně jeho slova. Doplň lifetimes a tělo metody.

? `struct Ctecka<'a> { zbytek: &'a str }`. Rozděl přes `split_once(' ')`.

```start
struct Ctecka {
    zbytek: &str,
}

fn main() {
    let mut c = Ctecka { zbytek: "jedna dvě tři" };
    while let Some(slovo) = c.dalsi() {
        println!("{slovo}");
    }
}
```
```reseni
struct Ctecka<'a> {
    zbytek: &'a str,
}

impl<'a> Ctecka<'a> {
    fn dalsi(&mut self) -> Option<&'a str> {
        if self.zbytek.is_empty() {
            return None;
        }
        match self.zbytek.split_once(' ') {
            Some((slovo, zbytek)) => {
                self.zbytek = zbytek;
                Some(slovo)
            }
            None => {
                let slovo = self.zbytek;
                self.zbytek = "";
                Some(slovo)
            }
        }
    }
}

fn main() {
    let mut c = Ctecka { zbytek: "jedna dvě tři" };
    while let Some(slovo) = c.dalsi() {
        println!("{slovo}");
    }
}
```
```vystup
jedna
dvě
tři
```

?? Prodlouží `'a` život hodnoty?
- Ano
* Ne, jen popisuje vztah mezi referencemi
- Jen u textů
= Kontroluje ho překladač, za běhu neexistuje.

?? Kdy lifetime psát nemusíš?
* Když má funkce jediný vstup s referencí
- Nikdy
- Když funkce nic nevrací a má dva vstupy s různou dobou
= Výsledek se přiřadí k tomu jedinému vstupu.

?? Co je `&'static str`?
- Text, který nejde vypsat
* Text platný po celý běh programu
- Text ve statické třídě
= Například každý text zapsaný v kódu.

=== rust-11-closures-a-iterátory 14

**Closure** je funkce bez jména, která vidí proměnné kolem sebe:

```rust
let sleva = 20;
let po_sleve = |cena: i32| cena * (100 - sleva) / 100;
println!("{} {}", po_sleve(500), po_sleve(50));

let mut pocet = 0;
let mut zvys = || pocet += 1;
zvys();
zvys();
println!("{pocet}");
```
```vystup
400 40
2
```

## Druhy

- `Fn` okolí jen čte
- `FnMut` okolí mění
- `FnOnce` něco spotřebuje, jde zavolat jen jednou

```rust
fn dvakrat(f: impl Fn(i32) -> i32, x: i32) -> i32 {
    f(f(x))
}

fn nasobic(n: i32) -> impl Fn(i32) -> i32 {
    move |x| x * n
}

fn main() {
    println!("{} {}", dvakrat(|x| x + 3, 10), nasobic(5)(4));
}
```
```vystup
16 20
```

`move` přesune proměnné dovnitř. Je potřeba, když closure přežije funkci, ve které vznikla, nebo běží v jiném vlákně.

## Iterátory

```rust
let c = vec![5, 2, 8, 1, 9, 4];
let v: Vec<i32> = c.iter().filter(|x| **x % 2 == 0).map(|x| x * 10).collect();
println!("{v:?}");
println!("{} {:?} {}", c.iter().sum::<i32>(), c.iter().max(), c.iter().any(|&x| x > 8));
println!("{}", c.iter().fold(String::new(), |t, x| t + &x.to_string()));
```
```vystup
[20, 80, 40]
29 Some(9) true
528194
```

- `filter` vybere, `map` změní
- `fold` skládá vše do jedné hodnoty
- `collect` uloží do kolekce, jejíž typ určíš

>! Iterátory jsou **líné**. Bez `collect`, `sum`, `for` nebo jiného ukončení se neprovede nic. Překladač na to upozorní.

## Další užitečné

```rust
let jmena = ["Eva", "Jan", "Iva"];
let body = [90, 70, 85];
let nejlepsi = jmena.iter().zip(body).filter(|(_, b)| *b > 80).map(|(j, _)| *j).collect::<Vec<_>>();
println!("{nejlepsi:?}");
println!("{:?}", (1..=10).step_by(3).collect::<Vec<_>>());
println!("{:?}", ["1", "x", "3"].iter().filter_map(|t| t.parse::<i32>().ok()).collect::<Vec<_>>());
println!("{:?}", ["1", "x"].iter().map(|t| t.parse::<i32>().ok()).collect::<Option<Vec<_>>>());
```
```vystup
["Eva", "Iva"]
[1, 4, 7, 10]
[1, 3]
None
```

Řetěz iterátorů bývá stejně rychlý jako ručně psaná smyčka.

!! Součet druhých mocnin

Jedním řetězem spočítej součet druhých mocnin lichých čísel od 1 do 10.

? `(1..=10).filter(|n| n % 2 == 1).map(|n| n * n).sum()`

```start
fn main() {
    let vysledek: i32 = 0;
    println!("{vysledek}");
}
```
```reseni
fn main() {
    let vysledek: i32 = (1..=10).filter(|n| n % 2 == 1).map(|n| n * n).sum();
    println!("{vysledek}");
}
```
```vystup
165
```

!! Vlastní filtr

Napiš funkci `vyber(v: &[i32], f: impl Fn(i32) -> bool) -> Vec<i32>` a použij ji na čísla větší než proměnná `hranice`.

? `v.iter().copied().filter(|x| f(*x)).collect()`

```start
fn main() {
    let v = [3, 8, 12, 5];
    let hranice = 4;
    println!("{v:?} {hranice}");
}
```
```reseni
fn vyber(v: &[i32], f: impl Fn(i32) -> bool) -> Vec<i32> {
    v.iter().copied().filter(|x| f(*x)).collect()
}

fn main() {
    let v = [3, 8, 12, 5];
    let hranice = 4;
    println!("{:?}", vyber(&v, |x| x > hranice));
}
```
```vystup
[8, 12, 5]
```

?? Co udělá samotné `v.iter().map(|x| x + 1);`?
- Zvýší čísla ve vektoru
* Nic, chybí ukončení
- Vypíše čísla
= Iterátory pracují, až když výsledek někdo chce.

?? K čemu je `move` před closure?
* Přesune použité proměnné dovnitř
- Zrychlí ji
- Spustí ji v jiném vlákně
= Closure pak může přežít funkci, kde vznikla.

?? Která closure jde zavolat jen jednou?
- `Fn`
- `FnMut`
* `FnOnce`
= Při volání něco spotřebuje.

@ Pokročilý Rust

=== rust-12-smart-pointers 15

## Box: hodnota na haldě

Potřebuješ ho, když typ obsahuje sám sebe, nebo pro `dyn Trait`:

```rust
enum Seznam {
    Prvek(i32, Box<Seznam>),
    Konec,
}
use Seznam::*;

fn soucet(s: &Seznam) -> i32 {
    match s {
        Prvek(x, dalsi) => x + soucet(dalsi),
        Konec => 0,
    }
}

fn main() {
    let s = Prvek(1, Box::new(Prvek(2, Box::new(Prvek(3, Box::new(Konec))))));
    println!("{}", soucet(&s));
}
```
```vystup
6
```

Bez `Box` by měl typ nekonečnou velikost.

## Rc: víc vlastníků

```rust
use std::rc::Rc;

let a = Rc::new(String::from("společné"));
let b = Rc::clone(&a);
println!("{} {} {}", a, b.len(), Rc::strong_count(&a));
drop(b);
println!("{}", Rc::strong_count(&a));
```
```vystup
společné 10 2
1
```

`Rc::clone` data nekopíruje, jen zvýší počet vlastníků. Obsah jde jen číst.

## RefCell: kontrola za běhu

Dovolí měnit obsah i přes obyčejnou referenci. Pravidla půjčování hlídá až při běhu:

```rust
use std::cell::RefCell;
use std::rc::Rc;

let ucet = Rc::new(RefCell::new(100));
let karta = Rc::clone(&ucet);
*karta.borrow_mut() -= 30;
println!("{}", ucet.borrow());
```
```vystup
70
```

>! Dvě současná `borrow_mut()` program shodí. `RefCell` ber, až když to s běžnými referencemi nejde.

Dva objekty, které se drží přes `Rc` navzájem, se nikdy neuvolní. Jeden směr udělej `Weak`.

## Arc a Mutex: mezi vlákny

`Arc` je `Rc` bezpečné pro vlákna. `Mutex` pustí k datům jen jedno najednou:

```rust
use std::sync::{Arc, Mutex};
use std::thread;

let pocet = Arc::new(Mutex::new(0));
let vlakna: Vec<_> = (0..4)
    .map(|_| {
        let pocet = Arc::clone(&pocet);
        thread::spawn(move || {
            for _ in 0..1000 {
                *pocet.lock().unwrap() += 1;
            }
        })
    })
    .collect();
for v in vlakna {
    v.join().unwrap();
}
println!("{}", *pocet.lock().unwrap());
```
```vystup
4000
```

Zámek se odemkne sám, když jeho strážce zanikne. S `Rc` by se program nepřeložil. Souboj vláken o data tak Rust zachytí ještě před spuštěním.

!! Sdílený deník

Dva zapisovatelé sdílejí jeden seznam zpráv. Doplň typy `Rc<RefCell<Vec<String>>>` a metodu `zapis`.

? `self.denik.borrow_mut().push(format!("{}: {text}", self.jmeno));`

```start
use std::cell::RefCell;
use std::rc::Rc;

struct Zapisovatel {
    jmeno: String,
}

fn main() {
    let denik = Rc::new(RefCell::new(Vec::new()));
    let a = Zapisovatel { jmeno: "Eva".into(), denik: Rc::clone(&denik) };
    let b = Zapisovatel { jmeno: "Jan".into(), denik: Rc::clone(&denik) };
    a.zapis("začínám");
    b.zapis("taky");
    println!("{:?}", denik.borrow());
}
```
```reseni
use std::cell::RefCell;
use std::rc::Rc;

struct Zapisovatel {
    jmeno: String,
    denik: Rc<RefCell<Vec<String>>>,
}

impl Zapisovatel {
    fn zapis(&self, text: &str) {
        self.denik.borrow_mut().push(format!("{}: {text}", self.jmeno));
    }
}

fn main() {
    let denik = Rc::new(RefCell::new(Vec::new()));
    let a = Zapisovatel { jmeno: "Eva".into(), denik: Rc::clone(&denik) };
    let b = Zapisovatel { jmeno: "Jan".into(), denik: Rc::clone(&denik) };
    a.zapis("začínám");
    b.zapis("taky");
    println!("{:?}", denik.borrow());
}
```
```vystup
["Eva: začínám", "Jan: taky"]
```

!! Součet ve vláknech

Čtyři vlákna mají do společného součtu přičíst čísla 1 až 4 vynásobená stem. Použij `Arc<Mutex<i32>>`.

? Před `thread::spawn(move || …)` si vytvoř `Arc::clone(&soucet)`.

```start
use std::thread;

fn main() {
    let mut soucet = 0;
    let mut vlakna = Vec::new();
    for i in 1..=4 {
        vlakna.push(thread::spawn(move || i * 100));
    }
    for v in vlakna {
        v.join().unwrap();
    }
    println!("{soucet}");
}
```
```reseni
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let soucet = Arc::new(Mutex::new(0));
    let mut vlakna = Vec::new();
    for i in 1..=4 {
        let soucet = Arc::clone(&soucet);
        vlakna.push(thread::spawn(move || {
            *soucet.lock().unwrap() += i * 100;
        }));
    }
    for v in vlakna {
        v.join().unwrap();
    }
    println!("{}", *soucet.lock().unwrap());
}
```
```vystup
1000
```

?? Co udělá `Rc::clone(&a)`?
- Zkopíruje data
* Přidá dalšího vlastníka týchž dat
- Přesune data
= Data se uvolní s posledním vlastníkem.

?? Čím se liší `Rc` a `Arc`?
* `Arc` je bezpečné mezi vlákny
- `Arc` jde měnit
- `Rc` je novější
= Za bezpečnost platíš o trochu pomalejším počítáním.

?? Kdy `RefCell` kontroluje pravidla půjčování?
- Při překladu
* Za běhu
- Nikdy
= Porušení program shodí.

=== rust-13-asyncawait 14

Server obsluhuje tisíce klientů a většinu času čeká na síť. `async` dovolí čekat na mnoho věcí v pár vláknech.

```rust
use std::pin::pin;
use std::task::{Context, Poll, Waker};

async fn cena(kusu: u32) -> u32 {
    kusu * 45
}

async fn ucet() -> u32 {
    let a = cena(2).await;
    let b = cena(1).await;
    a + b
}

// nejjednodušší možný spouštěč, jen pro ukázku
fn spust<F: Future>(f: F) -> F::Output {
    let mut f = pin!(f);
    let mut cx = Context::from_waker(Waker::noop());
    loop {
        if let Poll::Ready(v) = f.as_mut().poll(&mut cx) {
            return v;
        }
    }
}

fn main() {
    println!("{}", spust(ucet()));
}
```
```vystup
135
```

- `async fn` vrátí **future**, příslib výsledku
- `.await` na výsledek počká a mezitím pustí ke slovu jiné úlohy
- future sama **nic nedělá**, musí ji někdo spustit

>! Zavolat `cena(2);` bez `.await` neudělá vůbec nic. Překladač tě na to upozorní.

## Tokio

Rust sám spouštěč nemá. Nejrozšířenější je knihovna **tokio**:

```bash nespoustet
cargo add tokio --features full
```

```rust nespoustet
use std::time::Duration;
use tokio::time::sleep;

async fn stahni(co: &str) -> String {
    sleep(Duration::from_millis(200)).await;
    format!("staženo {co}")
}

#[tokio::main]
async fn main() {
    let (a, b) = tokio::join!(stahni("kurzy"), stahni("lekce"));
    println!("{a}, {b}"); // celkem 200 ms, ne 400
}
```

`tokio::join!` spustí obojí zároveň. Dva `await` pod sebou by čekaly postupně.

## Samostatné úlohy

```rust nespoustet
let uloha = tokio::spawn(async move {
    stahni("obrázek").await
});
let vysledek = uloha.await.unwrap();

tokio::select! {
    v = stahni("data") => println!("{v}"),
    _ = sleep(Duration::from_secs(1)) => println!("vypršel čas"),
}
```

- `spawn` běží na pozadí, proto potřebuje `move`
- `select!` vezme, co skončí první, zbytek zruší

>! V `async` kódu nepoužívej `std::thread::sleep` ani dlouhé výpočty. Zablokují vlákno i všem ostatním úlohám. Na výpočty je `tokio::task::spawn_blocking`.

> `async` se hodí na čekání (síť, soubory). Na výpočty jsou lepší obyčejná vlákna.

!![fill:rust] Zároveň

Napiš řádek, který pomocí tokio spustí `stahni("a")` a `stahni("b")` zároveň a výsledky uloží do `x` a `y`.

? `let (x, y) = tokio::join!(…, …);`

```reseni
let (x, y) = tokio::join!(stahni("a"), stahni("b"));
```

!! Doplň čekání

Program nejde přeložit: `cena` vrací jen příslib a nikdo na něj nečeká. Doplň `async` a `.await`.

? `async fn soucet() -> u32 { cena(1).await + cena(2).await }`

```start
use std::pin::pin;
use std::task::{Context, Poll, Waker};

async fn cena(kusu: u32) -> u32 {
    kusu * 10
}

fn soucet() -> u32 {
    cena(1) + cena(2)
}

fn spust<F: Future>(f: F) -> F::Output {
    let mut f = pin!(f);
    let mut cx = Context::from_waker(Waker::noop());
    loop {
        if let Poll::Ready(v) = f.as_mut().poll(&mut cx) {
            return v;
        }
    }
}

fn main() {
    println!("{}", spust(soucet()));
}
```
```reseni
use std::pin::pin;
use std::task::{Context, Poll, Waker};

async fn cena(kusu: u32) -> u32 {
    kusu * 10
}

async fn soucet() -> u32 {
    cena(1).await + cena(2).await
}

fn spust<F: Future>(f: F) -> F::Output {
    let mut f = pin!(f);
    let mut cx = Context::from_waker(Waker::noop());
    loop {
        if let Poll::Ready(v) = f.as_mut().poll(&mut cx) {
            return v;
        }
    }
}

fn main() {
    println!("{}", spust(soucet()));
}
```
```vystup
30
```

?? Co udělá volání `async` funkce bez `.await`?
- Spustí se na pozadí
* Nic, vznikne jen future
- Program spadne
= Spustí ji až `.await` nebo spouštěč.

?? K čemu je tokio?
* Spouští a střídá asynchronní úlohy
- Je to databáze
- Nahrazuje cargo
= Standardní knihovna vlastní spouštěč nemá.

?? Na co se `async` nehodí?
- Na stahování ze sítě
* Na dlouhé výpočty
- Na server s mnoha klienty
= Výpočet by zablokoval vlákno ostatním.

@ Závěrečný projekt

=== rust-14-malý-projekt 60

Postavíš nástroj `hledej`: najde v souboru řádky s hledaným textem, jako známý `grep`.

```bash nespoustet
hledej -i -n chyba server.log
```

## Návrh

- `Nastaveni` co, kde a s jakými přepínači
- `Nastaveni::z_argumentu` z argumentů udělá nastavení, nebo chybu
- `hledej` čistá funkce: text dovnitř, řádky ven
- `main` jen čte soubor, vypisuje a vrací kód

Hledání tak otestuješ bez souborů.

## main

```rust nespoustet
use std::{env, fs, process};

fn main() {
    let n = Nastaveni::z_argumentu(env::args().skip(1)).unwrap_or_else(|e| {
        eprintln!("hledej: {e}");
        process::exit(2);
    });
    let text = fs::read_to_string(&n.soubor).unwrap_or_else(|e| {
        eprintln!("hledej: {}: {e}", n.soubor);
        process::exit(2);
    });
    let radky = hledej(&n, &text);
    for r in &radky {
        println!("{r}");
    }
    process::exit(if radky.is_empty() { 1 } else { 0 });
}
```

Chyby patří na `eprintln!`, aby se nepletly do výstupu. Kód 0 znamená nalezeno, 1 nenalezeno, 2 chyba. Stejně to dělá `grep`.

## Testy

```rust nespoustet
#[cfg(test)]
mod testy {
    use super::*;

    #[test]
    fn najde_bez_ohledu_na_velikost() {
        let n = Nastaveni { hledany: "CHYBA".into(), ignoruj: true, ..Default::default() };
        assert_eq!(hledej(&n, "ok\nchyba 5"), ["chyba 5"]);
    }
}
```

Spustíš je příkazem `cargo test`.

## Postup

1. Hledání (první cvičení).
2. Argumenty (druhé cvičení).
3. `main` podle ukázky výš.
4. Hledání ve více souborech a složkách.
5. Knihovny: `clap` na argumenty, `regex` na vzory.
6. Instalace: `cargo install --path .`

!! 1. Hledání

Napiš `hledej(n: &Nastaveni, text: &str) -> Vec<String>`. Při `ignoruj` nezáleží na velikosti písmen, při `cisla` má řádek předponu `číslo:` (od 1).

? `text.lines().enumerate().filter(…).map(…).collect()`

```start
#[derive(Default)]
struct Nastaveni {
    hledany: String,
    ignoruj: bool,
    cisla: bool,
}

fn main() {
    let text = "Start serveru\nChyba: disk\nvše ok\nchyba: síť";
    let mut n = Nastaveni { hledany: "chyba".into(), ..Default::default() };
    println!("{:?}", hledej(&n, text));
    n.ignoruj = true;
    n.cisla = true;
    println!("{:?}", hledej(&n, text));
}
```
```reseni
#[derive(Default)]
struct Nastaveni {
    hledany: String,
    ignoruj: bool,
    cisla: bool,
}

fn hledej(n: &Nastaveni, text: &str) -> Vec<String> {
    let hledany = if n.ignoruj { n.hledany.to_lowercase() } else { n.hledany.clone() };
    text.lines()
        .enumerate()
        .filter(|(_, r)| {
            if n.ignoruj {
                r.to_lowercase().contains(&hledany)
            } else {
                r.contains(&hledany)
            }
        })
        .map(|(i, r)| if n.cisla { format!("{}:{r}", i + 1) } else { r.to_string() })
        .collect()
}

fn main() {
    let text = "Start serveru\nChyba: disk\nvše ok\nchyba: síť";
    let mut n = Nastaveni { hledany: "chyba".into(), ..Default::default() };
    println!("{:?}", hledej(&n, text));
    n.ignoruj = true;
    n.cisla = true;
    println!("{:?}", hledej(&n, text));
}
```
```vystup
["chyba: síť"]
["2:Chyba: disk", "4:chyba: síť"]
```

!! 2. Argumenty

Napiš `z_argumentu(args: &[&str]) -> Result<Nastaveni, String>`. Zná `-i` a `-n`, neznámý přepínač vrátí `neznámý přepínač -x`. Hledaný text a soubor jsou povinné, jinak `chybí hledaný text` nebo `chybí soubor`.

? Přepínače poznáš přes `starts_with('-')`, ostatní argumenty sbírej do vektoru.

```start
#[derive(Debug, Default)]
struct Nastaveni {
    hledany: String,
    soubor: String,
    ignoruj: bool,
    cisla: bool,
}

fn z_argumentu(args: &[&str]) -> Result<Nastaveni, String> {
    Ok(Nastaveni::default())
}

fn main() {
    for a in [vec!["-i", "chyba", "a.log"], vec!["chyba"], vec![], vec!["-x", "a", "b"]] {
        match z_argumentu(&a) {
            Ok(n) => println!("{n:?}"),
            Err(e) => println!("{e}"),
        }
    }
}
```
```reseni
#[derive(Debug, Default)]
struct Nastaveni {
    hledany: String,
    soubor: String,
    ignoruj: bool,
    cisla: bool,
}

fn z_argumentu(args: &[&str]) -> Result<Nastaveni, String> {
    let mut n = Nastaveni::default();
    let mut ostatni = Vec::new();
    for &a in args {
        match a {
            "-i" => n.ignoruj = true,
            "-n" => n.cisla = true,
            _ if a.starts_with('-') => return Err(format!("neznámý přepínač {a}")),
            _ => ostatni.push(a),
        }
    }
    n.hledany = ostatni.first().ok_or("chybí hledaný text")?.to_string();
    n.soubor = ostatni.get(1).ok_or("chybí soubor")?.to_string();
    Ok(n)
}

fn main() {
    for a in [vec!["-i", "chyba", "a.log"], vec!["chyba"], vec![], vec!["-x", "a", "b"]] {
        match z_argumentu(&a) {
            Ok(n) => println!("{n:?}"),
            Err(e) => println!("{e}"),
        }
    }
}
```
```vystup
Nastaveni { hledany: "chyba", soubor: "a.log", ignoruj: true, cisla: false }
chybí soubor
chybí hledaný text
neznámý přepínač -x
```

?? Proč `hledej` nedostává název souboru, ale text?
* Jde otestovat bez souborů
- Je to rychlejší
- Rust neumí číst soubory ve funkcích
= Čtení a výpis zůstanou v `main`.

?? Kam patří chybové zprávy nástroje?
- `println!`
* `eprintln!`
- Do souboru
= Výstup pak jde bezpečně předat dalšímu programu.

?? Co znamená kód 0 při ukončení?
- Chybu
* Úspěch
- Prázdný soubor
= Skripty podle něj poznají, jestli mají pokračovat.
