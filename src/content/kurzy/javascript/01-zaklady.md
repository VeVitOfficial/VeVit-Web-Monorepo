@ Základy jazyka

=== javascript-01-úvod-do-js 12

HTML určuje, co na stránce je, CSS jak to vypadá a JavaScript co se stane, když uživatel klikne. Je to jediný jazyk, kterému rozumí přímo každý prohlížeč. Díky programu Node.js běží i na serveru.

```javascript
console.log("Ahoj, světe!");
console.log(3 + 4, "je sedm");
```
```vystup
Ahoj, světe!
7 je sedm
```

`console.log()` píše do konzole, tedy do nástroje pro vývojáře. Otevřeš ji klávesou F12 na kterékoli stránce, záložka Console. Můžeš do ní i rovnou psát kód.

> S Javou má JavaScript společnou jen část jména.

## Jak se dostane na stránku

Kód patří do samostatného souboru, který stránka načte:

```html
<!DOCTYPE html>
<html lang="cs">
  <head>
    <meta charset="utf-8">
    <title>Moje stránka</title>
  </head>
  <body>
    <p id="text">Čekám…</p>
    <script>
      document.querySelector("#text").textContent = "JavaScript běží!";
    </script>
  </body>
</html>
```

Externí soubor připojíš řádkem `<script src="app.js" defer></script>` v hlavičce. Slovo `defer` zařídí, že se kód spustí až po načtení stránky.

## Zápis

- Příkazy končí středníkem. Jazyk ho umí doplnit sám, ale občas se splete, proto ho piš.
- Na velikosti písmen záleží: `Jmeno` a `jmeno` jsou dvě různá jména.
- Komentář začíná `//`, víceřádkový je mezi `/*` a `*/`.

!! Pozdrav z konzole

Vypiš tři řádky: `JavaScript`, výsledek 25 krát 4 a slovo `hotovo`.

? Násobí se hvězdičkou. Texty patří do uvozovek, čísla ne.

```start
console.log("JavaScript");
```
```reseni
console.log("JavaScript");
console.log(25 * 4);
console.log("hotovo");
```
```testy
// test: Tři řádky ve správném pořadí
eq(logs, ["JavaScript", "100", "hotovo"]);
// test: Násobí počítač
assert(kod.includes("*"), "Napiš výpočet 25 * 4.");
```

!! Najdi překlep

V kódu jsou tři chyby. Oprav ho, aby vypsal `Start` a `Cíl`.

? Zkontroluj velikost písmen, uvozovky a závorky.

```start
Console.log("Start");
console.log("Cíl;
```
```reseni
console.log("Start");
console.log("Cíl");
```
```testy
// test: Vypíše Start a Cíl
eq(logs, ["Start", "Cíl"]);
```

?? Kde běží JavaScript?
- Jen na serveru
* V prohlížeči i na serveru přes Node.js
- Jen ve Windows
= V prohlížeči je vestavěný, jinde ho spouští třeba Node.js.

?? Kam píše `console.log()`?
* Do konzole nástrojů pro vývojáře
- Na stránku
- Do souboru
= Běžný návštěvník stránky ho neuvidí.

?? Co dělá `defer` u značky `script`?
- Kód zašifruje
* Spustí kód až po načtení stránky
- Kód vypne
= Skript tak najde všechny prvky, se kterými pracuje.

=== javascript-02-proměnné 13

Proměnnou založíš slovem `const` nebo `let`.

```javascript
const jmeno = "Eva";
let skore = 0;
skore = skore + 10;
console.log(jmeno, skore);
```
```vystup
Eva 10
```

- `const` se nedá přiřadit znovu. **Používej ho jako první volbu.**
- `let` použij, když se hodnota bude měnit.

Čtenář kódu pak hned ví, co se může změnit.

```javascript
const rok = 2027;
try {
  rok = 2028;
} catch (chyba) {
  console.log(chyba.message);
}
```
```vystup
Assignment to constant variable.
```

>! `const` zamkne jméno, ne obsah. Do pole nebo objektu v `const` jde dál přidávat.

## Blok

Proměnná platí jen uvnitř složených závorek, kde vznikla.

```javascript
let x = 1;
{
  let x = 2;
  console.log("uvnitř", x);
}
console.log("venku", x);
```
```vystup
uvnitř 2
venku 1
```

## Proč ne var

Starší kód používá `var`. Ten bloky ignoruje a jde použít ještě před založením. Tomuhle „vytažení“ deklarace nahoru se říká **hoisting**.

```javascript
console.log(stara);
var stara = 5;

try {
  console.log(nova);
  let nova = 5;
} catch (chyba) {
  console.log(chyba.name);
}
```
```vystup
undefined
ReferenceError
```

`var` potichu vrátí `undefined`, `let` správně ohlásí chybu. V novém kódu `var` nepoužívej.

## Jména

Víceslovná jména se píšou `camelCase`: `pocetZaku`, `jePrihlasen`. Jméno nesmí začínat číslicí ani být klíčové slovo.

!! Const, nebo let?

Změň každé `var` na `const` nebo `let`. `const` použij všude, kde to jde.

? Podívej se, do které proměnné se přiřazuje podruhé.

```start
var hrac = "Eva";
var zivoty = 3;
var bonus = 2;
zivoty = zivoty + bonus;
console.log(hrac, zivoty);
```
```reseni
const hrac = "Eva";
let zivoty = 3;
const bonus = 2;
zivoty = zivoty + bonus;
console.log(hrac, zivoty);
```
```testy
// test: Program vypíše Eva 5
eq(logs, ["Eva 5"]);
// test: Žádné `var`
assert(!/\bvar\b/.test(kod));
// test: `let` jen u proměnné, která se mění
assert(/const\s+hrac/.test(kod) && /const\s+bonus/.test(kod) && /let\s+zivoty/.test(kod), "Mění se jen zivoty.");
```

!! Prohození

Prohoď hodnoty proměnných `a` a `b` pomocí třetí proměnné.

? Nejdřív si hodnotu `a` ulož stranou.

```start
let a = "vlevo";
let b = "vpravo";
```
```reseni
let a = "vlevo";
let b = "vpravo";
const pomocna = a;
a = b;
b = pomocna;
```
```testy
// test: Hodnoty jsou prohozené
eq([a, b], ["vpravo", "vlevo"]);
// test: Texty jsi nepřepsal ručně
assert(kod.split("vlevo").length === 2, "Použij pomocnou proměnnou.");
```

?? Které slovo použít jako první volbu?
* `const`
- `let`
- `var`
= `let` nech na hodnoty, které se opravdu mění.

?? Co jde udělat s polem v `const`?
- Nic, je zamčené
* Přidat do něj prvek
- Přiřadit do proměnné jiné pole
= Zamčené je přiřazení, ne obsah.

?? Co je hoisting u `var`?
- Zvýšení hodnoty o jedna
* Deklarace se chová, jako by stála na začátku funkce
- Mazání proměnné
= Hodnota před přiřazením je `undefined`.

=== javascript-03-datové-typy 13

Typ hodnoty zjistíš operátorem `typeof`.

```javascript
console.log(typeof "text");
console.log(typeof 42, typeof 3.5);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof { a: 1 }, typeof [1, 2]);
```
```vystup
string
number number
boolean
undefined
object object
```

- **string**: text v uvozovkách `"`, `'` nebo zpětných apostrofech
- **number**: celá i desetinná čísla, jeden typ pro obojí
- **boolean**: `true` nebo `false`
- **undefined**: hodnota ještě nebyla přiřazena
- **null**: záměrně prázdno
- **symbol**: jedinečná značka, používá se zřídka
- **bigint**: libovolně velká celá čísla, `123n`
- **object**: vše ostatní, i pole

>! `typeof null` vrátí `"object"`. Je to chyba z roku 1995, kterou už nejde opravit bez rozbití starých stránek. Na null se ptej `x === null`.

## undefined a null

`undefined` dostaneš od jazyka, když něco chybí. `null` tam dáš ty, abys řekl „tady nic není“.

```javascript
let mesto;
const auto = null;
console.log(mesto, auto);
console.log({ jmeno: "Eva" }.prijmeni);
```
```vystup
undefined null
undefined
```

## Převody

```javascript
console.log(Number("42") + 1);
console.log(Number("ahoj"));
console.log(String(42) + 1);
console.log("5" + 3, "5" - 3);
```
```vystup
43
NaN
421
53 2
```

`NaN` znamená „není číslo“. Plus s textem spojuje, minus převádí na čísla. Na tyhle samočinné převody nespoléhej a převáděj sám.

`NaN` se nerovná ničemu, ani samo sobě. Ptej se přes `Number.isNaN(x)`.

!! Bezpečný součet

Napiš funkci `sectiTexty(a, b)`. Dostane dva texty, převede je na čísla a vrátí součet. Když některý není číslo, vrátí `null`.

? Po převodu přes `Number()` ověř oba výsledky funkcí `Number.isNaN`.

```start
function sectiTexty(a, b) {
  return a + b;
}
```
```reseni
function sectiTexty(a, b) {
  const x = Number(a);
  const y = Number(b);
  if (Number.isNaN(x) || Number.isNaN(y)) {
    return null;
  }
  return x + y;
}
```
```testy
// test: Sečte „10“ a „5“
eq(sectiTexty("10", "5"), 15);
// test: Zvládne desetinná čísla
eq(sectiTexty("1.5", "1"), 2.5);
// test: Nečíselný text vrátí null
eq(sectiTexty("ahoj", "5"), null);
eq(sectiTexty("5", "x"), null);
```

!! Přesnější typeof

Napiš `typ(hodnota)`, která funguje jako `typeof`, ale pro `null` vrátí `"null"` a pro pole `"array"`.

? Zvláštní případy vyřiď první. Pole pozná `Array.isArray(x)`.

```start
function typ(hodnota) {
  return typeof hodnota;
}
```
```reseni
function typ(hodnota) {
  if (hodnota === null) return "null";
  if (Array.isArray(hodnota)) return "array";
  return typeof hodnota;
}
```
```testy
// test: null a pole
eq(typ(null), "null");
eq(typ([1]), "array");
// test: Ostatní typy beze změny
eq([typ("a"), typ(1), typ({}), typ(undefined)], ["string", "number", "object", "undefined"]);
```

?? Co je `"5" + 3`?
- 8
* `"53"`
- `NaN`
= Plus s textem spojuje.

?? Jaký je rozdíl mezi `null` a `undefined`?
* `null` je záměrně prázdná hodnota, `undefined` znamená, že nic přiřazeno nebylo
- Žádný
- `null` je číslo 0
= Obě ale v podmínce platí jako nepravda.

?? Jak ověříš, že převod na číslo selhal?
- `x === NaN`
* `Number.isNaN(x)`
- `typeof x === "NaN"`
= `NaN` se nerovná ani samo sobě.

=== javascript-04-operátory 12

Základní počty znáš. Navíc je tu zbytek po dělení `%` a umocnění `**`.

```javascript
console.log(7 / 2, 7 % 2, 2 ** 10);
let n = 5;
n += 3;
n *= 2;
n++;
console.log(n);
```
```vystup
3.5 1 1024
17
```

`n += 3` je zkratka za `n = n + 3`. `n++` přičte jedničku.

## Porovnání

JavaScript má dvě rovnosti. `==` typy nejdřív převádí, `===` ne.

```javascript
console.log(5 == "5", 5 === "5");
console.log(0 == "", 0 === "");
console.log(null == undefined, null === undefined);
```
```vystup
true false
true false
true false
```

**Používej vždy `===` a `!==`.** Převody u `==` mají pravidla, která si nikdo nepamatuje.

## Logické operátory

- `&&` a zároveň, `||` nebo, `!` opak

`&&` a `||` nevrací jen `true` a `false`, ale jednu z hodnot. Vyhodnocují se zleva a skončí, jakmile je jasno.

```javascript
console.log("" || "host");
console.log(0 || 10, 0 ?? 10);
console.log(null ?? "výchozí");
```
```vystup
host
10 0
výchozí
```

`||` nahradí každou hodnotu, která platí jako nepravda, tedy i nulu a prázdný text. `??` nahradí jen `null` a `undefined`. Na výchozí hodnoty je proto `??` bezpečnější.

## Bezpečný přístup

`?.` se zastaví, když nalevo nic není, a místo chyby vrátí `undefined`.

```javascript
const zak = { jmeno: "Eva" };
console.log(zak.adresa?.mesto ?? "neznámé");
```
```vystup
neznámé
```

!! Hodiny a minuty

Do `hodiny` a `minuty` rozděl 135 minut.

? Celou část dělení získáš přes `Math.floor(celkem / 60)`, zbytek operátorem `%`.

```start
const celkem = 135;
```
```reseni
const celkem = 135;
const hodiny = Math.floor(celkem / 60);
const minuty = celkem % 60;
console.log(hodiny, minuty);
```
```testy
// test: 2 hodiny a 15 minut
eq([hodiny, minuty], [2, 15]);
// test: Počítá z proměnné `celkem`
assert((kod.match(/celkem/g) || []).length >= 3);
```

!! Hlasitost

Funkce `hlasitost(nastaveni)` má vrátit `nastaveni.hlasitost`, a když chybí, tak 50. Uživatel si ale nastavil 0 a program mu hraje nahlas. Oprav ji. Musí zvládnout i `null` místo nastavení.

? Rozdíl mezi `||` a `??` je právě v nule. Chybějící objekt ošetří `?.`.

```start
function hlasitost(nastaveni) {
  return nastaveni.hlasitost || 50;
}
```
```reseni
function hlasitost(nastaveni) {
  return nastaveni?.hlasitost ?? 50;
}
```
```testy
// test: Nula zůstane nulou
eq(hlasitost({ hlasitost: 0 }), 0);
// test: Chybějící hodnota je 50
eq(hlasitost({}), 50);
// test: Zvládne `null`
eq(hlasitost(null), 50);
```

?? Kterou rovnost používat?
- `==`
* `===`
- `=`
= Neprovádí skryté převody typů.

?? Co je `0 ?? 5`?
* 0
- 5
- `null`
= `??` nahrazuje jen `null` a `undefined`.

?? Co vrátí `osoba.adresa?.ulice`, když adresa chybí?
- Vyhodí chybu
* `undefined`
- Prázdný text
= Bez otazníku by čtení vlastnosti z `undefined` program shodilo.

=== javascript-05-podmínky 13

```javascript
const vek = 16;

if (vek >= 18) {
  console.log("dospělý");
} else if (vek >= 15) {
  console.log("mladistvý");
} else {
  console.log("dítě");
}
```
```vystup
mladistvý
```

Podmínka je v kulatých závorkách, blok ve složených. Provede se první větev, která platí.

## Truthy a falsy

Do podmínky můžeš dát cokoli. Jako nepravda (falsy) platí jen těchto pár hodnot: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Všechno ostatní platí jako pravda.

```javascript
for (const x of [0, "", "0", [], null]) {
  console.log(x, x ? "truthy" : "falsy");
}
```
```vystup
0 falsy
 falsy
0 truthy
[] truthy
null falsy
```

>! Prázdné pole je truthy! Na prázdnost se ptej `pole.length === 0`.

## Ternární operátor

Krátký výběr ze dvou hodnot: `podmínka ? když ano : když ne`.

```javascript
const kusu = 3;
console.log(`${kusu} ${kusu === 1 ? "položka" : "položky"}`);
```
```vystup
3 položky
```

Nevkládej jeden do druhého, čte se to špatně.

## switch

Porovnává jednu hodnotu s několika možnostmi. Bez `break` by program pokračoval do další větve.

```javascript
const den = "so";
switch (den) {
  case "so":
  case "ne":
    console.log("víkend");
    break;
  default:
    console.log("všední den");
}
```
```vystup
víkend
```

Často je kratší objekt: `const NAZVY = { po: "pondělí", ut: "úterý" }` a pak `NAZVY[den]`.

!! Skloňování

Napiš `sklonuj(n)`, která vrátí text s číslem a správným tvarem: `1 bod`, `3 body`, `5 bodů`, `0 bodů`.

? Tvar „body“ patří k číslům 2, 3 a 4.

```start
function sklonuj(n) {
  return `${n} bodů`;
}
```
```reseni
function sklonuj(n) {
  if (n === 1) return `${n} bod`;
  if (n >= 2 && n <= 4) return `${n} body`;
  return `${n} bodů`;
}
```
```testy
// test: Jeden bod
eq(sklonuj(1), "1 bod");
// test: Dva až čtyři body
eq([sklonuj(2), sklonuj(4)], ["2 body", "4 body"]);
// test: Ostatní čísla
eq([sklonuj(0), sklonuj(5), sklonuj(21)], ["0 bodů", "5 bodů", "21 bodů"]);
```

!! Přestupný rok

Napiš `prestupny(rok)`. Rok je přestupný, když je dělitelný 4, ale ne 100. Výjimka: roky dělitelné 400 přestupné jsou.

? Dělitelnost ověří `rok % 4 === 0`. Podmínky spoj přes `&&` a `||`.

```start
function prestupny(rok) {
  return rok % 4 === 0;
}
```
```reseni
function prestupny(rok) {
  return (rok % 4 === 0 && rok % 100 !== 0) || rok % 400 === 0;
}
```
```testy
// test: Běžné roky
eq([prestupny(2024), prestupny(2027)], [true, false]);
// test: 1900 nebyl přestupný
eq(prestupny(1900), false);
// test: 2000 byl přestupný
eq(prestupny(2000), true);
```

?? Která hodnota je falsy?
- `"0"`
- `[]`
* `""`
= Prázdný text ano, text s nulou ani prázdné pole ne.

?? Co se stane ve `switch`, když chybí `break`?
* Program pokračuje i do další větve
- Nastane chyba
- `switch` se ukončí
= Občas se to využívá záměrně, většinou je to ale chyba.

?? Co vrátí `5 > 3 ? "a" : "b"`?
* `"a"`
- `"b"`
- `true`
= Podmínka platí, takže platí první hodnota.

=== javascript-06-smyčky-for 13

Klasický `for` má tři části: začátek, podmínku a krok.

```javascript
for (let i = 1; i <= 3; i++) {
  console.log("kolo", i);
}
```
```vystup
kolo 1
kolo 2
kolo 3
```

## for...of prochází hodnoty

Když nepotřebuješ pořadí, je nejčitelnější. Funguje na pole, texty, Map i Set.

```javascript
const mesta = ["Praha", "Brno"];
for (const mesto of mesta) {
  console.log(mesto);
}
for (const [i, mesto] of mesta.entries()) {
  console.log(i, mesto);
}
```
```vystup
Praha
Brno
0 Praha
1 Brno
```

## for...in prochází klíče

Je určený pro objekty.

```javascript
const ceny = { kafe: 45, caj: 35 };
for (const nazev in ceny) {
  console.log(nazev, ceny[nazev]);
}
```
```vystup
kafe 45
caj 35
```

>! Na pole `for...in` nepoužívej. Dává indexy jako texty: `"0" + 1` je pak `"01"`.

## break a continue

`break` smyčku ukončí, `continue` přeskočí zbytek kola.

```javascript
for (const n of [3, -1, 8, 0, 5]) {
  if (n < 0) continue;
  if (n === 0) break;
  console.log(n);
}
```
```vystup
3
8
```

!! FizzBuzz

Slavný úkol z pohovorů. Napiš `fizzbuzz(n)`, která vrátí pole pro čísla od 1 do `n`: násobky tří jsou `"Fizz"`, pěti `"Buzz"`, obou `"FizzBuzz"`, ostatní zůstanou číslem.

? Kombinaci tří a pěti ověř jako první, jinak ji zachytí jednodušší podmínka.

```start
function fizzbuzz(n) {
  const vysledek = [];
  return vysledek;
}
```
```reseni
function fizzbuzz(n) {
  const vysledek = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) vysledek.push("FizzBuzz");
    else if (i % 3 === 0) vysledek.push("Fizz");
    else if (i % 5 === 0) vysledek.push("Buzz");
    else vysledek.push(i);
  }
  return vysledek;
}
```
```testy
// test: Prvních pět
eq(fizzbuzz(5), [1, 2, "Fizz", 4, "Buzz"]);
// test: Patnáctka je FizzBuzz
eq(fizzbuzz(15)[14], "FizzBuzz");
// test: Správná délka
eq(fizzbuzz(100).length, 100);
```

!! Součet košíku

Objekt `kosik` má názvy a ceny. Pomocí `for...in` spočítej do `celkem` součet, ale položky dražší než 1000 vynech.

? Cenu položky přečteš přes `kosik[nazev]`. Vynechání zařídí `continue`.

```start
const kosik = { tricko: 300, bunda: 2500, cepice: 200, boty: 1000 };
let celkem = 0;
```
```reseni
const kosik = { tricko: 300, bunda: 2500, cepice: 200, boty: 1000 };
let celkem = 0;
for (const nazev in kosik) {
  if (kosik[nazev] > 1000) continue;
  celkem += kosik[nazev];
}
console.log(celkem);
```
```testy
// test: Součet je 1500
eq(celkem, 1500);
// test: Použil jsi `for...in`
assert(/for\s*\(\s*(const|let)\s+\w+\s+in\s+kosik/.test(kod));
```

?? Kterou smyčkou projít hodnoty pole?
- `for...in`
* `for...of`
- Žádnou, nejde to
= `for...in` dává klíče, navíc jako texty.

?? Kolikrát proběhne `for (let i = 0; i < 5; i++)`?
* 5×
- 4×
- 6×
= Hodnoty 0, 1, 2, 3, 4.

?? Co dělá `continue`?
- Ukončí smyčku
* Přejde na další kolo
- Spustí smyčku znovu od začátku
= Smyčku ukončuje `break`.

=== javascript-07-smyčky-while 12

`while` opakuje, dokud podmínka platí. Použij ho, když předem nevíš kolikrát.

```javascript
let dluh = 1000;
let mesic = 0;
while (dluh > 0) {
  dluh -= 300;
  mesic++;
}
console.log(mesic, dluh);
```
```vystup
4 -200
```

## do...while

Podmínku ověřuje až na konci, takže tělo proběhne vždy aspoň jednou.

```javascript
let pokus = 10;
do {
  console.log("zkouším", pokus);
  pokus++;
} while (pokus < 5);
```
```vystup
zkouším 10
```

Hodí se na „zeptej se, a když je odpověď špatná, zeptej se znovu“.

## Nekonečná smyčka

Když se podmínka nikdy nezmění, stránka zamrzne. JavaScript totiž dělá jednu věc naráz a dokud smyčka běží, nereaguje nic jiného. Zdejší cvičení takový program po chvíli zastaví.

Někdy ji chceš záměrně a ven vede `break`:

```javascript
let n = 7;
const cesta = [];
while (true) {
  cesta.push(n);
  if (n === 1) break;
  n = n % 2 === 0 ? n / 2 : 3 * n + 1;
}
console.log(cesta.join(" "));
```
```vystup
7 22 11 34 17 52 26 13 40 20 10 5 16 8 4 2 1
```

Tohle je Collatzova posloupnost. Jestli skončí jedničkou pro každé číslo, matematici dodnes nedokázali.

!! Spoření

Napiš `mesicu(cil, vklad)`. Na začátku máš 0 Kč, každý měsíc přidáš `vklad`. Vrať, za kolik měsíců budeš mít aspoň `cil`. Když je vklad nula nebo záporný, vrať `-1`.

? Neplatný vklad vyřiď před smyčkou, jinak by byla nekonečná.

```start
function mesicu(cil, vklad) {
  return 0;
}
```
```reseni
function mesicu(cil, vklad) {
  if (vklad <= 0) return -1;
  let mam = 0;
  let pocet = 0;
  while (mam < cil) {
    mam += vklad;
    pocet++;
  }
  return pocet;
}
```
```testy
// test: Na 1000 po 300 stačí 4 měsíce
eq(mesicu(1000, 300), 4);
// test: Přesný násobek
eq(mesicu(900, 300), 3);
// test: Nulový vklad vrátí -1
eq(mesicu(1000, 0), -1);
// test: Cíl 0 máš hned
eq(mesicu(0, 100), 0);
```

!! Ciferný součet

Napiš `cifernySoucet(n)`: sčítej číslice čísla, dokud nezbude jediná. Z 987 vznikne 24 a z ní 6.

? Poslední číslice je `n % 10`, zbytek `Math.floor(n / 10)`. Potřebuješ smyčku ve smyčce.

```start
function cifernySoucet(n) {
  return n;
}
```
```reseni
function cifernySoucet(n) {
  while (n >= 10) {
    let soucet = 0;
    while (n > 0) {
      soucet += n % 10;
      n = Math.floor(n / 10);
    }
    n = soucet;
  }
  return n;
}
```
```testy
// test: 987 dá 6
eq(cifernySoucet(987), 6);
// test: Jednociferné číslo se nemění
eq([cifernySoucet(0), cifernySoucet(9)], [0, 9]);
// test: Velké číslo
eq(cifernySoucet(999999), 9);
```

?? Kolikrát nejméně proběhne `do...while`?
- Nikdy nemusí
* Jednou
- Dvakrát
= Podmínka se ověřuje až po prvním průchodu.

?? Co se stane se stránkou při nekonečné smyčce?
* Přestane reagovat
- Nic, běží na pozadí
- Načte se znovu
= JavaScript na stránce běží v jednom vlákně.

?? Kdy je `while` vhodnější než `for`?
- Při procházení pole
* Když předem neznáš počet opakování
- Vždy
= Na pevný počet nebo pole je `for` přehlednější.

@ Funkce a kolekce

=== javascript-08-funkce-základy 15

Funkci jde zapsat třemi způsoby:

```javascript
function secti(a, b) {          // deklarace
  return a + b;
}
const nasob = function (a, b) { // výraz
  return a * b;
};
const odecti = (a, b) => a - b; // šipková funkce

console.log(secti(2, 3), nasob(2, 3), odecti(2, 3));
```
```vystup
5 6 -1
```

Šipková funkce s jediným výrazem vrací výsledek sama. Se složenými závorkami už `return` potřebuje. Kratší zápis se hodí hlavně tam, kde funkci předáváš jiné funkci.

Deklaraci jde volat i nad místem, kde je napsaná. Funkce v `const` až pod ním.

## Parametry

```javascript
function pozdrav(jmeno = "hoste") {
  return `Ahoj, ${jmeno}!`;
}
console.log(pozdrav("Evo"));
console.log(pozdrav());
```
```vystup
Ahoj, Evo!
Ahoj, hoste!
```

JavaScript počet argumentů nekontroluje. Chybějící je `undefined`, přebytečné se ignorují. Funkce bez `return` vrací `undefined`.

>! Vracíš šipkou objekt? Obal ho závorkami: `() => ({ a: 1 })`. Bez nich si jazyk složené závorky vyloží jako blok.

## Funkce jako hodnota

Funkci můžeš uložit do proměnné nebo předat jiné funkci. Píše se bez závorek, protože se teprve bude volat.

```javascript
function dvakrat(akce) {
  akce();
  akce();
}
dvakrat(() => console.log("tuk"));
```
```vystup
tuk
tuk
```

## IIFE

Funkce, která se hned zavolá: `(() => { … })()`. Ve starším kódu chránila proměnné před okolím. Dnes stačí modul nebo blok, ale potkáš ji.

!! Tři zápisy

Napiš `obvod(a, b)` jako deklaraci, `obsah` jako šipkovou funkci bez `return` a `info`, která oběma předá rozměry a vrátí objekt `{ obvod, obsah }`.

? Šipka: `const obsah = (a, b) => a * b;`

```start
function obvod(a, b) {
}
```
```reseni
function obvod(a, b) {
  return 2 * (a + b);
}
const obsah = (a, b) => a * b;
const info = (a, b) => ({ obvod: obvod(a, b), obsah: obsah(a, b) });
```
```testy
// test: Obvod a obsah
eq([obvod(3, 4), obsah(3, 4)], [14, 12]);
// test: `info` vrátí objekt
eq(info(2, 5), { obvod: 14, obsah: 10 });
// test: `obsah` je šipková funkce
assert(/obsah\s*=\s*\(.*\)\s*=>\s*[^{\s]/.test(kod));
```

!! Opakuj

Napiš `opakuj(n, akce)`, která `n`krát zavolá `akce` a předá jí pořadí od nuly. Vrátí pole výsledků. Když `n` chybí, použije se 1.

? Výchozí hodnota se píše do parametru. První parametr přeskočíš hodnotou `undefined`.

```start
function opakuj(n, akce) {
  akce();
}
```
```reseni
function opakuj(n = 1, akce) {
  const vysledky = [];
  for (let i = 0; i < n; i++) {
    vysledky.push(akce(i));
  }
  return vysledky;
}
```
```testy
// test: Předává pořadí a sbírá výsledky
eq(opakuj(3, (i) => i * 10), [0, 10, 20]);
// test: Výchozí počet je 1
eq(opakuj(undefined, () => "x"), ["x"]);
// test: Nula znamená nic
eq(opakuj(0, () => "x"), []);
```

?? Co vrátí funkce bez `return`?
- `null`
* `undefined`
- 0
= Výsledek je třeba vrátit výslovně, výjimkou je krátká šipka.

?? Jak předáš funkci `klik` jiné funkci?
* `nastav(klik)`
- `nastav(klik())`
- `nastav("klik")`
= Se závorkami by se funkce hned zavolala a předal by se její výsledek.

?? Co vrátí `(() => { 5 })()`?
- 5
* `undefined`
- Chybu
= Ve složených závorkách chybí `return`.

=== javascript-09-scope-a-closures 17

**Scope** je oblast, kde proměnná platí. Funkce vidí svoje proměnné a všechno kolem sebe. Ven z ní vidět není.

```javascript
const venku = "vidím";
function f() {
  const uvnitr = "tajné";
  console.log(venku);
}
f();
console.log(typeof uvnitr);
```
```vystup
vidím
undefined
```

Rozhoduje místo, kde je funkce **napsaná**, ne odkud se volá. Říká se tomu lexikální scope.

## Closure

Funkce si proměnné ze svého okolí pamatuje, i když okolní funkce už skončila. Tomuhle spojení se říká **closure**.

```javascript
function pocitadlo() {
  let n = 0;
  return () => {
    n++;
    return n;
  };
}
const a = pocitadlo();
const b = pocitadlo();
console.log(a(), a(), a());
console.log(b());
```
```vystup
1 2 3
1
```

Každé zavolání `pocitadlo()` vytvoří novou proměnnou `n`. Zvenku se k ní nikdo nedostane, jen vrácená funkce. Je to způsob, jak mít soukromá data.

## Továrna na funkce

```javascript
const sDph = (sazba) => (cena) => Math.round(cena * (1 + sazba / 100));
const knihy = sDph(0);
const jidlo = sDph(12);
console.log(knihy(100), jidlo(100));
```
```vystup
100 112
```

## Klasická past

`var` ve smyčce je jen jedna proměnná pro všechna kola. `let` vytvoří v každém kole novou.

```javascript
const sVar = [];
for (var i = 0; i < 3; i++) sVar.push(() => i);
const sLet = [];
for (let j = 0; j < 3; j++) sLet.push(() => j);
console.log(sVar.map((f) => f()), sLet.map((f) => f()));
```
```vystup
[ 3, 3, 3 ] [ 0, 1, 2 ]
```

!! Bankovní účet

Napiš `vytvorUcet(pocatek)`, která vrátí objekt s funkcemi `vloz(kc)`, `vyber(kc)` a `stav()`. Výběr nad zůstatek vrátí `false` a nic neudělá, jinak `true`. Zůstatek nesmí být zvenku přístupný.

? Zůstatek drž v `let` uvnitř funkce. Do vráceného objektu ho nedávej.

```start
function vytvorUcet(pocatek) {
  return { stav: pocatek };
}
```
```reseni
function vytvorUcet(pocatek) {
  let zustatek = pocatek;
  return {
    vloz(kc) {
      zustatek += kc;
    },
    vyber(kc) {
      if (kc > zustatek) return false;
      zustatek -= kc;
      return true;
    },
    stav: () => zustatek,
  };
}
```
```testy
// test: Vklad a výběr
const u1 = vytvorUcet(100); u1.vloz(50);
eq([u1.vyber(120), u1.stav()], [true, 30]);
// test: Výběr nad zůstatek nic nezmění
const u2 = vytvorUcet(10);
eq([u2.vyber(20), u2.stav()], [false, 10]);
// test: Účty jsou nezávislé a zůstatek skrytý
const u3 = vytvorUcet(1), u4 = vytvorUcet(2); u3.vloz(5);
eq(u4.stav(), 2);
assert(Object.values(u3).every((x) => typeof x === "function"), "V objektu mají být jen funkce.");
```

!! Jen jednou

Napiš `jednou(funkce)`. Vrátí novou funkci, která původní zavolá jen napoprvé. Při dalších voláních vrátí zapamatovaný výsledek.

? V closure drž dvě proměnné: jestli už se volalo a výsledek. Argumenty předej přes `...args`.

```start
function jednou(funkce) {
  return funkce;
}
```
```reseni
function jednou(funkce) {
  let hotovo = false;
  let vysledek;
  return (...args) => {
    if (!hotovo) {
      hotovo = true;
      vysledek = funkce(...args);
    }
    return vysledek;
  };
}
```
```testy
// test: Zavolá se jen jednou
let pocet = 0;
const f1 = jednou(() => ++pocet);
f1(); f1(); f1();
eq(pocet, 1);
// test: Vrací stále první výsledek
const f2 = jednou((x) => x * 2);
eq([f2(5), f2(100)], [10, 10]);
// test: Funguje i pro výsledek undefined
let k = 0; const f3 = jednou(() => { k++; }); f3(); f3();
eq(k, 1);
```

?? Co je closure?
- Uzavřená složená závorka
* Funkce spolu s proměnnými, které kolem ní byly při vzniku
- Konec programu
= Díky ní si funkce pamatuje stav mezi voláními.

?? Podle čeho se určí, které proměnné funkce vidí?
* Podle místa, kde je napsaná
- Podle místa, odkud se volá
- Podle svého jména
= Proto se tomu říká lexikální scope.

?? Proč použít ve smyčce `let` místo `var`?
- Je rychlejší
* Každé kolo má vlastní proměnnou
- `var` ve smyčkách nefunguje
= Funkce vytvořené ve smyčce by jinak sdílely poslední hodnotu.

=== javascript-10-pole-arrays 16

```javascript
const ovoce = ["jablko", "hruška"];
ovoce.push("švestka");
console.log(ovoce[0], ovoce.at(-1), ovoce.length);
console.log(ovoce.includes("hruška"), ovoce.indexOf("kiwi"));
```
```vystup
jablko švestka 3
true -1
```

- `push` a `pop` přidají a odeberou na konci
- `unshift` a `shift` totéž na začátku
- `slice(od, do)` vrátí výřez, `splice(od, kolik)` prvky z pole vyřízne

## Metody místo smyček

Tyhle metody nic nemění, vrátí nový výsledek. Funkci, kterou jim dáš, zavolají pro každý prvek.

```javascript
const cisla = [4, 8, 15, 16];
console.log(cisla.map((n) => n * 2));
console.log(cisla.filter((n) => n > 5));
console.log(cisla.find((n) => n > 5));
console.log(cisla.reduce((soucet, n) => soucet + n, 0));
console.log(cisla.some((n) => n > 10), cisla.every((n) => n > 10));
```
```vystup
[ 8, 16, 30, 32 ]
[ 8, 15, 16 ]
8
43
true false
```

- `map` každý prvek **změní**
- `filter` prvky **vybere**
- `find` vrátí **první** vyhovující nebo `undefined`
- `reduce` všechny **složí** do jedné hodnoty

Jdou řetězit za sebe:

```javascript
const zaci = [{ jmeno: "Eva", body: 90 }, { jmeno: "Jan", body: 45 }, { jmeno: "Iva", body: 70 }];
const uspeli = zaci.filter((z) => z.body >= 50).map((z) => z.jmeno).join(", ");
console.log(uspeli);
```
```vystup
Eva, Iva
```

## Řazení

>! `sort()` bez funkce řadí jako texty a mění původní pole. Čísla řaď s porovnávací funkcí.

```javascript
const n = [10, 9, 1];
console.log(n.toSorted());
console.log(n.toSorted((a, b) => a - b), n);
```
```vystup
[ 1, 10, 9 ]
[ 1, 9, 10 ] [ 10, 9, 1 ]
```

`toSorted` vrátí nové pole. Porovnávací funkce vrací záporné číslo, když má být `a` dřív.

!! Účtenka

Ze seznamu `polozky` spočítej do `celkem` cenu (cena krát kusy) a do `nazvy` ulož názvy položek, které jsou skladem, velkými písmeny. Použij metody polí.

? `reduce((s, p) => s + p.cena * p.kusu, 0)`, pak `filter` a `map`.

```start
const polozky = [
  { nazev: "pero", cena: 20, kusu: 3, skladem: true },
  { nazev: "sešit", cena: 35, kusu: 2, skladem: false },
  { nazev: "guma", cena: 10, kusu: 1, skladem: true },
];
```
```reseni
const polozky = [
  { nazev: "pero", cena: 20, kusu: 3, skladem: true },
  { nazev: "sešit", cena: 35, kusu: 2, skladem: false },
  { nazev: "guma", cena: 10, kusu: 1, skladem: true },
];
const celkem = polozky.reduce((s, p) => s + p.cena * p.kusu, 0);
const nazvy = polozky.filter((p) => p.skladem).map((p) => p.nazev.toUpperCase());
console.log(celkem, nazvy);
```
```testy
// test: Celkem 140
eq(celkem, 140);
// test: Skladem jsou PERO a GUMA
eq(nazvy, ["PERO", "GUMA"]);
// test: Bez smyček
assert(!/\bfor\b|\bwhile\b/.test(kod), "Použij map, filter a reduce.");
```

!! Tři nejlepší

Napiš `nejlepsi(vysledky)`, která vrátí tři nejvyšší čísla od největšího. Původní pole nesmí změnit.

? `toSorted((a, b) => b - a)` řadí sestupně, `slice(0, 3)` vezme první tři.

```start
function nejlepsi(vysledky) {
  return vysledky.sort().slice(0, 3);
}
```
```reseni
function nejlepsi(vysledky) {
  return vysledky.toSorted((a, b) => b - a).slice(0, 3);
}
```
```testy
// test: Tři nejvyšší
eq(nejlepsi([9, 100, 25, 3]), [100, 25, 9]);
// test: Původní pole zůstalo
const p1 = [1, 3, 2]; nejlepsi(p1); eq(p1, [1, 3, 2]);
// test: Méně než tři prvky
eq(nejlepsi([5, 10]), [10, 5]);
```

?? Co vrátí `[1, 2, 3].filter(n => n > 1)`?
- `2`
* `[2, 3]`
- `[false, true, true]`
= Prvky, pro které funkce vrátila pravdu. První z nich by vrátilo `find`.

?? Co je `[10, 9, 1].toSorted()`?
- `[1, 9, 10]`
* `[1, 10, 9]`
- `[10, 9, 1]`
= Bez porovnávací funkce se řadí jako texty, a `"10"` je před `"9"`.

?? Která metoda změní každý prvek a vrátí stejně dlouhé pole?
* `map`
- `filter`
- `reduce`
= `filter` vybírá, `reduce` skládá.

=== javascript-11-objekty-základy 13

Objekt drží vlastnosti pod jmény. Hodí se na jednu věc s více údaji.

```javascript
const zak = { jmeno: "Eva", vek: 16, "oblíbená barva": "zelená" };
zak.vek = 17;
zak.trida = "2.A";
delete zak["oblíbená barva"];
console.log(zak);
console.log(zak.jmeno, zak["vek"], zak.mesto);
```
```vystup
{ jmeno: "Eva", vek: 17, trida: "2.A" }
Eva 17 undefined
```

Tečka stačí na běžná jména. Hranaté závorky použij, když je jméno v proměnné nebo obsahuje mezeru. Chybějící vlastnost je `undefined`.

## Zkratka a vypsání

Když se proměnná jmenuje jako vlastnost, stačí ji napsat jednou. `Object.keys`, `values` a `entries` vrátí pole.

```javascript
const nazev = "Kafe";
const cena = 45;
const napoj = { nazev, cena };
console.log(napoj);
console.log(Object.keys(napoj), Object.values(napoj));
for (const [klic, hodnota] of Object.entries(napoj)) {
  console.log(`${klic}: ${hodnota}`);
}
```
```vystup
{ nazev: "Kafe", cena: 45 }
[ "nazev", "cena" ] [ "Kafe", 45 ]
nazev: Kafe
cena: 45
```

Existenci vlastnosti ověří `"cena" in napoj` nebo `Object.hasOwn(napoj, "cena")`.

## Destructuring

Vytáhne vlastnosti do proměnných jedním řádkem. Podrobně ho probereme za chvíli.

```javascript
const { jmeno, body = 0 } = { jmeno: "Jan" };
console.log(jmeno, body);
```
```vystup
Jan 0
```

## Objekt je odkaz

Přiřazením se objekt nekopíruje, obě jména ukazují na týž.

```javascript
const a = { n: 1 };
const b = a;
b.n = 99;
console.log(a.n, a === b, { n: 1 } === { n: 1 });
```
```vystup
99 true false
```

!! Četnost slov

Napiš `cetnost(slova)`, která z pole slov vytvoří objekt slovo → počet.

? `vysledek[slovo] = (vysledek[slovo] ?? 0) + 1`

```start
function cetnost(slova) {
  const vysledek = {};
  return vysledek;
}
```
```reseni
function cetnost(slova) {
  const vysledek = {};
  for (const slovo of slova) {
    vysledek[slovo] = (vysledek[slovo] ?? 0) + 1;
  }
  return vysledek;
}
```
```testy
// test: Spočítá opakování
eq(cetnost(["a", "b", "a"]), { a: 2, b: 1 });
// test: Prázdné pole dá prázdný objekt
eq(cetnost([]), {});
```

!! Nejdražší položka

Napiš `nejdrazsi(ceny)`, která z objektu název → cena vrátí název nejdražší položky.

? `Object.entries(ceny)` dá pole dvojic. Projdi ho a drž si zatím nejlepší dvojici.

```start
function nejdrazsi(ceny) {
  return Object.keys(ceny)[0];
}
```
```reseni
function nejdrazsi(ceny) {
  let nejNazev = null;
  let nejCena = -Infinity;
  for (const [nazev, cena] of Object.entries(ceny)) {
    if (cena > nejCena) {
      nejNazev = nazev;
      nejCena = cena;
    }
  }
  return nejNazev;
}
```
```testy
// test: Najde nejdražší
eq(nejdrazsi({ pero: 20, taska: 900, guma: 10 }), "taska");
// test: Jediná položka
eq(nejdrazsi({ x: 1 }), "x");
```

?? Jak přečteš vlastnost, jejíž jméno je v proměnné `klic`?
- `objekt.klic`
* `objekt[klic]`
- `objekt(klic)`
= Tečka by hledala vlastnost, která se doslova jmenuje „klic“.

?? Co vrátí čtení neexistující vlastnosti?
- Chybu
* `undefined`
- `null`
= Chyba nastane, až když z `undefined` čteš další vlastnost.

?? Proč `{ a: 1 } === { a: 1 }` neplatí?
* Porovnává se, jestli jde o tentýž objekt
- Objekty nejdou porovnávat
- Chybí uvozovky
= Jsou to dva různé objekty se stejným obsahem.

=== javascript-12-objekty-pokročilé 17

Vlastnost může být i funkce, pak je to **metoda**. Slovo `this` v ní znamená objekt před tečkou.

```javascript
const kocka = {
  jmeno: "Micka",
  predstav() {
    return `Jsem ${this.jmeno}`;
  },
};
console.log(kocka.predstav());
```
```vystup
Jsem Micka
```

## Ztracené this

`this` se určuje při **volání**. Když metodu předáš samotnou, objekt před tečkou chybí.

```javascript
"use strict";
const kocka = {
  jmeno: "Micka",
  predstav() { return `Jsem ${this?.jmeno}`; },
};
const f = kocka.predstav;
console.log(f());
console.log(kocka.predstav.bind(kocka)());
console.log((() => kocka.predstav())());
```
```vystup
Jsem undefined
Jsem Micka
Jsem Micka
```

Pomůže `bind`, který `this` napevno připojí, nebo obalení šipkovou funkcí.

Šipková funkce vlastní `this` nemá, bere ho z okolí. Proto se nehodí jako metoda, ale výborně jako funkce uvnitř metody.

```javascript
const tym = {
  nazev: "Lvi",
  hraci: ["Eva", "Jan"],
  soupis() {
    return this.hraci.map((h) => `${h} (${this.nazev})`);
  },
};
console.log(tym.soupis());
```
```vystup
[ "Eva (Lvi)", "Jan (Lvi)" ]
```

## Getter a setter

Vypadají jako vlastnost, ale spustí funkci. Getter hodnotu dopočítá, setter ji zkontroluje.

```javascript
const teplota = {
  _c: 20,
  get fahrenheit() {
    return this._c * 1.8 + 32;
  },
  set celsia(c) {
    if (c < -273.15) throw new RangeError("Příliš málo");
    this._c = c;
  },
};
teplota.celsia = 100;
console.log(teplota.fahrenheit);
```
```vystup
212
```

## Vypočítaná jména

Jméno vlastnosti v hranatých závorkách se vyhodnotí.

```javascript
const pole = "email";
console.log({ [pole]: "eva@skola.cz", [`${pole}Overen`]: true });
```
```vystup
{ email: "eva@skola.cz", emailOveren: true }
```

!! Košík s metodami

Doplň do objektu `kosik` metodu `pridej(nazev, cena)`, která jde řetězit, a getter `celkem`.

? Řetězení zařídí `return this`. Getter: `get celkem() { … }`.

```start
const kosik = {
  polozky: [],
};
```
```reseni
const kosik = {
  polozky: [],
  pridej(nazev, cena) {
    this.polozky.push({ nazev, cena });
    return this;
  },
  get celkem() {
    return this.polozky.reduce((s, p) => s + p.cena, 0);
  },
};
```
```testy
// test: Prázdný košík stojí 0
eq(kosik.celkem, 0);
// test: Přidávání jde řetězit
kosik.pridej("pero", 20).pridej("guma", 10);
eq(kosik.celkem, 30);
// test: `celkem` je getter
assert(typeof Object.getOwnPropertyDescriptor(kosik, "celkem").get === "function");
```

!! Oprav this

Objekt `casovac` má po zavolání `spust(naplanuj)` přičíst jedničku pokaždé, když `naplanuj` zavolá předanou funkci. Teď se `this` ztrácí. Oprav to.

? Obyčejná funkce uvnitř metody má vlastní `this`. Šipková ho převezme z metody.

```start
const casovac = {
  tiku: 0,
  spust(naplanuj) {
    naplanuj(function () {
      this.tiku++;
    });
  },
};
```
```reseni
const casovac = {
  tiku: 0,
  spust(naplanuj) {
    naplanuj(() => {
      this.tiku++;
    });
  },
};
```
```testy
// test: Tři volání přičtou tři
casovac.spust((f) => { f(); f(); f(); });
eq(casovac.tiku, 3);
```

?? Co určuje hodnotu `this` v běžné metodě?
- Místo, kde je napsaná
* Objekt, na kterém ji zavoláš
- Název souboru
= U `kocka.predstav()` je `this` objekt `kocka`.

?? Odkud bere `this` šipková funkce?
* Z okolí, kde je napsaná
- Z objektu před tečkou
- Vždy je `undefined`
= Proto se hodí dovnitř metod, ne jako metoda samotná.

?? Jak se čte getter `celkem`?
- `kosik.celkem()`
* `kosik.celkem`
- `kosik.get(celkem)`
= Navenek vypadá jako obyčejná vlastnost.

=== javascript-13-string-metody 13

Text ve zpětných apostrofech je **šablona**. Umí vkládat hodnoty přes `${}` a může mít víc řádků.

```javascript
const jmeno = "Eva";
const body = 87;
console.log(`${jmeno} má ${body} bodů, tedy ${body >= 50 ? "uspěla" : "neuspěla"}.`);
```
```vystup
Eva má 87 bodů, tedy uspěla.
```

## Nejpoužívanější metody

Text se nedá změnit. Každá metoda vrátí nový.

```javascript
const t = "  JavaScript je fajn  ";
console.log(t.trim().toUpperCase());
console.log(t.includes("Script"), t.trim().startsWith("Java"));
console.log(t.trim().split(" "));
console.log(t.trim().slice(0, 4), t.trim().slice(-4));
console.log("a-b-c".replace("-", "+"), "a-b-c".replaceAll("-", "+"));
console.log("7".padStart(3, "0"), "=".repeat(5));
```
```vystup
JAVASCRIPT JE FAJN
true true
[ "JavaScript", "je", "fajn" ]
Java fajn
a+b-c a+b+c
007 =====
```

`replace` s textem nahradí jen první výskyt, `replaceAll` všechny.

## Znaky a čeština

Porovnávání `<` řadí podle čísel znaků, takže `č` skončí až za `z`. Na české řazení je `localeCompare`.

```javascript
const mesta = ["Zlín", "Čáslav", "Brno", "Cheb"];
console.log(mesta.toSorted());
console.log(mesta.toSorted((a, b) => a.localeCompare(b, "cs")));
```
```vystup
[ "Brno", "Cheb", "Zlín", "Čáslav" ]
[ "Brno", "Čáslav", "Cheb", "Zlín" ]
```

České řazení ví i to, že CH patří za H.

## Ochutnávka regulárních výrazů

Vzor mezi lomítky popisuje, co hledáš. `\d` je číslice, `+` jednou nebo víckrát, `g` všechny výskyty.

```javascript
const text = "Praha 110 00, Brno 602 00";
console.log(text.match(/\d+/g));
console.log(text.replace(/\d/g, "*"));
```
```vystup
[ "110", "00", "602", "00" ]
Praha *** **, Brno *** **
```

!! Adresa článku

Napiš `slug(nadpis)`, která z nadpisu udělá část webové adresy: malá písmena, bez diakritiky, místo všeho kromě písmen a číslic jedna pomlčka, žádná na krajích. `Žluťoučký kůň!` → `zlutoucky-kun`.

? Diakritiku odstraní `.normalize("NFD").replace(/[\u0300-\u036f]/g, "")`. Pak `replace(/[^a-z0-9]+/g, "-")` a nakonec uklidit pomlčky na krajích.

```start
function slug(nadpis) {
  return nadpis.toLowerCase();
}
```
```reseni
function slug(nadpis) {
  return nadpis
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
```
```testy
// test: Odstraní diakritiku a mezery
eq(slug("Žluťoučký kůň"), "zlutoucky-kun");
// test: Zvláštní znaky na jednu pomlčku
eq(slug("Co je nového? (2027)"), "co-je-noveho-2027");
// test: Bez pomlček na krajích
eq(slug("  Ahoj!  "), "ahoj");
```

!! Zkrácení textu

Napiš `zkrat(text, max)`. Delší text ořízne tak, aby i s výpustkou `…` měl nejvýš `max` znaků. Kratší vrátí beze změny.

? Výpustka je jeden znak, takže z textu zbude `max - 1`.

```start
function zkrat(text, max) {
  return text.slice(0, max);
}
```
```reseni
function zkrat(text, max) {
  if (text.length <= max) return text;
  return text.slice(0, max - 1) + "…";
}
```
```testy
// test: Dlouhý text zkrátí
eq(zkrat("JavaScript", 5), "Java…");
// test: Krátký nechá být
eq(zkrat("Ahoj", 5), "Ahoj");
// test: Přesná délka se nekrátí
eq(zkrat("12345", 5), "12345");
```

?? Co udělá `text.toUpperCase()` s proměnnou `text`?
- Změní ji
* Nic, vrátí nový text
- Smaže ji
= Texty jsou neměnné, výsledek si musíš uložit.

?? Kolik výskytů nahradí `"aaa".replace("a", "b")`?
* Jeden
- Všechny
- Žádný
= Na všechny je `replaceAll` nebo regulární výraz s `g`.

?? Čím seřadit česká slova?
- `sort()`
* `localeCompare` s jazykem `cs`
- `toUpperCase()`
= Běžné řazení dá písmena s diakritikou až na konec.

=== javascript-14-čísla-a-math 12

JavaScript má jeden typ pro celá i desetinná čísla. Jsou uložená dvojkově, takže některá desetinná jsou nepřesná.

```javascript
console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
```
```vystup
0.30000000000000004
false
true
```

Peníze počítej v haléřích jako celá čísla.

## Převod textu

```javascript
console.log(Number("42.5"), Number("42px"), Number(""));
console.log(parseInt("42px", 10), parseFloat("3.7 kg"));
console.log((3.14159).toFixed(2), typeof (3.14159).toFixed(2));
```
```vystup
42.5 NaN 0
42 3.7
3.14 string
```

- `Number()` chce celý text jako číslo, prázdný text ale převede na 0
- `parseInt(text, 10)` čte, dokud narazí na číslice. Desítka znamená desítkovou soustavu.
- `toFixed(2)` vrací **text**, ne číslo

## Math

```javascript
console.log(Math.round(2.5), Math.floor(2.9), Math.ceil(2.1), Math.trunc(-2.9));
console.log(Math.max(3, 9, 5), Math.min(...[3, 9, 5]));
console.log(Math.sqrt(16), Math.hypot(3, 4));
```
```vystup
3 2 3 -2
9 3
4 5
```

`Math.floor` jde vždy dolů, takže z −2,1 udělá −3. `Math.trunc` jen odřízne desetinnou část.

## Náhoda

`Math.random()` vrátí číslo od 0 do 1, jedničku nikdy. Celé číslo v rozsahu z něj uděláš takhle:

```javascript
const nahodne = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const hody = Array.from({ length: 1000 }, () => nahodne(1, 6));
console.log(Math.min(...hody), Math.max(...hody));
```
```vystup
1 6
```

> Čísla pro lidi formátuj přes `Intl`: `new Intl.NumberFormat("cs-CZ", { style: "currency", currency: "CZK" })`. Doplní mezery, čárku i měnu.

!! Rozděl účet

Napiš `rozdel(castka, lidi)`. Vrátí pole částek v korunách, které mají přesně dva haléře přesnosti a dohromady dají celou částku. Nedělitelné haléře zaplatí první v pořadí. `rozdel(100, 3)` je `[33.34, 33.33, 33.33]`.

? Převeď na haléře přes `Math.round(castka * 100)`. Základ je `Math.floor(halere / lidi)`, zbytek `%` rozdej po jednom.

```start
function rozdel(castka, lidi) {
  return Array(lidi).fill(castka / lidi);
}
```
```reseni
function rozdel(castka, lidi) {
  const halere = Math.round(castka * 100);
  const zaklad = Math.floor(halere / lidi);
  const zbytek = halere % lidi;
  return Array.from({ length: lidi }, (_, i) => (zaklad + (i < zbytek ? 1 : 0)) / 100);
}
```
```testy
// test: 100 Kč pro tři
eq(rozdel(100, 3), [33.34, 33.33, 33.33]);
// test: Beze zbytku
eq(rozdel(50, 2), [25, 25]);
// test: Dva haléře navíc
eq(rozdel(0.05, 3), [0.02, 0.02, 0.01]);
```

!! Hod kostkou

Napiš `hod(sten = 6)`, která vrátí náhodné celé číslo od 1 do počtu stěn.

? `Math.floor(Math.random() * sten)` dá 0 až sten − 1.

```start
function hod(sten = 6) {
  return Math.round(Math.random() * sten);
}
```
```reseni
function hod(sten = 6) {
  return Math.floor(Math.random() * sten) + 1;
}
```
```testy
// test: Padají jen čísla 1 až 6
const h1 = Array.from({ length: 3000 }, () => hod());
eq([...new Set(h1)].sort(), [1, 2, 3, 4, 5, 6]);
// test: Všechna čísla padají podobně často
const h2 = Array.from({ length: 12000 }, () => hod());
for (let i = 1; i <= 6; i++) { const n = h2.filter((x) => x === i).length; assert(n > 1600 && n < 2400, `Číslo ${i} padlo ${n}×, čekám asi 2000×.`); }
// test: Dvacetistěnná kostka
const h3 = Array.from({ length: 4000 }, () => hod(20));
eq([Math.min(...h3), Math.max(...h3)], [1, 20]);
```

?? Jaký typ vrátí `(2.5).toFixed(1)`?
- number
* string
- boolean
= Výsledek je určený k zobrazení.

?? Co je `parseInt("15 Kč", 10)`?
* 15
- `NaN`
- `"15"`
= Čte zleva, dokud jsou číslice. `Number("15 Kč")` by dalo `NaN`.

?? Jaký rozsah má `Math.random()`?
- 0 až 100
- 1 až 6
* Od 0 včetně do 1 bez jedničky
= Celá čísla z něj uděláš násobením a `Math.floor`.

=== javascript-15-date-objekt 14

```javascript
const d = new Date(2027, 11, 24, 18, 30);
console.log(d.getFullYear(), d.getMonth(), d.getDate());
console.log(d.getDay(), d.getHours());
```
```vystup
2027 11 24
5 18
```

>! Měsíce se číslují **od nuly**: 11 je prosinec. Dny v měsíci od jedné. `getDay()` je den v týdnu a 0 je neděle.

`new Date()` bez argumentů je aktuální čas.

## Uvnitř je číslo

Datum je počet milisekund od 1. 1. 1970. Proto jdou data odečítat a porovnávat.

```javascript
const zacatek = new Date("2027-09-01");
const konec = new Date("2027-09-11");
const den = 24 * 60 * 60 * 1000;
console.log((konec - zacatek) / den, "dní");
console.log(konec > zacatek);
```
```vystup
10 dní
true
```

Rovnost ale ověřuj přes čísla: `a.getTime() === b.getTime()`. Dva objekty se nikdy nerovnají.

## Posouvání

`setDate` přeteče do dalšího měsíce sám.

```javascript
const splatnost = new Date(2027, 0, 25);
splatnost.setDate(splatnost.getDate() + 14);
console.log(splatnost.getDate(), splatnost.getMonth() + 1);
```
```vystup
8 2
```

## Zobrazení

```javascript
const d = new Date(2027, 8, 1, 8, 5);
console.log(d.toLocaleDateString("cs-CZ"));
console.log(d.toLocaleDateString("cs-CZ", { weekday: "long", day: "numeric", month: "long" }));
console.log(d.toLocaleTimeString("cs-CZ", { hour: "2-digit", minute: "2-digit" }));
```
```vystup
1. 9. 2027
středa 1. září
08:05
```

Na server posílej `toISOString()`. Je to čas UTC, tedy bez letního času a pásem.

> `new Date("2027-09-01")` je půlnoc UTC, `new Date("2027-09-01T00:00")` půlnoc u tebe. Z první může v Americe vyjít předchozí den. Nové rozhraní `Temporal` tyhle pasti odstraňuje, prohlížeče ho postupně přidávají.

!! Kolik je mi let

Napiš `vek(narozeni, dnes)`, která ze dvou objektů `Date` spočítá dokončené roky.

? Odečti roky. Když letos ještě narozeniny nebyly (menší měsíc, nebo stejný měsíc a menší den), uber jeden.

```start
function vek(narozeni, dnes) {
  return dnes.getFullYear() - narozeni.getFullYear();
}
```
```reseni
function vek(narozeni, dnes) {
  let roky = dnes.getFullYear() - narozeni.getFullYear();
  const mesic = dnes.getMonth() - narozeni.getMonth();
  if (mesic < 0 || (mesic === 0 && dnes.getDate() < narozeni.getDate())) {
    roky--;
  }
  return roky;
}
```
```testy
// test: Po narozeninách
eq(vek(new Date(2010, 2, 5), new Date(2027, 5, 1)), 17);
// test: Den před narozeninami
eq(vek(new Date(2010, 2, 5), new Date(2027, 2, 4)), 16);
// test: Přesně v den narozenin
eq(vek(new Date(2010, 2, 5), new Date(2027, 2, 5)), 17);
```

!! Dní v měsíci

Napiš `dniVMesici(rok, mesic)`, kde měsíc je 1 až 12. Využij toho, že nultý den měsíce je poslední den předchozího.

? `new Date(rok, mesic, 0).getDate()`. Měsíc od jedné tu díky číslování od nuly znamená ten následující.

```start
function dniVMesici(rok, mesic) {
  return 30;
}
```
```reseni
function dniVMesici(rok, mesic) {
  return new Date(rok, mesic, 0).getDate();
}
```
```testy
// test: Leden 31, duben 30, prosinec 31
eq([dniVMesici(2027, 1), dniVMesici(2027, 4), dniVMesici(2027, 12)], [31, 30, 31]);
// test: Únor v běžném a přestupném roce
eq([dniVMesici(2027, 2), dniVMesici(2028, 2)], [28, 29]);
```

?? Který měsíc je `new Date(2027, 1, 1)`?
- Leden
* Únor
- Prosinec
= Měsíce začínají nulou.

?? Co vznikne odečtením dvou dat?
- Počet dní
* Počet milisekund
- Nové datum
= Na dny ho vyděl číslem 86 400 000.

?? Jak ověříš, že dvě data znamenají stejný okamžik?
- `a === b`
* `a.getTime() === b.getTime()`
- `a = b`
= `===` u objektů porovnává totožnost, ne obsah.

=== javascript-16-destructuring 13

Destructuring rozbalí pole nebo objekt do proměnných. Vzor vlevo kopíruje tvar dat vpravo.

```javascript
const [prvni, druhy] = ["zlato", "stříbro", "bronz"];
const { jmeno, vek } = { jmeno: "Eva", vek: 16, mesto: "Brno" };
console.log(prvni, druhy, jmeno, vek);
```
```vystup
zlato stříbro Eva 16
```

U pole rozhoduje pořadí, u objektu jméno.

## Výchozí hodnota, přejmenování, vynechání

```javascript
const { barva = "modrá", nazev: titul } = { nazev: "Kolo" };
console.log(barva, titul);

const [, , treti = "nikdo"] = ["a", "b"];
console.log(treti);
```
```vystup
modrá Kolo
nikdo
```

`nazev: titul` čti „vezmi `nazev` a ulož ho do `titul`“. Výchozí hodnota se použije jen pro `undefined`, ne pro `null`.

## Vnořená data

```javascript
const odpoved = { uzivatel: { jmeno: "Jan", adresa: { mesto: "Olomouc" } }, role: ["admin", "editor"] };
const { uzivatel: { adresa: { mesto } }, role: [hlavni] } = odpoved;
console.log(mesto, hlavni);
```
```vystup
Olomouc admin
```

## V parametrech funkce

Tady je nejužitečnější. Funkce dostane jeden objekt, na pořadí nezáleží a při volání je vidět, co je co.

```javascript
function tlacitko({ text, barva = "šedá", velke = false } = {}) {
  return `${text ?? "OK"} / ${barva} / ${velke}`;
}
console.log(tlacitko({ text: "Uložit", velke: true }));
console.log(tlacitko());
```
```vystup
Uložit / šedá / true
OK / šedá / false
```

`= {}` na konci dovolí zavolat funkci úplně bez argumentu.

> Prohození dvou proměnných bez třetí: `[a, b] = [b, a]`.

!! Rozbal profil

Pomocí destructuringu získej z `profil` proměnné `jmeno`, `mesto`, `prvniKonicek` a `web`. Web v datech chybí, jeho výchozí hodnota je `"bez webu"`.

? Vše zvládne jeden zápis: vnořený objekt `kontakt: { mesto, … }` a pole `konicky: [prvniKonicek]`.

```start
const profil = {
  jmeno: "Iva",
  kontakt: { mesto: "Plzeň" },
  konicky: ["šach", "běh"],
};
```
```reseni
const profil = {
  jmeno: "Iva",
  kontakt: { mesto: "Plzeň" },
  konicky: ["šach", "běh"],
};
const { jmeno, kontakt: { mesto, web = "bez webu" }, konicky: [prvniKonicek] } = profil;
console.log(jmeno, mesto, prvniKonicek, web);
```
```testy
// test: Jméno a město
eq([jmeno, mesto], ["Iva", "Plzeň"]);
// test: První koníček
eq(prvniKonicek, "šach");
// test: Výchozí web
eq(web, "bez webu");
// test: Použil jsi destructuring
assert(!/profil\s*(\.|\[)/.test(kod), "Místo profil.x použij destructuring.");
```

!! Funkce s nastavením

Přepiš `odesli(email, predmet, dulezite)` tak, aby brala jeden objekt. `predmet` má výchozí hodnotu `"(bez předmětu)"` a `dulezite` je `false`. Vrací text `eva@a.cz: Ahoj` a u důležitých zpráv přidá na začátek `! `.

? `function odesli({ email, predmet = "…", dulezite = false })`

```start
function odesli(email, predmet, dulezite) {
  return (dulezite ? "! " : "") + email + ": " + predmet;
}
```
```reseni
function odesli({ email, predmet = "(bez předmětu)", dulezite = false }) {
  return `${dulezite ? "! " : ""}${email}: ${predmet}`;
}
```
```testy
// test: Bere objekt v libovolném pořadí
eq(odesli({ predmet: "Ahoj", email: "eva@a.cz" }), "eva@a.cz: Ahoj");
// test: Výchozí předmět
eq(odesli({ email: "a@b.cz" }), "a@b.cz: (bez předmětu)");
// test: Důležitá zpráva
eq(odesli({ email: "a@b.cz", predmet: "X", dulezite: true }), "! a@b.cz: X");
```

?? Co je v `b` po `const [a, b = 5] = [1]`?
- `undefined`
* 5
- 1
= Druhý prvek chybí, takže se použije výchozí hodnota.

?? Co udělá `const { nazev: titul } = kniha`?
* Uloží `kniha.nazev` do proměnné `titul`
- Přejmenuje vlastnost v objektu
- Vytvoří proměnné `nazev` i `titul`
= Objekt se nezmění a proměnná `nazev` nevznikne.

?? Podle čeho se přiřazuje u objektu?
- Podle pořadí
* Podle jména vlastnosti
- Podle typu
= Podle pořadí se přiřazuje u polí.

=== javascript-17-spread-a-rest 13

Tři tečky mají dva opačné významy. **Spread** hodnoty rozsype, **rest** je posbírá.

## Spread

```javascript
const a = [1, 2];
const b = [3, 4];
console.log([...a, ...b, 5]);
console.log(Math.max(...b));
console.log([..."ahoj"]);
```
```vystup
[ 1, 2, 3, 4, 5 ]
4
[ "a", "h", "o", "j" ]
```

U objektů slouží na kopii se změnou. Pozdější vlastnost přepíše dřívější.

```javascript
const vychozi = { tema: "světlé", jazyk: "cs" };
const moje = { ...vychozi, tema: "tmavé" };
console.log(moje, vychozi.tema);
```
```vystup
{ tema: "tmavé", jazyk: "cs" } světlé
```

Původní objekt zůstal nedotčený. Přesně tak se mění data v knihovnách, jako je React.

>! Kopie je jen mělká. Vnořené objekty zůstanou společné.

```javascript
const puvodni = { jmeno: "Eva", znamky: [1, 2] };
const melka = { ...puvodni };
const hluboka = structuredClone(puvodni);
puvodni.znamky.push(5);
console.log(melka.znamky, hluboka.znamky);
```
```vystup
[ 1, 2, 5 ] [ 1, 2 ]
```

Úplnou kopii udělá `structuredClone()`.

## Rest

V parametrech posbírá všechny zbylé argumenty do pole, v destructuringu zbylé prvky.

```javascript
function secti(...cisla) {
  return cisla.reduce((s, n) => s + n, 0);
}
console.log(secti(1, 2, 3, 4));

const [vitez, ...ostatni] = ["Eva", "Jan", "Iva"];
const { heslo, ...verejne } = { jmeno: "Eva", heslo: "tajné", vek: 16 };
console.log(vitez, ostatni, verejne);
```
```vystup
10
Eva [ "Jan", "Iva" ] { jmeno: "Eva", vek: 16 }
```

Rest musí být vždy poslední.

!! Úprava bez změny

Napiš `zmenVek(osoba, vek)`, která vrátí **nový** objekt s jiným věkem, a `pridejNaZacatek(pole, prvek)`, která vrátí nové pole. Vstupy se nesmí změnit.

? `{ ...osoba, vek }` a `[prvek, ...pole]`

```start
function zmenVek(osoba, vek) {
  osoba.vek = vek;
  return osoba;
}

function pridejNaZacatek(pole, prvek) {
  pole.unshift(prvek);
  return pole;
}
```
```reseni
function zmenVek(osoba, vek) {
  return { ...osoba, vek };
}

function pridejNaZacatek(pole, prvek) {
  return [prvek, ...pole];
}
```
```testy
// test: Nový objekt s novým věkem
const o1 = { jmeno: "Eva", vek: 15 };
eq(zmenVek(o1, 16), { jmeno: "Eva", vek: 16 });
eq(o1.vek, 15, "Původní věk se nesmí změnit.");
// test: Nové pole
const p1 = [2, 3];
eq(pridejNaZacatek(p1, 1), [1, 2, 3]);
eq(p1, [2, 3], "Původní pole se nesmí změnit.");
```

!! Bez hesla

Napiš `bezKlicu(objekt, ...klice)`, která vrátí kopii objektu bez zadaných vlastností.

? Zkopíruj objekt přes spread a z kopie klíče smaž pomocí `delete kopie[klic]`.

```start
function bezKlicu(objekt, klic) {
  delete objekt[klic];
  return objekt;
}
```
```reseni
function bezKlicu(objekt, ...klice) {
  const kopie = { ...objekt };
  for (const klic of klice) {
    delete kopie[klic];
  }
  return kopie;
}
```
```testy
// test: Odebere víc klíčů
eq(bezKlicu({ a: 1, b: 2, c: 3 }, "a", "c"), { b: 2 });
// test: Původní objekt zůstane
const o2 = { a: 1, b: 2 }; bezKlicu(o2, "a"); eq(o2, { a: 1, b: 2 });
// test: Bez klíčů vrátí kopii
const o3 = { a: 1 }; assert(bezKlicu(o3) !== o3); eq(bezKlicu(o3), { a: 1 });
```

?? Co je `{ ...{ a: 1, b: 2 }, a: 9 }`?
* `{ a: 9, b: 2 }`
- `{ a: 1, b: 2 }`
- Chyba
= Pozdější vlastnost přepíše dřívější.

?? Co udělá `...zbytek` v parametrech funkce?
- Rozsype pole
* Posbírá zbylé argumenty do pole
- Udělá parametr nepovinným
= V parametrech sbírá, při volání rozsypává.

?? Jak hluboko kopíruje spread?
- Úplně celý objekt
* Jen první úroveň
- Nekopíruje vůbec
= Na úplnou kopii je `structuredClone()`.
