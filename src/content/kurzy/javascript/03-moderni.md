@ Moderní a asynchronní JavaScript

=== javascript-24-es6-moduly 14

Modul je soubor, který si drží své proměnné pro sebe a ven dá jen to, co **exportuje**.

```javascript nespoustet
// cena.js
export const DPH = 0.21;
export function sDph(cena) {
  return cena * (1 + DPH);
}
export default function formatuj(cena) {
  return `${cena.toFixed(2)} Kč`;
}
```

```javascript nespoustet
// app.js
import formatuj, { sDph, DPH as sazba } from "./cena.js";

console.log(formatuj(sDph(100)), sazba);
```

- **Pojmenovaný export**: libovolný počet, při importu ve složených závorkách a pod stejným jménem.
- **Výchozí export** (`default`): nejvýš jeden, pojmenuješ si ho při importu sám.
- `import * as cena from "./cena.js"` vezme vše do jednoho objektu.

> Dávej přednost pojmenovaným exportům. Editor je umí doplnit a překlep hned ohlásí.

## Na stránce

```html
<script type="module">
  const zprava = "Modul má vlastní proměnné a běží až po načtení stránky.";
  document.body.append(zprava);
</script>
```

Moduly z jiných souborů se načtou jen přes `http`, ne při otevření souboru z disku. Na zkoušení spusť malý server, například `npx serve`.

## Dynamický import

`import()` načte modul až ve chvíli, kdy ho potřebuješ. Vrací Promise. Velká knihovna se tak nestahuje každému.

```javascript nespoustet
tlacitko.addEventListener("click", async () => {
  const { vykresliGraf } = await import("./graf.js");
  vykresliGraf(data);
});
```

Starší kód v Node.js používá `require()` a `module.exports`. Je to předchozí systém, princip je podobný.

!![fill:javascript] Pojmenovaný import

Soubor `matematika.js` ve stejné složce exportuje `export function secti(a, b)`. Napiš řádek, který funkci importuje.

? Složené závorky a cesta začínající `./`.

```reseni
import { secti } from "./matematika.js";
```
```prijmi
/import ?\{ ?secti ?\} ?from ?["']\.\/matematika\.js["'];?/
```

!![fill:javascript] Výchozí import

Soubor `Tlacitko.js` obsahuje `export default class Tlacitko`. Importuj ho pod jménem `Tlacitko`.

? Výchozí export se importuje bez složených závorek.

```reseni
import Tlacitko from "./Tlacitko.js";
```
```prijmi
/import Tlacitko from ?["']\.\/Tlacitko\.js["'];?/
/import ?\{ ?default as Tlacitko ?\} ?from ?["']\.\/Tlacitko\.js["'];?/
```

?? Kolik výchozích exportů může mít modul?
* Nejvýš jeden
- Kolik chce
- Žádný
= Pojmenovaných může být libovolně.

?? Co se stane s proměnnou, kterou modul neexportuje?
- Je dostupná všude
* Zvenku k ní nejde přistoupit
- Nastane chyba
= Moduly si tak navzájem nepřepisují proměnné.

?? K čemu je dynamický `import()`?
- K načtení CSS
* K načtení modulu až ve chvíli, kdy je potřeba
- Ke spuštění staršího kódu
= Vrací Promise, takže se na něj čeká přes `await`.

=== javascript-25-prototypy 16

Každý objekt má skrytý odkaz na jiný objekt, svůj **prototyp**. Když vlastnost nenajdeš přímo na objektu, JavaScript se podívá na prototyp, pak na jeho prototyp, až na konec řetězu.

```javascript
const zvire = {
  dycha: true,
  predstav() {
    return `Jsem ${this.jmeno}`;
  },
};
const pes = Object.create(zvire);
pes.jmeno = "Rek";
console.log(pes.predstav(), pes.dycha);
console.log(Object.hasOwn(pes, "jmeno"), Object.hasOwn(pes, "dycha"));
```
```vystup
Jsem Rek true
true false
```

`Object.create(x)` vytvoří objekt s prototypem `x`. Metoda je uložená jen jednou, ale používat ji může každý pes. `this` je objekt před tečkou, tedy pes.

## Řetěz

Proto má pole metodu `map`, i když jsi ji nenapsal.

```javascript
const pole = [1, 2];
console.log(Object.getPrototypeOf(pole) === Array.prototype);
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype);
console.log(Object.getPrototypeOf(Object.prototype));
```
```vystup
true
true
null
```

Ve starším kódu uvidíš `pes.__proto__`. Dělá totéž, správný zápis je `Object.getPrototypeOf(pes)`.

## Zápis jde vždy na objekt

```javascript
const vychozi = { barva: "bílá" };
const auto = Object.create(vychozi);
auto.barva = "červená";
console.log(auto.barva, vychozi.barva);
delete auto.barva;
console.log(auto.barva);
```
```vystup
červená bílá
bílá
```

Vlastnost objektu tu prototyp **zastíní**. Po smazání je znovu vidět.

## Konstruktorová funkce

Tak se psaly třídy před rokem 2015 a uvnitř tak fungují dodnes.

```javascript
function Bod(x, y) {
  this.x = x;
  this.y = y;
}
Bod.prototype.vzdalenost = function () {
  return Math.hypot(this.x, this.y);
};
console.log(new Bod(3, 4).vzdalenost());
```
```vystup
5
```

>! Neupravuj prototypy vestavěných objektů, třeba `Array.prototype`. Změnil bys chování celé stránky včetně cizích knihoven.

!! Společné metody

Pomocí `Object.create` vytvoř funkci `vytvorHrace(jmeno)`. Hráč má vlastnosti `jmeno` a `body` (0) a z objektu `hracMetody` dědí metodu `skoruj(n)`.

? `const hrac = Object.create(hracMetody)` a potom nastav vlastnosti.

```start
const hracMetody = {
  skoruj(n) {
    this.body += n;
  },
};

function vytvorHrace(jmeno) {
  return { jmeno, body: 0 };
}
```
```reseni
const hracMetody = {
  skoruj(n) {
    this.body += n;
  },
};

function vytvorHrace(jmeno) {
  const hrac = Object.create(hracMetody);
  hrac.jmeno = jmeno;
  hrac.body = 0;
  return hrac;
}
```
```testy
// test: Každý hráč má vlastní body
const h1 = vytvorHrace("Eva"), h2 = vytvorHrace("Jan");
h1.skoruj(5);
eq([h1.body, h2.body, h1.jmeno], [5, 0, "Eva"]);
// test: Metoda je na prototypu
assert(Object.getPrototypeOf(vytvorHrace("X")) === hracMetody, "Prototyp má být hracMetody.");
assert(!Object.hasOwn(vytvorHrace("X"), "skoruj"));
```

!! Kde to je?

Napiš `kdeJe(objekt, klic)`, která vrátí `"vlastní"`, `"zděděná"` nebo `"chybí"`.

? `Object.hasOwn` kontroluje jen objekt samotný, operátor `in` i prototypy.

```start
function kdeJe(objekt, klic) {
  return "vlastní";
}
```
```reseni
function kdeJe(objekt, klic) {
  if (Object.hasOwn(objekt, klic)) return "vlastní";
  if (klic in objekt) return "zděděná";
  return "chybí";
}
```
```testy
// test: Vlastní vlastnost
eq(kdeJe({ a: undefined }, "a"), "vlastní");
// test: Zděděná vlastnost
eq(kdeJe([], "map"), "zděděná");
// test: Chybějící vlastnost
eq(kdeJe({}, "xyz"), "chybí");
```

?? Kde JavaScript hledá vlastnost, která na objektu není?
- Nikde
* Na jeho prototypu a dál v řetězu
- V globálních proměnných
= Když ji nenajde ani na konci řetězu, vrátí `undefined`.

?? Co se stane při zápisu vlastnosti, kterou má i prototyp?
* Vznikne vlastní vlastnost, prototyp se nezmění
- Změní se prototyp
- Nastane chyba
= Vlastní vlastnost pak tu na prototypu zastíní.

?? Jaká je výhoda metody na prototypu?
- Je tajná
* Existuje jen jednou pro všechny objekty
- Nepotřebuje `this`
= Tisíc objektů tak nenese tisíc kopií téže funkce.

=== javascript-26-třídy-class 16

Zápis `class` je pohodlnější způsob, jak vytvořit objekty se společnými metodami. Uvnitř používá prototypy z minulé lekce.

```javascript
class Ucet {
  #zustatek = 0;

  constructor(majitel) {
    this.majitel = majitel;
  }
  vloz(kc) {
    if (kc <= 0) throw new RangeError("Vklad musí být kladný");
    this.#zustatek += kc;
  }
  get zustatek() {
    return this.#zustatek;
  }
}

const u = new Ucet("Eva");
u.vloz(500);
console.log(u.majitel, u.zustatek);
```
```vystup
Eva 500
```

- `constructor` se zavolá při `new`
- `#` označí soukromou vlastnost. Zvenku je nedostupná a přístup k ní ohlásí chybu už při čtení kódu.
- `get` z metody udělá vlastnost

## Dědičnost

`extends` převezme vše z rodiče. V konstruktoru musíš nejdřív zavolat `super()`.

```javascript
class Tvar {
  constructor(nazev) {
    this.nazev = nazev;
  }
  obsah() {
    return 0;
  }
  popis() {
    return `${this.nazev}: ${this.obsah()}`;
  }
}

class Obdelnik extends Tvar {
  constructor(a, b) {
    super("obdélník");
    this.a = a;
    this.b = b;
  }
  obsah() {
    return this.a * this.b;
  }
}

const o = new Obdelnik(3, 4);
console.log(o.popis(), o instanceof Tvar);
```
```vystup
obdélník: 12 true
```

Metoda `popis` z rodiče zavolala přepsaný `obsah` potomka. Původní verzi zavoláš přes `super.obsah()`.

## Statické metody

Patří třídě, ne objektu. Často slouží jako jiný způsob vytvoření.

```javascript
class Teplota {
  constructor(c) {
    this.c = c;
  }
  static zFahrenheita(f) {
    return new Teplota(((f - 32) * 5) / 9);
  }
}
console.log(Teplota.zFahrenheita(212).c);
```
```vystup
100
```

> Třídu použij, když máš víc objektů s vnitřním stavem. Na pár funkcí stačí modul.

!! Zásobník

Napiš třídu `Zasobnik` se soukromým polem `#data`, metodami `vloz(x)` a `vyjmi()` a getterem `velikost`.

? `#data = [];` patří přímo do těla třídy.

```start
class Zasobnik {
}
```
```reseni
class Zasobnik {
  #data = [];

  vloz(x) {
    this.#data.push(x);
  }
  vyjmi() {
    return this.#data.pop();
  }
  get velikost() {
    return this.#data.length;
  }
}
```
```testy
// test: Poslední vložený jde ven první
const z1 = new Zasobnik(); z1.vloz("a"); z1.vloz("b");
eq([z1.vyjmi(), z1.velikost], ["b", 1]);
// test: Dva zásobníky jsou nezávislé
const z2 = new Zasobnik(); z2.vloz(1); eq(new Zasobnik().velikost, 0);
// test: Data jsou soukromá
eq(Object.keys(new Zasobnik()), []); assert(kod.includes("#data"));
```

!! Prémiový zákazník

Od třídy `Zakaznik` odvoď `Premiovy`. Má navíc `sleva` v procentech a jeho `cena(kc)` ji odečte od výsledku rodiče.

? V konstruktoru `super(jmeno)`. V metodě `super.cena(kc) * (1 - this.sleva / 100)`.

```start
class Zakaznik {
  constructor(jmeno) {
    this.jmeno = jmeno;
  }
  cena(kc) {
    return kc + 100;
  }
}
```
```reseni
class Zakaznik {
  constructor(jmeno) {
    this.jmeno = jmeno;
  }
  cena(kc) {
    return kc + 100;
  }
}

class Premiovy extends Zakaznik {
  constructor(jmeno, sleva) {
    super(jmeno);
    this.sleva = sleva;
  }
  cena(kc) {
    return super.cena(kc) * (1 - this.sleva / 100);
  }
}
```
```testy
// test: Dědí od zákazníka
const p1 = new Premiovy("Eva", 10); assert(p1 instanceof Zakaznik); eq(p1.jmeno, "Eva");
// test: Počítá se slevou z ceny s dopravou
eq(new Premiovy("Eva", 50).cena(900), 500);
// test: Volá metodu rodiče
assert(kod.includes("super.cena("));
```

?? Co dělá `#` před jménem vlastnosti?
- Je to komentář
* Udělá ji soukromou
- Udělá ji statickou
= Zvenku ji nejde přečíst ani změnit.

?? Co musí konstruktor potomka udělat před použitím `this`?
* Zavolat `super()`
- Nic
- Zavolat `new`
= Objekt připraví nejdřív rodič.

?? Jak zavoláš statickou metodu `vytvor` třídy `Auto`?
- `new Auto().vytvor()`
* `Auto.vytvor()`
- `Auto.prototype.vytvor()`
= Statické metody patří třídě samotné.

=== javascript-27-error-handling 15

Když se něco pokazí, JavaScript vyhodí chybu a program skončí. Pokud ji nezachytíš.

```javascript
try {
  JSON.parse("{rozbité");
  console.log("sem se nedostane");
} catch (chyba) {
  console.log(chyba.name);
} finally {
  console.log("proběhne vždy");
}
```
```vystup
SyntaxError
proběhne vždy
```

`finally` je na úklid: skrýt načítání, zavřít soubor.

## Vlastní chyba

Vyhoď ji přes `throw`, jakmile funkce dostane vstup, se kterým neumí pracovat. Vždy objekt `Error`, ne pouhý text, protože nese i místo vzniku.

```javascript
class ChybaVstupu extends Error {
  constructor(pole, zprava) {
    super(zprava);
    this.name = "ChybaVstupu";
    this.pole = pole;
  }
}

function nastavVek(vek) {
  if (!Number.isInteger(vek)) throw new ChybaVstupu("vek", "Věk musí být celé číslo");
  return vek;
}

try {
  nastavVek("patnáct");
} catch (e) {
  if (e instanceof ChybaVstupu) console.log(e.pole, "–", e.message);
  else throw e;
}
```
```vystup
vek – Věk musí být celé číslo
```

Zachyť jen to, co umíš vyřešit. Ostatní pošli dál přes `throw e`.

>! Prázdný `catch {}` je nejhorší možnost. Chyba zmizí a ty budeš hodiny hledat, proč něco nefunguje.

## Příčina

Když chybu balíš do srozumitelnější, původní přidej jako `cause`.

```javascript
function nactiNastaveni(text) {
  try {
    return JSON.parse(text);
  } catch (e) {
    throw new Error("Nastavení je poškozené", { cause: e });
  }
}
try {
  nactiNastaveni("x");
} catch (e) {
  console.log(e.message, "←", e.cause.name);
}
```
```vystup
Nastavení je poškozené ← SyntaxError
```

Vestavěné druhy: `TypeError` (špatný typ, čtení z `undefined`), `ReferenceError` (neznámé jméno), `RangeError` (hodnota mimo rozsah), `SyntaxError`.

!! Dělení s kontrolou

Napiš `vydel(a, b)`. Pro nečísla vyhodí `TypeError`, pro dělení nulou `RangeError`, jinak vrátí podíl. Funkce `zkus(a, b)` ji zavolá a při chybě vrátí její `name`.

? Nejdřív `typeof a !== "number"`, potom `b === 0`. V `zkus` použij `try … catch`.

```start
function vydel(a, b) {
  return a / b;
}

function zkus(a, b) {
  return vydel(a, b);
}
```
```reseni
function vydel(a, b) {
  if (typeof a !== "number" || typeof b !== "number") throw new TypeError("Čekám dvě čísla");
  if (b === 0) throw new RangeError("Nulou nejde dělit");
  return a / b;
}

function zkus(a, b) {
  try {
    return vydel(a, b);
  } catch (e) {
    return e.name;
  }
}
```
```testy
// test: Běžné dělení
eq(zkus(10, 4), 2.5);
// test: Dělení nulou
eq(zkus(1, 0), "RangeError");
// test: Špatný typ
eq(zkus("6", 2), "TypeError");
// test: `vydel` chybu opravdu vyhazuje
throws(() => vydel(1, 0));
```

!! Opakované pokusy

Napiš `opakuj(akce, pokusu)`. Zavolá `akce` a při chybě to zkusí znovu, celkem nejvýš `pokusu`krát. Vrátí první úspěšný výsledek, po posledním neúspěchu vyhodí poslední chybu.

? Smyčka s `try { return akce(); }`. V `catch` si chybu ulož a po smyčce ji vyhoď.

```start
function opakuj(akce, pokusu) {
  return akce();
}
```
```reseni
function opakuj(akce, pokusu) {
  let posledni;
  for (let i = 0; i < pokusu; i++) {
    try {
      return akce();
    } catch (e) {
      posledni = e;
    }
  }
  throw posledni;
}
```
```testy
// test: Uspěje na třetí pokus
let n1 = 0;
eq(opakuj(() => { if (++n1 < 3) throw new Error("ne"); return "ok"; }, 5), "ok");
eq(n1, 3, "Po úspěchu už nevolej.");
// test: Po vyčerpání pokusů vyhodí poslední chybu
let n2 = 0, zprava = "";
try { opakuj(() => { throw new Error("chyba " + ++n2); }, 3); } catch (e) { zprava = e.message; }
eq([n2, zprava], [3, "chyba 3"]);
```

?? Kdy proběhne `finally`?
- Jen po chybě
- Jen po úspěchu
* Vždy
= I když je uvnitř `try` příkaz `return`.

?? Co vyhazovat přes `throw`?
- Text
* Objekt `Error` nebo jeho potomka
- Číslo
= Jen objekt chyby si pamatuje, kde vznikl.

?? Co s chybou, kterou neumíš vyřešit?
- Zachytit a ignorovat
* Poslat dál
- Vypnout program
= Vyřešit ji může kód výš, který zná souvislosti.

=== javascript-28-promises-základy 16

Stažení dat trvá. JavaScript na něj nečeká a pokračuje dál, aby stránka nezamrzla. Výsledek, který teprve přijde, představuje objekt **Promise**, tedy příslib.

- **pending**: ještě se čeká
- **fulfilled**: hotovo, má hodnotu
- **rejected**: selhalo, má chybu

```javascript
const pocasi = new Promise((resolve) => {
  setTimeout(() => resolve("slunečno"), 50);
});
pocasi.then((hodnota) => console.log("Bude", hodnota));
console.log("Zatím pracuju dál");
```
```vystup
Zatím pracuju dál
Bude slunečno
```

Funkce v `then` se zavolá, až hodnota dorazí. Pořadí řádků proto neodpovídá pořadí v kódu.

## Řetězení

`then` vrací novou Promise s tím, co vrátí jeho funkce. Kroky jdou řadit za sebe.

```javascript
const pockej = (ms, hodnota) => new Promise((r) => setTimeout(() => r(hodnota), ms));

pockej(10, 5)
  .then((n) => n * 2)
  .then((n) => pockej(10, n + 1))
  .then((n) => console.log(n));
```
```vystup
11
```

Když vrátíš Promise, řetěz na ni počká.

>! Zapomenutý `return` uvnitř `then` je klasická chyba. Další krok pak dostane `undefined` a na nic nečeká.

## Chyby a úklid

Chyba kdekoli v řetězu přeskočí na nejbližší `catch`. `finally` proběhne vždy.

```javascript
Promise.reject(new Error("server neodpovídá"))
  .then(() => console.log("přeskočí se"))
  .catch((e) => console.log("Chyba:", e.message))
  .finally(() => console.log("schovej načítání"));
```
```vystup
Chyba: server neodpovídá
schovej načítání
```

Hotové hodnoty zabalíš přes `Promise.resolve(x)` a `Promise.reject(chyba)`.

!! Čekání

Napiš `pockej(ms)`, která vrátí Promise splněnou po zadané době hodnotou `"hotovo"`.

? `new Promise((resolve) => setTimeout(() => resolve("hotovo"), ms))`

```start
function pockej(ms) {
  return "hotovo";
}
```
```reseni
function pockej(ms) {
  return new Promise((resolve) => setTimeout(() => resolve("hotovo"), ms));
}
```
```testy
// test: Vrací Promise s hodnotou „hotovo“
const p1 = pockej(5); assert(p1 instanceof Promise, "Čekám Promise."); eq(await p1, "hotovo");
// test: Opravdu čeká
const t1 = performance.now(); await pockej(60); assert(performance.now() - t1 > 50, "Splnila se příliš brzy.");
```

!! Objednávka

Funkce `najdiUzivatele(id)` a `najdiObjednavky(uzivatel)` vracejí Promise. Napiš `pocetObjednavek(id)`, která je zřetězí a vrátí Promise s počtem. Když uživatel neexistuje, vrátí 0.

? `return najdiUzivatele(id).then(najdiObjednavky).then((o) => o.length).catch(() => 0)`

```start
const najdiUzivatele = (id) => (id === 1 ? Promise.resolve({ jmeno: "Eva" }) : Promise.reject(new Error("nenalezen")));
const najdiObjednavky = (uzivatel) => Promise.resolve(uzivatel.jmeno === "Eva" ? ["kniha", "pero"] : []);

function pocetObjednavek(id) {
}
```
```reseni
const najdiUzivatele = (id) => (id === 1 ? Promise.resolve({ jmeno: "Eva" }) : Promise.reject(new Error("nenalezen")));
const najdiObjednavky = (uzivatel) => Promise.resolve(uzivatel.jmeno === "Eva" ? ["kniha", "pero"] : []);

function pocetObjednavek(id) {
  return najdiUzivatele(id)
    .then((uzivatel) => najdiObjednavky(uzivatel))
    .then((objednavky) => objednavky.length)
    .catch(() => 0);
}
```
```testy
// test: Eva má dvě objednávky
eq(await pocetObjednavek(1), 2);
// test: Neznámý uživatel má nula
eq(await pocetObjednavek(99), 0);
```

?? Co je Promise?
* Objekt pro výsledek, který teprve přijde
- Druh smyčky
- Funkce, která zastaví program
= Program mezitím pokračuje dál.

?? Co dostane další `then`, když předchozí nic nevrátí?
- Předchozí hodnotu
* `undefined`
- Chybu
= Proto nezapomínej na `return`.

?? Kam se dostane chyba z prostředka řetězu?
- Do dalšího `then`
* Do nejbližšího následujícího `catch`
- Zmizí
= Kroky mezi tím se přeskočí.

=== javascript-29-promiseallrace 14

Tři nezávislá stahování po jednom trvají jako jejich součet. Spuštěná najednou trvají jako to nejdelší.

```javascript
const stahni = (co, ms) => new Promise((r) => setTimeout(() => r(co), ms));

const start = performance.now();
const [a, b, c] = await Promise.all([stahni("profil", 60), stahni("zprávy", 40), stahni("foto", 50)]);
console.log(a, b, c);
console.log("pod 120 ms:", performance.now() - start < 120);
```
```vystup
profil zprávy foto
pod 120 ms: true
```

Výsledky mají pořadí jako vstupy, ať doběhnou jakkoli.

## Čtyři způsoby čekání

- `Promise.all`: všechno se musí povést. První chyba shodí celek.
- `Promise.allSettled`: počká na všechny a řekne, jak dopadly.
- `Promise.race`: rozhodne první, kdo doběhne, i kdyby chybou.
- `Promise.any`: první **úspěšný**. Selže, jen když selžou všichni.

```javascript
const ok = Promise.resolve(1);
const zle = Promise.reject(new Error("výpadek"));

const vysledky = await Promise.allSettled([ok, zle]);
for (const v of vysledky) {
  console.log(v.status, v.value ?? v.reason.message);
}
```
```vystup
fulfilled 1
rejected výpadek
```

## Časový limit

`race` se hodí na omezení čekání.

```javascript
const pomaly = new Promise((r) => setTimeout(() => r("data"), 200));
const limit = new Promise((_, reject) => setTimeout(() => reject(new Error("vypršel čas")), 30));
try {
  console.log(await Promise.race([pomaly, limit]));
} catch (e) {
  console.log(e.message);
}
```
```vystup
vypršel čas
```

>! `race` poraženého nezruší, jen ignoruje jeho výsledek. Skutečné zrušení stahování umí `fetch` se signálem `AbortSignal.timeout(5000)`.

!! Vše najednou

Funkce `nacti(id)` vrátí Promise s textem. Napiš `nactiVse(ids)`, která načte všechna id **současně** a vrátí pole výsledků.

? Z pole id udělej přes `map` pole Promise a předej ho `Promise.all`.

```start
const nacti = (id) => new Promise((r) => setTimeout(() => r(`článek ${id}`), 40));

async function nactiVse(ids) {
  const vysledky = [];
  for (const id of ids) {
    vysledky.push(await nacti(id));
  }
  return vysledky;
}
```
```reseni
const nacti = (id) => new Promise((r) => setTimeout(() => r(`článek ${id}`), 40));

async function nactiVse(ids) {
  return Promise.all(ids.map((id) => nacti(id)));
}
```
```testy
// test: Výsledky ve správném pořadí
eq(await nactiVse([3, 1]), ["článek 3", "článek 1"]);
// test: Osm článků současně
const t1 = performance.now(); await nactiVse([1, 2, 3, 4, 5, 6, 7, 8]);
const d1 = performance.now() - t1; assert(d1 < 200, `Trvalo to ${Math.round(d1)} ms, načítají se po jednom.`);
```

!! Co se povedlo

Napiš `roztrid(sliby)`, která počká na všechny Promise a vrátí `{ uspesne: [hodnoty], chyby: [zprávy] }`.

? `Promise.allSettled` a pak dvakrát `filter` podle `status`: `"fulfilled"` a `"rejected"`.

```start
async function roztrid(sliby) {
  return { uspesne: await Promise.all(sliby), chyby: [] };
}
```
```reseni
async function roztrid(sliby) {
  const vysledky = await Promise.allSettled(sliby);
  return {
    uspesne: vysledky.filter((v) => v.status === "fulfilled").map((v) => v.value),
    chyby: vysledky.filter((v) => v.status === "rejected").map((v) => v.reason.message),
  };
}
```
```testy
// test: Roztřídí úspěchy a chyby
eq(await roztrid([Promise.resolve(1), Promise.reject(new Error("x")), Promise.resolve(3)]), { uspesne: [1, 3], chyby: ["x"] });
// test: Samé úspěchy
eq(await roztrid([Promise.resolve("a")]), { uspesne: ["a"], chyby: [] });
```

?? Co udělá `Promise.all`, když jedna Promise selže?
- Počká na ostatní a vrátí je
* Hned selže s tou chybou
- Chybu vynechá
= Jestli chceš i zbylé výsledky, použij `allSettled`.

?? Která metoda vrátí první úspěšný výsledek?
- `Promise.race`
* `Promise.any`
- `Promise.all`
= `race` skončí i první chybou.

?? V jakém pořadí jsou výsledky z `Promise.all`?
* Ve stejném jako vstupní pole
- Podle rychlosti
- Podle abecedy
= Rychlost jednotlivých Promise nehraje roli.

=== javascript-30-asyncawait 16

`async` a `await` jsou jiný zápis Promise. Kód se čte shora dolů jako obyčejný.

```javascript
const pockej = (ms, x) => new Promise((r) => setTimeout(() => r(x), ms));

async function main() {
  console.log("začínám");
  const jmeno = await pockej(20, "Eva");
  const body = await pockej(20, 87);
  return `${jmeno}: ${body}`;
}
main().then(console.log);
console.log("nečekám");
```
```vystup
začínám
nečekám
Eva: 87
```

- `async` funkce vždy vrací Promise, i když v ní napíšeš `return 5`
- `await` pozastaví **jen tuto funkci**, zbytek programu běží dál
- `await` smí stát jen v `async` funkci, nebo na nejvyšší úrovni modulu

## Chyby

Selhaná Promise se na `await` změní v obyčejnou chybu, takže funguje `try … catch`.

```javascript
const selze = () => Promise.reject(new Error("offline"));

async function nacti() {
  try {
    return await selze();
  } catch (e) {
    return `náhradní data (${e.message})`;
  }
}
console.log(await nacti());
```
```vystup
náhradní data (offline)
```

>! V `try` piš `return await`, ne jen `return`. Bez `await` by funkce skončila dřív a `catch` by chybu nezachytil.

## Po jednom, nebo naráz

Dvě čekání za sebou se sčítají. Nezávislé úlohy spusť společně:

```javascript nespoustet
// pomalé: 2 vteřiny
const uzivatel = await nactiUzivatele();
const novinky = await nactiNovinky();

// rychlé: 1 vteřina
const [uzivatel, novinky] = await Promise.all([nactiUzivatele(), nactiNovinky()]);
```

>! `forEach` na `await` nečeká. Na postupné zpracování použij `for...of`, na souběžné `Promise.all` s `map`.

!! Přepiš then na await

Přepiš `prihlas` na `async` funkci bez `then` a `catch`. Chování zůstane stejné.

? `const uzivatel = await over(jmeno);` obal do `try`, v `catch` vrať text s chybou.

```start
const over = (jmeno) => (jmeno ? Promise.resolve({ jmeno }) : Promise.reject(new Error("chybí jméno")));

function prihlas(jmeno) {
  return over(jmeno)
    .then((u) => `Vítej, ${u.jmeno}`)
    .catch((e) => `Nejde to: ${e.message}`);
}
```
```reseni
const over = (jmeno) => (jmeno ? Promise.resolve({ jmeno }) : Promise.reject(new Error("chybí jméno")));

async function prihlas(jmeno) {
  try {
    const u = await over(jmeno);
    return `Vítej, ${u.jmeno}`;
  } catch (e) {
    return `Nejde to: ${e.message}`;
  }
}
```
```testy
// test: Úspěšné přihlášení
eq(await prihlas("Evo"), "Vítej, Evo");
// test: Chyba
eq(await prihlas(""), "Nejde to: chybí jméno");
// test: Bez `then` a `.catch`
assert(!kod.includes(".then") && !kod.includes(".catch"), "Použij await a try/catch.");
```

!! Postupné ukládání

Napiš `ulozVse(polozky, uloz)`, která položky uloží **jednu po druhé** a vrátí pole výsledků. Další se smí začít ukládat, až předchozí skončí.

? Smyčka `for...of` s `await uloz(polozka)` uvnitř.

```start
async function ulozVse(polozky, uloz) {
  polozky.forEach(async (p) => {
    await uloz(p);
  });
}
```
```reseni
async function ulozVse(polozky, uloz) {
  const vysledky = [];
  for (const polozka of polozky) {
    vysledky.push(await uloz(polozka));
  }
  return vysledky;
}
```
```testy
// test: Vrátí všechny výsledky
eq(await ulozVse([1, 2, 3], async (x) => x * 10), [10, 20, 30]);
// test: Nikdy neběží dvě ukládání naráz
let bezi = 0, max = 0;
await ulozVse([1, 2, 3], async () => { bezi++; max = Math.max(max, bezi); await cekej(5); bezi--; });
eq([max, bezi], [1, 0]);
```

?? Co vrací `async` funkce s `return 5`?
- 5
* Promise s hodnotou 5
- `undefined`
= Hodnotu z ní dostaneš přes `await` nebo `then`.

?? Co `await` pozastaví?
- Celý program
* Jen funkci, ve které je
- Prohlížeč
= Ostatní kód i stránka běží dál.

?? Jak počkat na zpracování všech prvků pole naráz?
- `pole.forEach(async …)`
* `await Promise.all(pole.map(async …))`
- `await pole`
= `forEach` vrácené Promise zahodí.

=== javascript-31-fetch-api 16

`fetch()` pošle požadavek na server a vrátí Promise s odpovědí. Vyzkoušej si ho v konzoli na jakékoli stránce:

```javascript nespoustet
const res = await fetch("https://api.github.com/repos/nodejs/node");
if (!res.ok) throw new Error(`Server vrátil ${res.status}`);
const data = await res.json();
console.log(data.full_name, data.stargazers_count);
```

Čeká se dvakrát: nejdřív na odpověď, pak na její obsah.

>! `fetch` **neselže** při chybě 404 ani 500. Chybu vyhodí jen tehdy, když se spojení vůbec nepovede. Vždy ověř `res.ok`.

```javascript
const odpovedi = [Response.json({ jmeno: "Eva" }), new Response("nenalezeno", { status: 404 })];
for (const res of odpovedi) {
  console.log(res.status, res.ok, res.ok ? await res.json() : await res.text());
}
```
```vystup
200 true { jmeno: "Eva" }
404 false nenalezeno
```

## Odeslání dat

```javascript nespoustet
const res = await fetch("/api/ukoly", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: "Nákup", hotovo: false }),
  signal: AbortSignal.timeout(5000),
});
```

- `method`: `GET` čte, `POST` vytváří, `PUT` a `PATCH` mění, `DELETE` maže
- `body` musí být text, proto `JSON.stringify`
- `signal` požadavek po pěti vteřinách zruší

Parametry do adresy skládej přes `URLSearchParams`, postará se o diakritiku:

```javascript
console.log(`/hledej?${new URLSearchParams({ q: "žlutý kůň", strana: 2 })}`);
```
```vystup
/hledej?q=%C5%BElut%C3%BD+k%C5%AF%C5%88&strana=2
```

## CORS

Stránka smí číst odpovědi jen ze svého serveru. Cizí server musí hlavičkou `Access-Control-Allow-Origin` říct, že to dovoluje. Bez ní uvidíš v konzoli chybu CORS. V prohlížeči ji neobejdeš, pomůže jen úprava cizího serveru nebo dotaz přes tvůj vlastní.

> Tajné klíče k API do kódu stránky nepatří, přečte je každý návštěvník. Požadavek s klíčem musí poslat tvůj server.

!! Načti JSON

Napiš `nactiJson(url, stahni)`, kde `stahni` se chová jako `fetch`. Při úspěchu vrátí data, při chybovém stavu vyhodí `Error` se zprávou `Chyba 404` (se skutečným číslem).

? `const res = await stahni(url)`, pak kontrola `res.ok` a `return res.json()`.

```start
async function nactiJson(url, stahni = fetch) {
  const res = await stahni(url);
  return res.json();
}
```
```reseni
async function nactiJson(url, stahni = fetch) {
  const res = await stahni(url);
  if (!res.ok) {
    throw new Error(`Chyba ${res.status}`);
  }
  return res.json();
}
```
```testy
// test: Vrátí data
eq(await nactiJson("/a", async () => Response.json({ x: 1 })), { x: 1 });
// test: Předává adresu
let adresa1; await nactiJson("/zaci", async (u) => { adresa1 = u; return Response.json([]); }); eq(adresa1, "/zaci");
// test: Stav 404 vyhodí chybu
let zprava1 = "nic"; try { await nactiJson("/b", async () => Response.json({}, { status: 404 })); } catch (e) { zprava1 = e.message; }
eq(zprava1, "Chyba 404");
```

!! Odešli úkol

Napiš `vytvorUkol(text, stahni)`, která pošle `POST` na `/api/ukoly` s hlavičkou `Content-Type: application/json` a tělem `{ "text": … }`. Vrátí `true`, když server odpověděl úspěšně.

? Druhý argument je objekt s `method`, `headers` a `body`. Vrať `res.ok`.

```start
async function vytvorUkol(text, stahni = fetch) {
  const res = await stahni("/api/ukoly");
  return res.ok;
}
```
```reseni
async function vytvorUkol(text, stahni = fetch) {
  const res = await stahni("/api/ukoly", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  return res.ok;
}
```
```testy
// test: Metoda, adresa a tělo
let u1, o1; const vysl = await vytvorUkol("Nákup", async (u, o) => { u1 = u; o1 = o; return new Response(null, { status: 201 }); });
eq([u1, o1?.method, vysl], ["/api/ukoly", "POST", true]);
eq(JSON.parse(o1.body), { text: "Nákup" });
// test: Hlavička s typem obsahu
let o2; await vytvorUkol("x", async (_, o) => { o2 = o; return new Response(); });
eq(new Headers(o2?.headers).get("content-type"), "application/json");
// test: Chyba serveru vrátí false
eq(await vytvorUkol("x", async () => new Response("", { status: 500 })), false);
```

?? Co udělá `fetch` při odpovědi 404?
- Vyhodí chybu
* Vrátí odpověď s `ok: false`
- Zkusí to znovu
= Kontrolu stavu musíš napsat sám.

?? Proč je u odpovědi potřeba druhý `await`?
* Obsah se stahuje postupně a `res.json()` vrací Promise
- Kvůli CORS
- Není potřeba
= První `await` čeká jen na začátek odpovědi.

?? Co znamená chyba CORS?
- Server neexistuje
* Cizí server nedovolil tvé stránce číst odpověď
- Chybí `Content-Type`
= Povolení dává server hlavičkou, ne tvůj kód.

=== javascript-32-event-loop 16

JavaScript má jediné vlákno. V jednu chvíli dělá jednu věc. Jak tedy zvládne čekat na síť a přitom reagovat na kliknutí?

- **Zásobník volání**: funkce, která právě běží
- **Prostředí** (prohlížeč): hlídá časovače, síť a kliknutí mimo tvůj kód
- **Fronta úloh**: hotové události čekají, až na ně přijde řada
- **Event loop**: když je zásobník prázdný, vezme další úlohu z fronty

```javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");
```
```vystup
1
3
2
```

I nulový časovač čeká, až doběhne aktuální kód.

## Mikroúlohy

Promise mají vlastní frontu s předností. Event loop ji po každé úloze **celou vyprázdní** a teprve pak vezme další časovač nebo kliknutí.

```javascript
console.log("kód");
setTimeout(() => console.log("časovač"), 0);
Promise.resolve().then(() => console.log("promise"));
queueMicrotask(() => console.log("mikroúloha"));
console.log("konec kódu");
```
```vystup
kód
konec kódu
promise
mikroúloha
časovač
```

Pořadí je tedy vždy: aktuální kód, mikroúlohy, další úloha.

Kód za `await` je také mikroúloha:

```javascript
async function f() {
  console.log("A");
  await null;
  console.log("B");
}
f();
console.log("C");
```
```vystup
A
C
B
```

## Co z toho plyne

Dlouhý výpočet zablokuje všechno: kliknutí, animace i vykreslení. Rozděl ho na části a mezi nimi pusť ostatní, nebo ho přesuň do **Web Workeru**, který běží ve vlastním vlákně.

>! `setTimeout(f, 100)` neznamená „přesně za 100 ms“, ale „nejdřív za 100 ms, až bude volno“.

!! Pořadí

Uprav program tak, aby se vypsalo `první`, `druhý`, `třetí`, `čtvrtý`. Pořadí řádků v kódu neměň, změň jen, jak se volání naplánují.

? Okamžitě běží přímé volání, po něm mikroúloha (`queueMicrotask`), pak `setTimeout` s nulou a nakonec s delší dobou.

```start
console.log("čtvrtý");
console.log("třetí");
console.log("druhý");
console.log("první");
```
```reseni
setTimeout(() => console.log("čtvrtý"), 20);
setTimeout(() => console.log("třetí"), 0);
queueMicrotask(() => console.log("druhý"));
console.log("první");
```
```testy
// test: Výpis je ve správném pořadí
eq(logs, ["první", "druhý", "třetí", "čtvrtý"]);
// test: Pořadí řádků zůstalo
assert(kod.indexOf("čtvrtý") < kod.indexOf("třetí") && kod.indexOf("třetí") < kod.indexOf("druhý") && kod.indexOf("druhý") < kod.indexOf("první"), "Řádky nepřesouvej.");
```

!! Neblokující součet

Napiš `async` funkci `sectiPoCastech(pole, velikost)`, která čísla sečte, ale po každých `velikost` prvcích pustí ke slovu ostatní úlohy.

? Po každé části `await new Promise((r) => setTimeout(r, 0))`. Samotné `await null` nestačí, mikroúlohy časovače nepustí.

```start
async function sectiPoCastech(pole, velikost) {
  let soucet = 0;
  for (const n of pole) soucet += n;
  return soucet;
}
```
```reseni
async function sectiPoCastech(pole, velikost) {
  let soucet = 0;
  for (let i = 0; i < pole.length; i++) {
    soucet += pole[i];
    if ((i + 1) % velikost === 0) {
      await new Promise((r) => setTimeout(r, 0));
    }
  }
  return soucet;
}
```
```testy
// test: Součet sedí
eq(await sectiPoCastech([1, 2, 3, 4, 5], 2), 15);
// test: Mezi částmi proběhnou jiné úlohy
let tiku = 0; const id1 = setInterval(() => tiku++, 0);
await sectiPoCastech(Array(200).fill(1), 10); clearInterval(id1);
assert(tiku >= 2, `Jiné úlohy se dostaly ke slovu jen ${tiku}×.`);
```

?? Co se vypíše dřív?
- `setTimeout(f, 0)`
* `Promise.resolve().then(f)`
- Záleží na počítači
= Mikroúlohy mají přednost před časovači.

?? Kolik vláken má JavaScript na stránce?
* Jedno
- Jedno na každou funkci
- Podle počtu jader
= Další vlákno získáš jen přes Web Worker.

?? Co se děje při dlouhém výpočtu ve smyčce?
- Nic, běží na pozadí
* Stránka nereaguje, dokud neskončí
- Prohlížeč ho rozdělí
= Event loop se k dalším úlohám nedostane.

=== javascript-33-settimeoutinterval 13

`setTimeout` spustí funkci jednou po uplynutí doby, `setInterval` ji opakuje. Čas je v milisekundách.

```javascript
setTimeout(() => console.log("budík"), 50);

let n = 0;
const id = setInterval(() => {
  n++;
  console.log("tik", n);
  if (n === 3) clearInterval(id);
}, 10);
```
```vystup
tik 1
tik 2
tik 3
budík
```

Obě funkce vrátí identifikátor. `clearTimeout(id)` a `clearInterval(id)` naplánované volání zruší.

>! Interval, který nikdo nezastaví, běží, dokud je stránka otevřená. Vždy si ulož jeho `id`.

## Odpočet

Časovače se opožďují, na pozadí je prohlížeč zpomaluje i na jedno volání za vteřinu. Nepočítej proto tiky, ale porovnávej skutečný čas:

```javascript
const konec = Date.now() + 100;
const casovac = setInterval(() => {
  const zbyva = Math.max(0, konec - Date.now());
  if (zbyva === 0) {
    clearInterval(casovac);
    console.log("konec odpočtu");
  }
}, 10);
```
```vystup
konec odpočtu
```

## Animace

Na plynulý pohyb je `requestAnimationFrame`. Zavolá funkci těsně před překreslením obrazovky a na skryté stránce se zastaví.

```html
<div id="kulicka" style="width:24px;height:24px;border-radius:50%;background:seagreen"></div>
<script>
  const kulicka = document.querySelector("#kulicka");
  const start = performance.now();
  function snimek(cas) {
    const t = ((cas - start) / 2000) % 1;
    kulicka.style.transform = `translateX(${Math.sin(t * Math.PI) * 200}px)`;
    requestAnimationFrame(snimek);
  }
  requestAnimationFrame(snimek);
</script>
```

Pozici počítej z času, ne z počtu snímků. Jinak bude na rychlejším displeji pohyb rychlejší. Jednoduché přechody zvládne lépe samotné CSS.

!! Stopky

Napiš `vytvorStopky(ms)`. Vrátí objekt s metodami `start()`, `stop()` a `tiku()`. Po startu každých `ms` přičte jeden tik. Opakovaný `start` nesmí spustit druhý interval.

? Drž si `let id = null`. Ve `start` nejdřív ověř, že je prázdné, ve `stop` ho po zrušení zase vyprázdni.

```start
function vytvorStopky(ms) {
  let tiku = 0;
  return {
    start() {
      setInterval(() => tiku++, ms);
    },
    stop() {},
    tiku: () => tiku,
  };
}
```
```reseni
function vytvorStopky(ms) {
  let tiku = 0;
  let id = null;
  return {
    start() {
      if (id !== null) return;
      id = setInterval(() => tiku++, ms);
    },
    stop() {
      clearInterval(id);
      id = null;
    },
    tiku: () => tiku,
  };
}
```
```testy
// test: Po startu tikají
globalThis.s1 = vytvorStopky(10); s1.start(); await cekej(80); s1.stop();
globalThis.t1 = s1.tiku(); assert(t1 >= 2 && t1 <= 9, `Za 80 ms napočítaly ${t1} tiků.`);
// test: Po zastavení stojí
await cekej(50); eq(s1.tiku(), t1);
// test: Dvojí start nezrychlí a jeden stop stačí
const s2 = vytvorStopky(10); s2.start(); s2.start(); s2.stop(); const t2 = s2.tiku(); await cekej(50); eq(s2.tiku(), t2);
```

!! Zrušitelná akce

Napiš `naplanuj(akce, ms)`, která akci spustí po zadané době a vrátí funkci, kterou ji jde do té doby zrušit.

? `const id = setTimeout(akce, ms);` a vrať `() => clearTimeout(id)`.

```start
function naplanuj(akce, ms) {
  setTimeout(akce, ms);
}
```
```reseni
function naplanuj(akce, ms) {
  const id = setTimeout(akce, ms);
  return () => clearTimeout(id);
}
```
```testy
// test: Bez zrušení se provede
let a1 = 0; naplanuj(() => a1++, 5); await cekej(40); eq(a1, 1);
// test: Zrušená se neprovede
let a2 = 0; const zrus = naplanuj(() => a2++, 20); zrus(); await cekej(60); eq(a2, 0);
```

?? Jak zastavíš `setInterval`?
- `stop(id)`
* `clearInterval(id)`
- Sám po chvíli skončí
= Potřebuješ k tomu hodnotu, kterou `setInterval` vrátil.

?? Proč odpočet počítat ze skutečného času?
* Časovače se opožďují
- Je to kratší
- `Date.now()` je přesnější než milisekunda
= Na skryté stránce se navíc výrazně zpomalí.

?? Co použít na plynulou animaci?
- `setInterval(f, 1)`
* `requestAnimationFrame(f)`
- `while (true)`
= Drží krok s překreslováním obrazovky.

=== javascript-34-callbacks 14

**Callback** je funkce, kterou předáš jiné funkci, aby ji ve správnou chvíli zavolala. Používáš je celou dobu: `map`, `addEventListener`, `setTimeout`.

```javascript
function zpracuj(cisla, callback) {
  for (const c of cisla) callback(c);
}
zpracuj([1, 2, 3], (c) => console.log(c * c));
```
```vystup
1
4
9
```

**Synchronní** callback proběhne hned (`map`), **asynchronní** později (`setTimeout`).

## Chyba na prvním místě

Před nástupem Promise vracely asynchronní funkce výsledek takhle. V Node.js to najdeš dodnes:

```javascript
function nacti(id, callback) {
  setTimeout(() => {
    if (id < 0) callback(new Error("neplatné id"));
    else callback(null, { id, jmeno: "Eva" });
  }, 10);
}

nacti(1, (chyba, data) => console.log(chyba, data));
nacti(-1, (chyba, data) => console.log(chyba.message, data));
```
```vystup
null { id: 1, jmeno: "Eva" }
neplatné id undefined
```

První parametr je chyba nebo `null`, druhý výsledek.

## Callback hell

Několik kroků za sebou vytvoří pyramidu:

```javascript nespoustet
nactiUzivatele(1, (chyba, uzivatel) => {
  if (chyba) return ukazChybu(chyba);
  nactiObjednavky(uzivatel, (chyba, objednavky) => {
    if (chyba) return ukazChybu(chyba);
    nactiDetail(objednavky[0], (chyba, detail) => {
      if (chyba) return ukazChybu(chyba);
      ukaz(detail);
    });
  });
});
```

Chyby řešíš třikrát a pořadí se čte špatně. Totéž s `await`:

```javascript nespoustet
try {
  const uzivatel = await nactiUzivatele(1);
  const objednavky = await nactiObjednavky(uzivatel);
  ukaz(await nactiDetail(objednavky[0]));
} catch (chyba) {
  ukazChybu(chyba);
}
```

Starou funkci převedeš na novou obalením do Promise. V Node.js to umí `util.promisify`.

!! Vlastní filter

Napiš `vyber(pole, callback)`, která funguje jako `filter`. Callback dostane prvek a jeho index. Metodu `filter` nepoužívej.

? Projdi pole klasickým `for`. Prvek přidej, když `callback(pole[i], i)` vrátí pravdu.

```start
function vyber(pole, callback) {
  return pole;
}
```
```reseni
function vyber(pole, callback) {
  const vysledek = [];
  for (let i = 0; i < pole.length; i++) {
    if (callback(pole[i], i)) vysledek.push(pole[i]);
  }
  return vysledek;
}
```
```testy
// test: Vybere podle hodnoty
eq(vyber([1, 5, 10], (x) => x > 3), [5, 10]);
// test: Předává index
eq(vyber(["a", "b", "c"], (_, i) => i !== 1), ["a", "c"]);
// test: Bez hotové metody
assert(!kod.includes(".filter("));
```

!! Z callbacku na Promise

Napiš `slibuj(funkce)`. Dostane funkci, jejíž poslední parametr je callback `(chyba, vysledek)`, a vrátí verzi, která vrací Promise.

? `(...args) => new Promise((resolve, reject) => funkce(...args, (chyba, v) => …))`

```start
function slibuj(funkce) {
  return funkce;
}
```
```reseni
function slibuj(funkce) {
  return (...args) =>
    new Promise((resolve, reject) => {
      funkce(...args, (chyba, vysledek) => {
        if (chyba) reject(chyba);
        else resolve(vysledek);
      });
    });
}
```
```testy
// test: Výsledek přijde přes Promise
const secti1 = slibuj((a, b, cb) => setTimeout(() => cb(null, a + b), 5));
eq(await secti1(2, 3), 5);
// test: Chyba Promise zamítne
const zle1 = slibuj((cb) => cb(new Error("bum")));
let z1 = "nic"; try { await zle1(); } catch (e) { z1 = e.message; } eq(z1, "bum");
```

?? Co je callback?
* Funkce předaná jiné funkci, aby ji zavolala
- Funkce, která volá sama sebe
- Chybová hláška
= Zavolá se hned, nebo až něco nastane.

?? Co je první parametr callbacku v Node.js?
- Výsledek
* Chyba nebo `null`
- Číslo pokusu
= Nejdřív zkontroluj chybu, až pak čti výsledek.

?? Jak se zbavit callback hell?
- Přidat víc callbacků
* Převést funkce na Promise a použít `await`
- Zkrátit jména
= Kroky pak stojí pod sebou a chyby řeší jedno místo.
