@ Pokročilé nástroje jazyka

=== javascript-35-generátory 15

Generátor je funkce, která se umí pozastavit. Zapisuje se s hvězdičkou a hodnoty vydává slovem `yield`.

```javascript
function* odpocet(od) {
  while (od > 0) {
    yield od;
    od--;
  }
}
for (const n of odpocet(3)) console.log(n);
console.log([...odpocet(5)]);
```
```vystup
3
2
1
[ 5, 4, 3, 2, 1 ]
```

## Krok za krokem

Zavolání generátoru nic nespustí, jen vytvoří objekt. Kód běží až po `next()` a vždy jen k dalšímu `yield`.

```javascript
function* kroky() {
  console.log("  začátek");
  yield "A";
  console.log("  mezi");
  yield "B";
}
const g = kroky();
console.log(g.next());
console.log(g.next());
console.log(g.next());
```
```vystup
  začátek
{ value: "A", done: false }
  mezi
{ value: "B", done: false }
{ value: undefined, done: true }
```

## Nekonečné řady

Hodnoty vznikají na požádání, takže řada nemusí mít konec.

```javascript
function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}
function* prvnich(n, zdroj) {
  if (n <= 0) return;
  for (const x of zdroj) {
    yield x;
    if (--n === 0) return;
  }
}
console.log([...prvnich(10, fibonacci())]);
```
```vystup
[ 0, 1, 1, 2, 3, 5, 8, 13, 21, 34 ]
```

>! `[...fibonacci()]` by nikdy neskončilo. Nekonečný generátor vždy omez.

## Iterovatelné objekty

Smyčka `for...of` funguje na každý objekt s metodou `[Symbol.iterator]`. Generátor je nejkratší způsob, jak ji napsat.

```javascript
const rozsah = {
  od: 1,
  do: 4,
  *[Symbol.iterator]() {
    for (let i = this.od; i <= this.do; i++) yield i;
  },
};
console.log([...rozsah], Math.max(...rozsah));
```
```vystup
[ 1, 2, 3, 4 ] 4
```

!! Rozsah

Napiš generátor `rozsah(od, po, krok = 1)`, který vydá čísla od `od` po `po` bez horní meze.

? Obyčejná smyčka `for` a uvnitř `yield i`.

```start
function rozsah(od, po, krok = 1) {
  return [od, po];
}
```
```reseni
function* rozsah(od, po, krok = 1) {
  for (let i = od; i < po; i += krok) {
    yield i;
  }
}
```
```testy
// test: Jednoduchý rozsah
eq([...rozsah(0, 4)], [0, 1, 2, 3]);
// test: S krokem
eq([...rozsah(1, 10, 3)], [1, 4, 7]);
// test: Je to generátor
eq(typeof rozsah(0, 1).next, "function");
```

!! Po stránkách

Napiš generátor `poStrankach(pole, velikost)`, který vydává kusy pole o dané velikosti. Poslední může být kratší.

? `pole.slice(i, i + velikost)` pro `i` rostoucí o `velikost`.

```start
function* poStrankach(pole, velikost) {
  yield pole;
}
```
```reseni
function* poStrankach(pole, velikost) {
  for (let i = 0; i < pole.length; i += velikost) {
    yield pole.slice(i, i + velikost);
  }
}
```
```testy
// test: Pět prvků po dvou
eq([...poStrankach([1, 2, 3, 4, 5], 2)], [[1, 2], [3, 4], [5]]);
// test: Prázdné pole nevydá nic
eq([...poStrankach([], 3)], []);
```

?? Co se stane při zavolání generátoru?
- Proběhne celý
* Vznikne objekt, kód zatím neběží
- Vrátí první hodnotu
= Rozběhne ho až `next()` nebo smyčka.

?? Co vrátí `next()` po poslední hodnotě?
* `{ value: undefined, done: true }`
- `null`
- Chybu
= Podle `done` smyčka pozná konec.

?? V čem je generátor lepší než pole?
- Jde řadit
* Hodnoty počítá až na požádání
- Je vždy rychlejší
= Neuloží do paměti celou řadu, ta může být i nekonečná.

=== javascript-36-map-a-set 13

**Map** ukládá dvojice klíč a hodnota. Na rozdíl od objektu může být klíčem cokoli a ví, kolik má prvků.

```javascript
const sklad = new Map([["pero", 20]]);
sklad.set("guma", 5).set("pero", 18);
console.log(sklad.get("pero"), sklad.has("sešit"), sklad.size);
for (const [vec, kusu] of sklad) console.log(vec, kusu);
sklad.delete("guma");
console.log(sklad);
```
```vystup
18 false 2
pero 18
guma 5
Map(1) { "pero" => 18 }
```

## Map, nebo objekt?

- Záznam s pevnými vlastnostmi (jméno, věk): **objekt**
- Slovník, kde klíče přibývají a mizí: **Map**

Objekt má navíc zděděné vlastnosti a klíče převádí na texty:

```javascript
const o = {};
o[1] = "číslo";
o["1"] = "text";
const m = new Map([[1, "číslo"], ["1", "text"]]);
console.log(Object.keys(o).length, m.size);
console.log("toString" in {}, new Map().has("toString"));
```
```vystup
1 2
true false
```

## Set

Množina drží každou hodnotu jen jednou a `has` je rychlé i na velkých datech.

```javascript
const znamky = [1, 2, 1, 3, 2];
console.log([...new Set(znamky)]);

const hraje = new Set(["Eva", "Jan"]);
const zpiva = new Set(["Jan", "Iva"]);
console.log([...hraje.intersection(zpiva)], [...hraje.union(zpiva)], [...hraje.difference(zpiva)]);
```
```vystup
[ 1, 2, 3 ]
[ "Jan" ] [ "Eva", "Jan", "Iva" ] [ "Eva" ]
```

>! Objekty se porovnávají podle totožnosti. `new Set([{ a: 1 }, { a: 1 }])` má dva prvky.

## Seskupení

`Map.groupBy` roztřídí pole podle klíče:

```javascript
const lide = [{ j: "Eva", t: "A" }, { j: "Jan", t: "B" }, { j: "Iva", t: "A" }];
const tridy = Map.groupBy(lide, (x) => x.t);
console.log(tridy.get("A").map((x) => x.j));
```
```vystup
[ "Eva", "Iva" ]
```

!! Četnost písmen

Napiš `cetnost(text)`, která vrátí `Map` se znaky a počty, bez mezer. Pořadí podle prvního výskytu.

? `m.set(z, (m.get(z) ?? 0) + 1)`

```start
function cetnost(text) {
  return new Map();
}
```
```reseni
function cetnost(text) {
  const m = new Map();
  for (const z of text) {
    if (z === " ") continue;
    m.set(z, (m.get(z) ?? 0) + 1);
  }
  return m;
}
```
```testy
// test: Spočítá písmena
eq(cetnost("ana a"), new Map([["a", 3], ["n", 1]]));
// test: Vrací Map
assert(cetnost("") instanceof Map); eq(cetnost("").size, 0);
```

!! Bez duplicit

Napiš `unikatni(lide)`, která z pole objektů vyřadí ty s už použitým `email`. Na velikosti písmen v e-mailu nezáleží a zůstává první výskyt.

? Drž `Set` už viděných e-mailů v malých písmenech.

```start
function unikatni(lide) {
  return [...new Set(lide)];
}
```
```reseni
function unikatni(lide) {
  const videne = new Set();
  return lide.filter((c) => {
    const email = c.email.toLowerCase();
    if (videne.has(email)) return false;
    videne.add(email);
    return true;
  });
}
```
```testy
// test: Vyřadí duplicitu a nechá první
eq(unikatni([{ email: "a@x.cz", n: 1 }, { email: "A@x.cz", n: 2 }, { email: "b@x.cz", n: 3 }]).map((x) => x.n), [1, 3]);
// test: Bez duplicit se nic neztratí
eq(unikatni([{ email: "a" }, { email: "b" }]).length, 2);
```

?? Co může být klíčem v `Map`?
- Jen text
- Text a číslo
* Cokoli, i objekt
= Obyčejný objekt převádí klíče na texty.

?? Jak nejkratším zápisem odstranit duplicity z pole čísel?
* `[...new Set(pole)]`
- `pole.unique()`
- `new Map(pole)`
= Set každou hodnotu uloží jen jednou.

?? Jak zjistíš počet prvků v `Map`?
- `m.length`
* `m.size`
- `m.count()`
= `length` mají pole a texty.

=== javascript-37-weakmapweakset 13

JavaScript paměť uklízí sám. **Garbage collector** odstraní objekt, na který už nevede žádný odkaz.

Obyčejná `Map` ale odkaz drží. Když si do ní uložíš údaje k objektu a objekt jinde zahodíš, v Map zůstane navždy. To je únik paměti.

`WeakMap` drží klíče **slabě**: uklízení nebrání. Jakmile objekt zmizí, zmizí i záznam.

```javascript
const navstevy = new WeakMap();

function zaznamenej(uzivatel) {
  navstevy.set(uzivatel, (navstevy.get(uzivatel) ?? 0) + 1);
}
const eva = { jmeno: "Eva" };
zaznamenej(eva);
zaznamenej(eva);
console.log(navstevy.get(eva), eva);
```
```vystup
2 { jmeno: "Eva" }
```

Údaj je k objektu připojený zvenku a objekt sám se nezměnil.

## Omezení

- Klíčem může být jen objekt (nebo neregistrovaný symbol), ne text ani číslo.
- Nejde procházet a nemá `size`. Co je zrovna uklizené, určuje prohlížeč.

```javascript
try {
  new WeakMap().set("text", 1);
} catch (e) {
  console.log(e.name);
}
console.log(new WeakMap().size, typeof new WeakMap().forEach);
```
```vystup
TypeError
undefined undefined
```

## K čemu to je

- paměť výsledků vázaných na objekt
- údaje k prvkům stránky, které mohou zmizet
- soukromá data, než přišly vlastnosti s `#`

`WeakSet` si jen pamatuje, že objekt „tam je“. Hodí se jako značka „už zpracováno“:

```javascript
const zpracovane = new WeakSet();
function zpracuj(o) {
  if (zpracovane.has(o)) return "už bylo";
  zpracovane.add(o);
  return "zpracováno";
}
const objednavka = {};
console.log(zpracuj(objednavka), "/", zpracuj(objednavka));
```
```vystup
zpracováno / už bylo
```

> V běžném kódu tyhle struktury potřebuješ málokdy. Hledej je, až budeš ukládat něco **k objektům, které nevlastníš**.

!! Paměť podle objektu

Napiš `sPameti(vypocet)`. Vrátí funkci, která pro stejný objekt výpočet provede jen jednou. Paměť nesmí bránit úklidu objektů.

? `const pamet = new WeakMap()` v closure. Přítomnost ověř přes `has`, ne podle hodnoty.

```start
function sPameti(vypocet) {
  return vypocet;
}
```
```reseni
function sPameti(vypocet) {
  const pamet = new WeakMap();
  return (objekt) => {
    if (!pamet.has(objekt)) {
      pamet.set(objekt, vypocet(objekt));
    }
    return pamet.get(objekt);
  };
}
```
```testy
// test: Druhé volání už nepočítá
globalThis.n1 = 0; globalThis.f1 = sPameti((o) => { n1++; return o.a * 2; }); const o1 = { a: 4 };
eq([f1(o1), f1(o1), n1], [8, 8, 1]);
// test: Jiný objekt se počítá zvlášť
eq(f1({ a: 4 }), 8); eq(n1, 2);
// test: Zapamatuje si i undefined
let n2 = 0; const f2 = sPameti(() => { n2++; }); const o2 = {}; f2(o2); f2(o2); eq(n2, 1);
// test: Používá WeakMap
assert(kod.includes("WeakMap"));
```

!! Cyklus v datech

Napiš `maCyklus(objekt)`, která zjistí, jestli objekt někde uvnitř odkazuje sám na sebe nebo na svého předka. Stejný objekt na dvou místech vedle sebe cyklus není.

? Rekurze s `WeakSet` předků: před sestupem `add`, po návratu `delete`.

```start
function maCyklus(objekt) {
  return false;
}
```
```reseni
function maCyklus(objekt, predci = new WeakSet()) {
  if (objekt === null || typeof objekt !== "object") return false;
  if (predci.has(objekt)) return true;
  predci.add(objekt);
  for (const hodnota of Object.values(objekt)) {
    if (maCyklus(hodnota, predci)) return true;
  }
  predci.delete(objekt);
  return false;
}
```
```testy
// test: Pozná odkaz sám na sebe
const c1 = { a: {} }; c1.a.zpet = c1; eq(maCyklus(c1), true);
// test: Běžná data cyklus nemají
eq(maCyklus({ a: [1, { b: null }] }), false);
// test: Sdílený objekt není cyklus
const s1 = { x: 1 }; eq(maCyklus({ a: s1, b: s1 }), false);
```

?? Co je zvláštní na klíčích `WeakMap`?
- Musí být krátké
* Nebrání uklizení objektu z paměti
- Nejdou smazat
= Proto z ní záznamy samy mizí.

?? Proč `WeakMap` nejde procházet?
* Obsah se může kdykoli změnit úklidem paměti
- Je příliš velká
- Je zastaralá
= Výsledek by závisel na tom, kdy naposled běžel garbage collector.

?? Co může být klíčem ve `WeakMap`?
- Text
- Číslo
* Objekt
= Jen u objektů má smysl mluvit o uklizení.

=== javascript-38-proxy-objekt 16

`Proxy` obalí objekt a zachytí práci s ním: čtení, zápis, mazání. Můžeš tak přidat kontrolu, záznam nebo výchozí hodnoty, aniž bys objekt změnil.

```javascript
const osoba = { jmeno: "Eva" };
const hlidana = new Proxy(osoba, {
  get(cil, klic) {
    console.log("čtu", klic);
    return cil[klic];
  },
  set(cil, klic, hodnota) {
    console.log("zapisuju", klic);
    cil[klic] = hodnota;
    return true;
  },
});
hlidana.vek = 16;
console.log(hlidana.jmeno, osoba.vek);
```
```vystup
zapisuju vek
čtu jmeno
Eva 16
```

Druhému argumentu se říká handler a jeho metodám **pasti** (traps). Nejčastější:

- `get(cil, klic)` čtení
- `set(cil, klic, hodnota)` zápis, musí vrátit `true`
- `has` operátor `in`, `deleteProperty` mazání
- `apply` zavolání funkce

Co nezachytíš, projde beze změny.

## Výchozí hodnoty

```javascript
const pocty = new Proxy({}, {
  get: (cil, klic) => (klic in cil ? cil[klic] : 0),
});
for (const z of "banán") pocty[z]++;
console.log(pocty.b, pocty.n, pocty.x);
```
```vystup
1 2 0
```

## Kde to potkáš

Na Proxy stojí reaktivita ve Vue: rámec pozná, že se data změnila, a překreslí stránku. Podobně fungují knihovny na falešné objekty v testech.

>! Proxy zpomaluje každý přístup a mate při ladění, protože obyčejně vypadající řádek spustí skrytý kód. Na kontrolu jedné vlastnosti stačí setter.

!! Kontrola zápisu

Napiš `sKontrolou(objekt)`. Vrátí Proxy, která do vlastnosti `vek` dovolí zapsat jen celé číslo od 0 do 150, jinak vyhodí `RangeError`. Ostatní vlastnosti jdou měnit volně.

? V pasti `set` ověř `klic === "vek"`. Na konci hodnotu ulož a vrať `true`.

```start
function sKontrolou(objekt) {
  return new Proxy(objekt, {});
}
```
```reseni
function sKontrolou(objekt) {
  return new Proxy(objekt, {
    set(cil, klic, hodnota) {
      if (klic === "vek" && (!Number.isInteger(hodnota) || hodnota < 0 || hodnota > 150)) {
        throw new RangeError("Neplatný věk");
      }
      cil[klic] = hodnota;
      return true;
    },
  });
}
```
```testy
// test: Platný věk se uloží
const p1 = sKontrolou({}); p1.vek = 15; eq(p1.vek, 15);
// test: Neplatný věk odmítne a hodnotu nezmění
const p2 = sKontrolou({ vek: 10 });
throws(() => { p2.vek = -1; }); throws(() => { p2.vek = "20"; }); eq(p2.vek, 10);
// test: Ostatní vlastnosti jsou volné
const p3 = sKontrolou({}); p3.jmeno = "Eva"; eq(p3.jmeno, "Eva");
```

!! Záporné indexy

Napiš `sKoncem(pole)`. Vrátí Proxy, ve které `p[-1]` je poslední prvek, `p[-2]` předposlední. Běžné indexy, `length` i metody fungují dál.

? Klíč přichází jako text (nebo symbol). `typeof klic === "string"` a pak `Number(klic) < 0`.

```start
function sKoncem(pole) {
  return pole;
}
```
```reseni
function sKoncem(pole) {
  return new Proxy(pole, {
    get(cil, klic) {
      if (typeof klic === "string" && Number(klic) < 0) {
        return cil[cil.length + Number(klic)];
      }
      return cil[klic];
    },
  });
}
```
```testy
// test: Záporné indexy
globalThis.q1 = sKoncem([10, 20, 30]); eq([q1[-1], q1[-3]], [30, 10]);
// test: Běžné indexy a délka
eq([q1[0], q1.length], [10, 3]);
// test: Metody a smyčky fungují
eq([...q1], [10, 20, 30]); eq(q1.map((x) => x / 10), [1, 2, 3]);
```

?? Co je past (trap)?
* Metoda handleru, která zachytí operaci s objektem
- Chyba v programu
- Soukromá vlastnost
= Například `get` se zavolá při čtení vlastnosti.

?? Co musí vrátit past `set`?
- Uloženou hodnotu
* `true`
- Nic
= Jinak zápis ve striktním režimu skončí chybou `TypeError`.

?? Kdy je lepší obyčejný setter?
- Nikdy
* Když hlídáš jednu známou vlastnost
- Když je vlastností víc
= Je rychlejší a na první pohled čitelný.

=== javascript-39-reflect-api 14

`Reflect` je sada funkcí, které dělají totéž co operátory jazyka: čtou, zapisují, mažou. Jako funkce se dají předávat a místo chyby často vrací `true` nebo `false`.

```javascript
const auto = { znacka: "Škoda" };
console.log(Reflect.get(auto, "znacka"));
console.log(Reflect.set(auto, "rok", 2027), auto);
console.log(Reflect.has(auto, "rok"), Reflect.deleteProperty(auto, "rok"));
console.log(Reflect.ownKeys(auto));
```
```vystup
Škoda
true { znacka: "Škoda", rok: 2027 }
true true
[ "znacka" ]
```

## Úspěch místo výjimky

```javascript
const zamceny = Object.freeze({ a: 1 });
console.log(Reflect.set(zamceny, "a", 2));
console.log(Reflect.deleteProperty(zamceny, "a"), zamceny);
```
```vystup
false
false { a: 1 }
```

## Spolupráce s Proxy

Každá past má v `Reflect` funkci stejného jména a se stejnými parametry. Uvnitř pasti tak výchozí chování zavoláš přesně:

```javascript
const zaznam = [];
const p = new Proxy({ x: 1, get dvojnasobek() { return this.x * 2; } }, {
  get(cil, klic, prijemce) {
    zaznam.push(klic);
    return Reflect.get(cil, klic, prijemce);
  },
});
console.log(p.dvojnasobek, zaznam);
```
```vystup
2 [ "dvojnasobek", "x" ]
```

Třetí parametr zajistí, že `this` v getteru je Proxy, ne původní objekt. Proto se zaznamenalo i čtení `x`. S `cil[klic]` by uniklo.

## Volání a vytváření

`Reflect.apply(funkce, thisHodnota, argumenty)` zavolá funkci s polem argumentů. `Reflect.construct(Trida, argumenty)` odpovídá zápisu `new Trida(...argumenty)`.

`Reflect.ownKeys` vrátí i symboly a skryté vlastnosti, které `Object.keys` vynechá.

!! Jen pro čtení

Napiš `jenCteni(objekt)`, Proxy, která každý zápis i mazání odmítne chybou `TypeError`. Čtení nech na `Reflect.get`.

? Pasti `set` a `deleteProperty` jen vyhodí chybu.

```start
function jenCteni(objekt) {
  return objekt;
}
```
```reseni
function jenCteni(objekt) {
  const odmitni = () => {
    throw new TypeError("Objekt je jen pro čtení");
  };
  return new Proxy(objekt, {
    get: (cil, klic, prijemce) => Reflect.get(cil, klic, prijemce),
    set: odmitni,
    deleteProperty: odmitni,
  });
}
```
```testy
// test: Čtení funguje
eq(jenCteni({ a: 1 }).a, 1);
// test: Zápis i mazání odmítne
const r1 = { a: 1 }, r2 = jenCteni(r1);
throws(() => { r2.a = 2; }); throws(() => { delete r2.a; }); eq(r1, { a: 1 });
```

!! Bezpečné uložení

Napiš `zkusNastavit(objekt, zmeny)`. Zkusí zapsat všechny vlastnosti ze `zmeny` a vrátí pole klíčů, které se zapsat **nepovedlo**.

? `Reflect.set` vrací `false`, když se zápis nepovedl. Použij ho ve `filter` nad `Object.keys(zmeny)`.

```start
function zkusNastavit(objekt, zmeny) {
  Object.assign(objekt, zmeny);
  return [];
}
```
```reseni
function zkusNastavit(objekt, zmeny) {
  return Object.keys(zmeny).filter((klic) => !Reflect.set(objekt, klic, zmeny[klic]));
}
```
```testy
// test: Vše se povede
const s1 = {}; eq(zkusNastavit(s1, { a: 1, b: 2 }), []); eq(s1, { a: 1, b: 2 });
// test: Zamčenou vlastnost ohlásí a ostatní zapíše
const s2 = Object.defineProperty({}, "id", { value: 1, writable: false, enumerable: true });
eq(zkusNastavit(s2, { id: 9, jmeno: "Eva" }), ["id"]); eq(s2.jmeno, "Eva"); eq(s2.id, 1);
```

?? Co vrátí `Reflect.set` u zmrazeného objektu?
- Vyhodí chybu
* `false`
- Novou hodnotu
= Neúspěch tak zjistíš bez `try … catch`.

?? Proč v pasti `get` použít `Reflect.get(cil, klic, prijemce)`?
* Gettery dostanou správné `this`
- Je to kratší
- `cil[klic]` nefunguje
= Rozdíl se projeví u getterů a dědičnosti.

?? Co navíc vrací `Reflect.ownKeys` oproti `Object.keys`?
- Hodnoty
* Symboly a neviditelné vlastnosti
- Vlastnosti prototypu
= `Object.keys` ukáže jen běžné textové klíče.

=== javascript-40-regular-expressions 18

Regulární výraz popisuje tvar textu. Zapisuje se mezi lomítka, za nimi mohou být přepínače.

```javascript
const text = "Schůzka 15. 3. v 9:30 a 7. 11. ve 14:05";
console.log(/\d+:\d+/.test(text));
console.log(text.match(/\d{1,2}:\d{2}/g));
console.log("Ahoj ahoj".replace(/ahoj/gi, "čau"));
```
```vystup
true
[ "9:30", "14:05" ]
čau čau
```

- `\d` číslice, `\w` písmeno bez diakritiky, číslice nebo `_`, `\s` mezera
- `.` jakýkoli znak, `[abc]` jeden z nich, `[^abc]` jiný
- `+` 1 a víc, `*` 0 a víc, `?` nejvýš 1, `{2,4}` rozsah
- `^` začátek, `$` konec, `|` nebo
- přepínače: `g` všechny výskyty, `i` bez ohledu na velikost písmen, `u` plná podpora Unicode

>! Při ověřování vstupu nezapomeň na `^` a `$`. Bez nich stačí, aby vzoru vyhověl kousek textu.

České písmeno zachytí `\p{L}` s přepínačem `u`:

```javascript
console.log("Žlutý kůň".match(/\w+/g));
console.log("Žlutý kůň".match(/\p{L}+/gu));
```
```vystup
[ "lut", "k" ]
[ "Žlutý", "kůň" ]
```

## Skupiny

Závorky si zapamatují část shody. S `?<jmeno>` ji pojmenuješ.

```javascript
const m = "2027-09-15".match(/^(?<rok>\d{4})-(?<mesic>\d{2})-(?<den>\d{2})$/);
console.log(m[1], m.groups.mesic, m.groups.den);

for (const x of "a=1;b=2".matchAll(/(\w)=(\d)/g)) console.log(x[1], x[2]);
```
```vystup
2027 09 15
a 1
b 2
```

V `replace` se na skupiny odkážeš, nebo dáš funkci:

```javascript
console.log("Malá Eva".replace(/(\p{L}+) (\p{L}+)/u, "$2 $1"));
console.log("cena 100 a 250".replace(/\d+/g, (n) => n * 2));
```
```vystup
Eva Malá
cena 200 a 500
```

## Hladové opakování

`+` a `*` berou co nejvíc. S otazníkem naopak co nejmíň: `/<.+?>/`.

> Složité vzory skládej postupně a zkoušej na regex101.com. E-mail ověř jen zhruba, skutečnou správnost potvrdí až odeslaná zpráva.

!! Platné PSČ

Napiš `jePsc(text)`. Platí pět číslic, po třetí může být jedna mezera, a první číslice je 1 až 7.

? Vzor začíná `^[1-7]\d{2}`, volitelná mezera je ` ?`, nakonec `\d{2}$`.

```start
function jePsc(text) {
  return /\d{5}/.test(text);
}
```
```reseni
function jePsc(text) {
  return /^[1-7]\d{2} ?\d{2}$/.test(text);
}
```
```testy
// test: Platná PSČ
eq([jePsc("60200"), jePsc("110 00")], [true, true]);
// test: Neplatná PSČ
for (const x of ["6020", "602000", "602  00", "00100", "x60200", "60 200"]) eq(jePsc(x), false, `${x}:`);
```

!! Česká data

Napiš `naIso(text)`, která v textu všechna data tvaru `5. 3. 2027` nebo `05.03.2027` převede na `2027-03-05`.

? Tři skupiny a mezi nimi `\. ?`. V `replace` použij funkci a `padStart(2, "0")`.

```start
function naIso(text) {
  return text;
}
```
```reseni
function naIso(text) {
  return text.replace(
    /(\d{1,2})\. ?(\d{1,2})\. ?(\d{4})/g,
    (_, den, mesic, rok) => `${rok}-${mesic.padStart(2, "0")}-${den.padStart(2, "0")}`
  );
}
```
```testy
// test: Datum s mezerami
eq(naIso("Zkouška 5. 3. 2027."), "Zkouška 2027-03-05.");
// test: Datum bez mezer
eq(naIso("05.03.2027"), "2027-03-05");
// test: Víc dat v textu
eq(naIso("od 1. 9. 2027 do 30. 6. 2028"), "od 2027-09-01 do 2028-06-30");
```

?? Co dělá přepínač `g`?
* Najde všechny výskyty, ne jen první
- Ignoruje velikost písmen
- Zrychlí hledání
= Velikost písmen ignoruje `i`.

?? Proč při ověřování použít `^` a `$`?
- Jsou povinné
* Aby vzoru musel odpovídat celý text
- Kvůli diakritice
= Jinak by prošlo i `abc60200xyz`.

?? Jak zachytit české písmeno?
- `\w`
- `[a-z]`
* `\p{L}` s přepínačem `u`
= `\w` zná jen písmena bez diakritiky.

=== javascript-41-functional-js 16

Funkcionální styl skládá program z malých funkcí, které data nemění, ale vyrábějí nová.

## Čisté funkce

Čistá funkce pro stejný vstup vrátí vždy stejný výstup a nemění nic kolem sebe.

```javascript
let sazba = 21;
const necista = (cena) => cena * (1 + sazba / 100);
const cista = (cena, sazbaDph) => cena * (1 + sazbaDph / 100);
console.log(necista(100));
sazba = 0;
console.log(necista(100), cista(100, 21));
```
```vystup
121
100 121
```

Čistou funkci otestuješ jedním řádkem a nepřekvapí tě. Zápis na stránku, síť nebo náhoda čisté být nemohou, proto je drž na okraji programu.

## Neměnná data

Místo úpravy vrať kopii.

```javascript
const kosik = [{ id: 1, kusu: 1 }, { id: 2, kusu: 1 }];
const novy = kosik.map((p) => (p.id === 2 ? { ...p, kusu: p.kusu + 1 } : p));
console.log(novy[1].kusu, kosik[1].kusu, novy[0] === kosik[0]);
console.log([3, 1].toSorted(), [1, 2, 3].with(1, 9), [1, 2, 3].toSpliced(0, 1));
```
```vystup
2 1 true
[ 1, 3 ] [ 1, 9, 3 ] [ 2, 3 ]
```

## Currying

Funkce s více parametry se rozdělí na řadu funkcí s jedním. První argumenty si tak přednastavíš.

```javascript
const nasob = (a) => (b) => a * b;
const dvakrat = nasob(2);
console.log([1, 2, 3].map(dvakrat));
```
```vystup
[ 2, 4, 6 ]
```

## Skládání

`pipe` vezme funkce a propojí je do jedné zleva doprava. `compose` totéž zprava doleva.

```javascript
const pipe = (...f) => (x) => f.reduce((hodnota, fn) => fn(hodnota), x);

const orizni = (s) => s.trim();
const mala = (s) => s.toLowerCase();
const pomlcky = (s) => s.replaceAll(" ", "-");
const adresa = pipe(orizni, mala, pomlcky);
console.log(adresa("  Moje První Stránka "));
```
```vystup
moje-první-stránka
```

> Nemusíš být puritán. Obyčejná smyčka uvnitř funkce je v pořádku, dokud se zvenku chová čistě.

!! Nech data být

Funkce `prepniUkol(ukoly, id)` mění původní data. Přepiš ji čistě: vrátí nové pole, kde má úkol s daným id opačné `hotovo`. Ostatní objekty zůstanou tytéž.

? `ukoly.map((u) => (u.id === id ? { ...u, hotovo: !u.hotovo } : u))`

```start
function prepniUkol(ukoly, id) {
  const ukol = ukoly.find((u) => u.id === id);
  ukol.hotovo = !ukol.hotovo;
  return ukoly;
}
```
```reseni
function prepniUkol(ukoly, id) {
  return ukoly.map((u) => (u.id === id ? { ...u, hotovo: !u.hotovo } : u));
}
```
```testy
// test: Přepne správný úkol
globalThis.d1 = [{ id: 1, hotovo: false }, { id: 2, hotovo: false }];
eq(prepniUkol(d1, 2).map((u) => u.hotovo), [false, true]);
// test: Původní data se nezměnila
eq(d1[1].hotovo, false);
// test: Nezměněné objekty se nekopírují
assert(prepniUkol(d1, 2)[0] === d1[0]);
```

!! Vlastní curry

Napiš `curry(f)`. Vrátí funkci, která bere argumenty po libovolných částech. Jakmile jich má tolik, kolik `f` čeká, zavolá ji.

? Počet očekávaných parametrů je `f.length`. Když argumentů nestačí, vrať funkci, která přidá další.

```start
function curry(f) {
  return f;
}
```
```reseni
function curry(f) {
  const sbirej = (...args) =>
    args.length >= f.length ? f(...args) : (...dalsi) => sbirej(...args, ...dalsi);
  return sbirej;
}
```
```testy
// test: Po jednom argumentu
globalThis.c1 = curry((a, b, c) => a + b + c); eq(c1(1)(2)(3), 6);
// test: Po částech i naráz
eq([c1(1, 2)(3), c1(1)(2, 3), c1(1, 2, 3)], [6, 6, 6]);
// test: Rozpracovaná funkce jde použít víckrát
const c2 = c1(10, 10); eq([c2(1), c2(2)], [21, 22]);
```

?? Která funkce je čistá?
- `() => Math.random()`
* `(a, b) => a + b`
- `(x) => { celkem += x; }`
= Závisí jen na vstupech a nic nemění.

?? Co je currying?
* Rozdělení funkce s více parametry na řadu funkcí s jedním
- Skládání funkcí za sebe
- Kopírování objektu
= Skládání se říká compose nebo pipe.

?? Proč neměnit vstupní pole?
- Pole v `const` měnit nejde
* Totéž pole může používat i jiný kód
- Kopie je vždy rychlejší
= Změna na dálku patří k nejhůř hledaným chybám.

=== javascript-42-memoizace 13

Memoizace znamená zapamatovat si výsledek drahého výpočtu a příště ho jen vrátit.

```javascript
let vypoctu = 0;
function fib(n) {
  vypoctu++;
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}
console.log(fib(20), "výpočtů:", vypoctu);

const pamet = new Map();
let rychlych = 0;
function fibRychle(n) {
  if (pamet.has(n)) return pamet.get(n);
  rychlych++;
  const v = n < 2 ? n : fibRychle(n - 1) + fibRychle(n - 2);
  pamet.set(n, v);
  return v;
}
console.log(fibRychle(20), "výpočtů:", rychlych);
```
```vystup
6765 výpočtů: 21891
6765 výpočtů: 21
```

## Obecná verze

Paměť schováme do closure a dostaneme nástroj na libovolnou funkci.

```javascript
function memoizuj(f) {
  const pamet = new Map();
  return (...args) => {
    const klic = JSON.stringify(args);
    if (!pamet.has(klic)) pamet.set(klic, f(...args));
    return pamet.get(klic);
  };
}
const pomala = memoizuj((a, b) => {
  console.log("počítám");
  return a * b;
});
console.log(pomala(3, 4), pomala(3, 4));
```
```vystup
počítám
12 12
```

## Kdy ano a kdy ne

- Funkce musí být **čistá**. Zapamatovat si aktuální čas nebo počasí je chyba.
- Výpočet musí být dražší než hledání v paměti. Sčítání dvou čísel se nevyplatí.
- Vstupy se musí opakovat.

>! Paměť jen roste. Pro mnoho různých vstupů ji omez, třeba na posledních sto výsledků. `JSON.stringify` navíc nerozliší `undefined` a `null` v poli ani neumí funkce.

!! Memoizace s omezením

Napiš `memoizuj(f, max)` pro funkce s jedním argumentem. Paměť drží nejvýš `max` výsledků a při překročení zahodí **nejstarší uložený**.

? `Map` si pamatuje pořadí vložení. Nejstarší klíč je `pamet.keys().next().value`.

```start
function memoizuj(f, max) {
  return f;
}
```
```reseni
function memoizuj(f, max) {
  const pamet = new Map();
  return (x) => {
    if (pamet.has(x)) return pamet.get(x);
    const vysledek = f(x);
    pamet.set(x, vysledek);
    if (pamet.size > max) {
      pamet.delete(pamet.keys().next().value);
    }
    return vysledek;
  };
}
```
```testy
// test: Opakovaný vstup nepočítá
let n1 = 0; const m1 = memoizuj((x) => { n1++; return x * 2; }, 2);
m1(1); m1(1); eq([m1(1), n1], [2, 1]);
// test: Nejstarší výsledek zahodí
let v2 = []; const m2 = memoizuj((x) => { v2.push(x); return x; }, 2);
m2(1); m2(2); m2(3); m2(3); m2(2); m2(1); eq(v2, [1, 2, 3, 1]);
```

!! Schody

Na schody se dá stoupat po jednom nebo po dvou. Napiš `zpusobu(n)`, která vrátí počet způsobů, jak vyjít `n` schodů. Musí zvládnout i `n = 80`.

? `zpusobu(n) = zpusobu(n - 1) + zpusobu(n - 2)`. Bez paměti by 80 schodů trvalo roky.

```start
function zpusobu(n) {
  if (n <= 1) return 1;
  return n;
}
```
```reseni
const pamet = new Map();

function zpusobu(n) {
  if (n <= 1) return 1;
  if (!pamet.has(n)) {
    pamet.set(n, zpusobu(n - 1) + zpusobu(n - 2));
  }
  return pamet.get(n);
}
```
```testy
// test: Malé schody
eq([1, 2, 3, 4].map((n) => zpusobu(n)), [1, 2, 3, 5]);
// test: Osmdesát schodů
eq(zpusobu(80), 37889062373143906);
```

?? Kterou funkci má smysl memoizovat?
- `() => Date.now()`
* Pomalou čistou funkci s opakujícími se vstupy
- Každou
= Výsledek musí záviset jen na vstupech.

?? Jaká je cena memoizace?
- Pomalejší výpočet
* Paměť
- Žádná
= Vyměňuješ místo za čas.

?? Proč si v obecné verzi kontrolovat `has`, a ne hodnotu?
* Zapamatovaný výsledek může být `undefined` nebo 0
- `get` je pomalé
- Je to jen zvyk
= Kontrola pravdivosti by takový výsledek počítala stále znovu.

=== javascript-43-debounce-a-throttle 15

Některé události chodí v dávkách: `input` po každém znaku, `scroll` desítkykrát za vteřinu. Posílat pokaždé dotaz na server je zbytečné.

- **Debounce**: počkej, až bude chvíli klid, a proveď akci jednou. Výtah zavře dveře, až nikdo nenastupuje.
- **Throttle**: proveď akci nejvýš jednou za daný čas. Autobus jezdí po deseti minutách, ať lidí přijde kolik chce.

## Debounce

```javascript
function debounce(f, ms) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => f(...args), ms);
  };
}

const hledej = debounce((text) => console.log("hledám:", text), 30);
hledej("p");
hledej("pe");
hledej("pes");
```
```vystup
hledám: pes
```

Každé volání předchozí časovač zruší. Zbude jen poslední.

## Throttle

```javascript
function throttle(f, ms) {
  let naposled = -Infinity;
  return (...args) => {
    const ted = performance.now();
    if (ted - naposled < ms) return;
    naposled = ted;
    f(...args);
  };
}

const posun = throttle((y) => console.log("pozice", y), 50);
for (let y = 0; y < 100; y += 10) posun(y);
```
```vystup
pozice 0
```

## Co kam

- Našeptávač, automatické ukládání, změna velikosti okna: debounce
- Pozice při posouvání, pohyb myši, střelba ve hře: throttle

```html
<input id="q" placeholder="Piš…" aria-label="Hledat">
<p>Dotazů na server: <b id="n">0</b></p>
<script>
  const debounce = (f, ms) => { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => f(...a), ms); }; };
  let n = 0;
  document.querySelector("#q").addEventListener("input", debounce(() => {
    document.querySelector("#n").textContent = ++n;
  }, 400));
</script>
```

> `debounce` volej jednou při registraci, ne uvnitř posluchače. Jinak by při každé události vznikl nový časovač a nic by se nerušilo.

!! Debounce se zrušením

Napiš `debounce(f, ms)`. Vrácená funkce má navíc metodu `zrus()`, která čekající volání zahodí.

? Vrácenou funkci si ulož do proměnné a metodu k ní přidej: `obal.zrus = () => clearTimeout(id)`.

```start
function debounce(f, ms) {
  return f;
}
```
```reseni
function debounce(f, ms) {
  let id;
  const obal = (...args) => {
    clearTimeout(id);
    id = setTimeout(() => f(...args), ms);
  };
  obal.zrus = () => clearTimeout(id);
  return obal;
}
```
```testy
// test: Provede jen poslední volání
globalThis.v1 = []; globalThis.d1 = debounce((x) => v1.push(x), 20); d1(1); d1(2); d1(3);
eq(v1, []); await cekej(80); eq(v1, [3]);
// test: Po klidu funguje znovu
d1(4); await cekej(80); eq(v1, [3, 4]);
// test: Čekající volání jde zrušit
d1(5); d1.zrus(); await cekej(80); eq(v1, [3, 4]);
```

!! Throttle s posledním voláním

Jednoduchý throttle ztratí poslední hodnotu. Napiš verzi, která první volání provede hned, další v průběhu `ms` odloží a po uplynutí doby provede jen to **poslední**.

? Drž `cekajici` argumenty a příznak, že běží časovač. Po jeho doběhnutí proveď čekající, a pokud nějaké byly, spusť časovač znovu.

```start
function throttle(f, ms) {
  let naposled = -Infinity;
  return (...args) => {
    const ted = performance.now();
    if (ted - naposled < ms) return;
    naposled = ted;
    f(...args);
  };
}
```
```reseni
function throttle(f, ms) {
  let bezi = false;
  let cekajici = null;
  function dobehl() {
    if (cekajici) {
      const args = cekajici;
      cekajici = null;
      f(...args);
      setTimeout(dobehl, ms);
    } else {
      bezi = false;
    }
  }
  return (...args) => {
    if (bezi) {
      cekajici = args;
      return;
    }
    bezi = true;
    f(...args);
    setTimeout(dobehl, ms);
  };
}
```
```testy
// test: První volání proběhne hned
globalThis.w1 = []; globalThis.t1 = throttle((x) => w1.push(x), 30); t1(1); eq(w1, [1]);
// test: Z ostatních se provede jen poslední
t1(2); t1(3); t1(4); eq(w1, [1]); await cekej(100); eq(w1, [1, 4]);
// test: Po klidu zase okamžitě
await cekej(60); t1(5); eq(w1, [1, 4, 5]);
```

?? Co použít na našeptávač?
* Debounce
- Throttle
- Ani jedno
= Dotaz má smysl, až když uživatel přestane psát.

?? Co dělá throttle?
- Čeká na klid
* Pustí nejvýš jedno volání za daný čas
- Zruší všechna volání
= Při neustálém proudu událostí tak pravidelně reaguje.

?? Jak debounce zruší předchozí volání?
- Smaže funkci
* Přes `clearTimeout`
- Vyhodí chybu
= Identifikátor časovače si pamatuje v closure.

@ Návrh, kvalita a projekty

=== javascript-44-design-patterns 18

Návrhový vzor je osvědčené řešení opakující se situace. Jeho jméno je hlavně zkratka: řekneš „observer“ a kolega ví, co čekat.

## Module

Vnitřek je soukromý, ven jde jen rozhraní. Dnes to zařídí soubor s `export`, dřív closure.

## Factory

Funkce, která rozhodne, jaký objekt vytvořit. Zbytek programu detaily nezná.

```javascript
function vytvorTvar({ typ, ...r }) {
  const tvary = {
    kruh: ({ polomer }) => ({ obsah: () => Math.PI * polomer ** 2 }),
    ctverec: ({ strana }) => ({ obsah: () => strana ** 2 }),
  };
  if (!Object.hasOwn(tvary, typ)) throw new Error(`Neznámý tvar: ${typ}`);
  return tvary[typ](r);
}
console.log(vytvorTvar({ typ: "ctverec", strana: 5 }).obsah());
```
```vystup
25
```

## Observer

Kdo má zájem, přihlásí se k odběru. Zdroj pak všem oznámí změnu a neví, kdo to je. Stejně funguje `addEventListener`.

```javascript
class Sklad {
  #odberatele = new Set();
  #stav;
  constructor(stav) {
    this.#stav = stav;
  }
  odebirej(f) {
    this.#odberatele.add(f);
    return () => this.#odberatele.delete(f);
  }
  nastav(zmena) {
    this.#stav = { ...this.#stav, ...zmena };
    for (const f of this.#odberatele) f(this.#stav);
  }
}
const sklad = new Sklad({ kusu: 1 });
const odhlas = sklad.odebirej((s) => console.log("kusů:", s.kusu));
sklad.nastav({ kusu: 2 });
odhlas();
sklad.nastav({ kusu: 3 });
```
```vystup
kusů: 2
```

Funkce pro odhlášení je důležitá. Bez ní by zapomenutí odběratelé zůstávali v paměti.

## Singleton

Jediná instance pro celý program, třeba připojení k databázi. V JavaScriptu stačí objekt exportovaný z modulu, protože modul se vyhodnotí jen jednou.

>! Singleton je vlastně globální proměnná. Špatně se testuje, a proto závislosti raději předávej jako parametry.

> Vzory nepoužívej do zásoby. Nejdřív napiš jednoduché řešení a vzor zaveď, až ho situace začne vyžadovat.

!! Autobus událostí

Napiš třídu `Udalosti` s metodami `on(nazev, f)`, která vrátí funkci na odhlášení, a `emit(nazev, data)`, která zavolá všechny přihlášené v pořadí přihlášení. Událost bez posluchačů nic neudělá.

? Drž `Map`, kde klíč je název a hodnota `Set` funkcí.

```start
class Udalosti {
  on(nazev, f) {}
  emit(nazev, data) {}
}
```
```reseni
class Udalosti {
  #posluchaci = new Map();

  on(nazev, f) {
    if (!this.#posluchaci.has(nazev)) this.#posluchaci.set(nazev, new Set());
    this.#posluchaci.get(nazev).add(f);
    return () => this.#posluchaci.get(nazev).delete(f);
  }
  emit(nazev, data) {
    for (const f of this.#posluchaci.get(nazev) ?? []) f(data);
  }
}
```
```testy
// test: Zavolá všechny posluchače v pořadí
globalThis.e1 = new Udalosti(); globalThis.z1 = []; e1.on("a", (x) => z1.push("1" + x)); e1.on("a", (x) => z1.push("2" + x));
e1.emit("a", "!"); eq(z1, ["1!", "2!"]);
// test: Různé události se nepletou
e1.emit("b", "?"); eq(z1.length, 2);
// test: Odhlášení
const e2 = new Udalosti(); let n2 = 0; const zrus = e2.on("x", () => n2++); e2.emit("x"); zrus(); e2.emit("x"); eq(n2, 1);
```

!! Továrna na slevy

Napiš `vytvorSlevu(popis)`, která vrátí funkci cena → nová cena. Popis je `{ typ: "procenta", hodnota: 10 }`, nebo `{ typ: "castka", hodnota: 50 }`, kde cena neklesne pod nulu. Neznámý typ vyhodí chybu.

? Objekt s jednou funkcí pro každý typ. Neznámý typ ověř přes `Object.hasOwn`.

```start
function vytvorSlevu({ typ, hodnota }) {
  return (cena) => cena;
}
```
```reseni
function vytvorSlevu({ typ, hodnota }) {
  const slevy = {
    procenta: (cena) => cena * (1 - hodnota / 100),
    castka: (cena) => Math.max(0, cena - hodnota),
  };
  if (!Object.hasOwn(slevy, typ)) throw new Error(`Neznámá sleva: ${typ}`);
  return slevy[typ];
}
```
```testy
// test: Procentní sleva
eq(vytvorSlevu({ typ: "procenta", hodnota: 50 })(200), 100);
// test: Pevná částka neklesne pod nulu
const s1 = vytvorSlevu({ typ: "castka", hodnota: 50 }); eq([s1(200), s1(30)], [150, 0]);
// test: Neznámý typ vyhodí chybu
throws(() => vytvorSlevu({ typ: "zdarma" })); throws(() => vytvorSlevu({ typ: "toString" }));
```

?? Který vzor používá `addEventListener`?
- Singleton
* Observer
- Factory
= Prvek oznámí událost všem přihlášeným funkcím.

?? Co dělá factory?
* Rozhoduje, jaký objekt vytvořit
- Hlídá jedinou instanci
- Ukládá data
= Volající nemusí znát konkrétní třídy.

?? Proč je singleton problematický?
- Je pomalý
* Chová se jako globální proměnná a špatně se testuje
- V JavaScriptu nejde vytvořit
= Testy si navzájem ovlivňují jeho stav.

=== javascript-45-web-components 16

Prohlížeč ti dovolí vytvořit vlastní HTML značku. Funguje na každé stránce, bez knihoven i uvnitř Reactu nebo Vue.

```html
<hvezdy-hodnoceni pocet="4"></hvezdy-hodnoceni>
<script>
  class HvezdyHodnoceni extends HTMLElement {
    connectedCallback() {
      const pocet = Number(this.getAttribute("pocet"));
      this.textContent = "★".repeat(pocet) + "☆".repeat(5 - pocet);
    }
  }
  customElements.define("hvezdy-hodnoceni", HvezdyHodnoceni);
</script>
```

Jméno **musí obsahovat pomlčku**, aby se nikdy nepletlo s budoucími značkami HTML.

## Životní cyklus

- `connectedCallback()` prvek se objevil na stránce
- `disconnectedCallback()` zmizel, tady zastav časovače
- `attributeChangedCallback(jmeno, stara, nova)` změnil se atribut uvedený v `static observedAttributes`

## Shadow DOM

Oddělený strom uvnitř prvku. Styly zvenku dovnitř nepronikají a naopak.

```html
<style>p { color: crimson; }</style>
<p>Odstavec stránky</p>
<moje-karta>Obsah od uživatele</moje-karta>
<template id="karta">
  <style>p { color: seagreen; border: 1px solid; padding: 8px; }</style>
  <p><slot></slot></p>
</template>
<script>
  customElements.define("moje-karta", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" })
        .append(document.querySelector("#karta").content.cloneNode(true));
    }
  });
</script>
```

- `<template>` drží HTML, které se samo nevykreslí
- `<slot>` je místo, kam se vloží obsah napsaný mezi značkami

> Na celou aplikaci bývá pohodlnější React nebo Vue. Web Components vynikají u prvků sdílených mezi různými projekty.

!![dom:javascript] Pozdrav

Vytvoř prvek `<muj-pozdrav jmeno="Eva">`, který zobrazí `Ahoj, Eva!`. Bez atributu zobrazí `Ahoj, světe!`.

? `this.getAttribute("jmeno") ?? "světe"` v metodě `connectedCallback`.

```setup
<muj-pozdrav jmeno="Eva"></muj-pozdrav>
<muj-pozdrav></muj-pozdrav>
```
```start
class MujPozdrav extends HTMLElement {
}
```
```reseni
class MujPozdrav extends HTMLElement {
  connectedCallback() {
    this.textContent = `Ahoj, ${this.getAttribute("jmeno") ?? "světe"}!`;
  }
}
customElements.define("muj-pozdrav", MujPozdrav);
```
```testy
// test: Obě varianty
eq($$("muj-pozdrav").map((x) => x.textContent), ["Ahoj, Eva!", "Ahoj, světe!"]);
// test: Funguje na později přidaný prvek
document.body.insertAdjacentHTML("beforeend", '<muj-pozdrav jmeno="Iva"></muj-pozdrav>');
eq($$("muj-pozdrav")[2].textContent, "Ahoj, Iva!");
```

!![dom:javascript] Živý ukazatel

Vytvoř `<muj-pokrok hodnota="30">`, který ukazuje text `30 %` a při **změně atributu** se sám aktualizuje. Hodnotu omez na 0 až 100.

? `static observedAttributes = ["hodnota"]` a metoda `attributeChangedCallback`. Ta se zavolá i pro počáteční hodnotu.

```setup
<muj-pokrok hodnota="30"></muj-pokrok>
```
```start
class MujPokrok extends HTMLElement {
  connectedCallback() {
    this.textContent = `${this.getAttribute("hodnota")} %`;
  }
}
customElements.define("muj-pokrok", MujPokrok);
```
```reseni
class MujPokrok extends HTMLElement {
  static observedAttributes = ["hodnota"];

  attributeChangedCallback(jmeno, stara, nova) {
    const n = Math.min(100, Math.max(0, Number(nova)));
    this.textContent = `${n} %`;
  }
}
customElements.define("muj-pokrok", MujPokrok);
```
```testy
// test: Počáteční hodnota
eq($("muj-pokrok").textContent, "30 %");
// test: Reaguje na změnu
$("muj-pokrok").setAttribute("hodnota", "75"); eq($("muj-pokrok").textContent, "75 %");
// test: Drží se v rozsahu
$("muj-pokrok").setAttribute("hodnota", "140"); eq($("muj-pokrok").textContent, "100 %");
```

?? Které jméno vlastního prvku je platné?
- `<karta>`
* `<moje-karta>`
- `<MojeKarta>`
= Pomlčka je povinná.

?? K čemu je Shadow DOM?
* Odděluje styly a strukturu prvku od stránky
- Dělá prvku stín
- Zrychluje načítání
= Styly stránky nerozbijí prvek a prvek nerozbije stránku.

?? Kdy se zavolá `connectedCallback`?
- Při vytvoření třídy
* Když se prvek připojí do stránky
- Při každém kliknutí
= Tady je čas načíst atributy a vykreslit obsah.

=== javascript-46-json-hluboce 13

JSON je textový zápis dat. Rozumí mu skoro každý jazyk, proto se v něm posílají data po internetu.

```javascript
const data = { jmeno: "Eva", body: [1, 2], aktivni: true, email: null };
const text = JSON.stringify(data);
console.log(text);
console.log(JSON.parse(text).body[1]);
console.log(JSON.stringify({ a: 1 }, null, 2));
```
```vystup
{"jmeno":"Eva","body":[1,2],"aktivni":true,"email":null}
2
{
  "a": 1
}
```

Pravidla jsou přísnější než v JavaScriptu: klíče i texty jen ve dvojitých uvozovkách, žádná čárka na konci, žádné komentáře.

## Co se ztratí

```javascript
console.log(JSON.stringify({
  datum: new Date(0),
  nic: undefined,
  funkce: () => 1,
  nan: NaN,
  mapa: new Map([["a", 1]]),
}));
```
```vystup
{"datum":"1970-01-01T00:00:00.000Z","nan":null,"mapa":{}}
```

Datum se změní v text, `undefined` a funkce zmizí, `NaN` je `null`, Map vyjde prázdná. `BigInt` a cyklické odkazy dokonce vyhodí chybu.

## Replacer a reviver

Druhý argument `stringify` určí, co se zapíše. Pole vybere klíče, funkce hodnoty mění.

```javascript
const uzivatel = { jmeno: "Eva", heslo: "tajné", vek: 16 };
console.log(JSON.stringify(uzivatel, ["jmeno", "vek"]));
console.log(JSON.stringify(uzivatel, (klic, h) => (klic === "heslo" ? undefined : h)));
```
```vystup
{"jmeno":"Eva","vek":16}
{"jmeno":"Eva","vek":16}
```

Druhý argument `parse` hodnoty při čtení upraví, třeba obnoví data:

```javascript
const zpet = JSON.parse('{"kdy":"2027-09-01T00:00:00.000Z"}', (klic, h) => (klic === "kdy" ? new Date(h) : h));
console.log(zpet.kdy.getUTCFullYear());
```
```vystup
2027
```

Objekt může sám říct, jak se má zapsat, metodou `toJSON()`.

>! `JSON.parse` na cizím textu vždy obal do `try`. A nikdy na čtení dat nepoužívej `eval`, spustil by cizí kód.

!! Bez citlivých údajů

Napiš `doLogu(data)`, která vrátí JSON, kde každá vlastnost `heslo` a `token` na libovolné úrovni má hodnotu `"***"`.

? Replacer jako funkce `(klic, hodnota)` se zavolá i pro vnořené objekty.

```start
function doLogu(data) {
  return JSON.stringify(data);
}
```
```reseni
function doLogu(data) {
  const tajne = ["heslo", "token"];
  return JSON.stringify(data, (klic, hodnota) => (tajne.includes(klic) ? "***" : hodnota));
}
```
```testy
// test: Skryje heslo
eq(doLogu({ jmeno: "Eva", heslo: "x" }), '{"jmeno":"Eva","heslo":"***"}');
// test: Skryje i vnořené údaje
eq(doLogu({ a: { token: "abc" }, b: [{ heslo: "y" }] }), '{"a":{"token":"***"},"b":[{"heslo":"***"}]}');
```

!! Map tam a zpět

Napiš `uloz(mapa)` a `nacti(text)`, které převedou `Map` na JSON a zpátky.

? `[...mapa]` je pole dvojic, které JSON zvládne. Z něj `new Map(pole)` udělá zase mapu.

```start
const uloz = (mapa) => JSON.stringify(mapa);
const nacti = (text) => JSON.parse(text);
```
```reseni
const uloz = (mapa) => JSON.stringify([...mapa]);
const nacti = (text) => new Map(JSON.parse(text));
```
```testy
// test: Tam a zpět
const m1 = new Map([["a", 1], ["b", { x: 2 }]]); eq(nacti(uloz(m1)), m1);
// test: Číselné klíče zůstanou čísly
eq(nacti(uloz(new Map([[1, "x"]]))).get(1), "x");
// test: Uložená hodnota je text
eq(typeof uloz(new Map()), "string");
```

?? Který zápis je platný JSON?
- `{ jmeno: "Eva" }`
- `{ 'jmeno': 'Eva' }`
* `{ "jmeno": "Eva" }`
= Klíče i texty musí mít dvojité uvozovky.

?? Co se stane s `undefined` v objektu při `JSON.stringify`?
* Vlastnost se vynechá
- Zapíše se jako `null`
- Vyhodí se chyba
= Uvnitř pole se ale `undefined` zapíše jako `null`.

?? K čemu je třetí argument `stringify`?
- Počet úrovní
* Odsazení pro lepší čtení
- Kódování
= `JSON.stringify(x, null, 2)` odsadí o dvě mezery.

=== javascript-47-performance 16

Nejdřív měř, potom zrychluj. Odhad, kde je program pomalý, bývá špatně.

```javascript
const n = 20000;
const pole = Array.from({ length: n }, (_, i) => i);
const mnozina = new Set(pole);

function zmer(f) {
  const t = performance.now();
  f();
  return performance.now() - t;
}
const a = zmer(() => { for (let i = 0; i < 2000; i++) pole.includes(n - 1); });
const b = zmer(() => { for (let i = 0; i < 2000; i++) mnozina.has(n - 1); });
console.log("Set je rychlejší:", b < a);
```
```vystup
Set je rychlejší: true
```

Na skutečné stránce použij nástroje pro vývojáře: záložka **Performance** nahraje, co trvalo, **Memory** ukáže obsazenou paměť, **Lighthouse** stránku ohodnotí.

## Nejčastější brzdy

1. **Zbytečná práce ve smyčce.** `includes` uvnitř `filter` je O(n²). Udělej si předem `Set`.
2. **Střídání čtení a zápisu do stránky.** Čtení rozměrů (`offsetHeight`) po změně stylu nutí prohlížeč vše přepočítat. Nejdřív všechno přečti, pak všechno zapiš.
3. **Mnoho jednotlivých změn.** Prvky připoj najednou přes `append(...prvky)`.
4. **Příliš mnoho JavaScriptu.** Co není hned potřeba, načti přes `import()`.

```html
<ul id="s"></ul>
<script>
  const prvky = Array.from({ length: 500 }, (_, i) => {
    const li = document.createElement("li");
    li.textContent = `Položka ${i + 1}`;
    return li;
  });
  document.querySelector("#s").append(...prvky);
</script>
```

## Úniky paměti

Paměť se neuvolní, dokud na data něco odkazuje. Typičtí viníci:

- `setInterval`, který nikdo nezastavil
- posluchače na `window` po zmizelé části stránky
- `Map` nebo pole, do kterého se jen přidává

Posluchače zrušíš hromadně přes `AbortController`: předej `{ signal }` do `addEventListener` a pak zavolej `abort()`.

!! Rychlý průnik

Funkce `spolecne(a, b)` vrací prvky z `a`, které jsou i v `b`. Zrychli ji z O(n²) na O(n).

? Z pole `b` udělej předem `Set` a ptej se přes `has`.

```start
function spolecne(a, b) {
  return a.filter((x) => b.includes(x));
}
```
```reseni
function spolecne(a, b) {
  const mnozina = new Set(b);
  return a.filter((x) => mnozina.has(x));
}
```
```testy
// test: Výsledek zůstal stejný
eq(spolecne([1, 2, 3, 2], [2, 3, 9]), [2, 3, 2]);
// test: Zvládne 200 000 prvků
assert(!kod.includes("includes"), "Místo includes použij Set.");
const v1 = Array.from({ length: 200000 }, (_, i) => i), v2 = v1.map((x) => x + 200000);
const t1 = performance.now(); eq(spolecne(v1, v2).length, 0); assert(performance.now() - t1 < 1500);
```

!![dom:javascript] Úklid posluchačů

Funkce `zapni()` začne počítat stisky kláves a vrátí funkci, která vše vypne. Teď se posluchače nikdy neodeberou. Oprav ji pomocí `AbortController`.

? `const c = new AbortController()`, do obou posluchačů předej `{ signal: c.signal }` a vrať `() => c.abort()`.

```setup
<p>Stisků: <b id="n">0</b></p>
```
```start
let stisku = 0;
const ukaz = () => (document.querySelector("#n").textContent = stisku);

function zapni() {
  window.addEventListener("keydown", () => { stisku++; ukaz(); });
  window.addEventListener("blur", () => { stisku = 0; ukaz(); });
  return () => {};
}
```
```reseni
let stisku = 0;
const ukaz = () => (document.querySelector("#n").textContent = stisku);

function zapni() {
  const c = new AbortController();
  window.addEventListener("keydown", () => { stisku++; ukaz(); }, { signal: c.signal });
  window.addEventListener("blur", () => { stisku = 0; ukaz(); }, { signal: c.signal });
  return () => c.abort();
}
```
```testy
// test: Po zapnutí počítá
window.vypni = zapni(); window.dispatchEvent(new Event("keydown")); eq($("#n").textContent, "1");
// test: Po vypnutí už ne
vypni(); window.dispatchEvent(new Event("keydown")); eq($("#n").textContent, "1");
// test: Odebral i druhý posluchač
window.dispatchEvent(new Event("blur")); eq($("#n").textContent, "1");
```

?? Co udělat jako první, když je stránka pomalá?
- Přepsat smyčky na `for`
* Změřit, co trvá nejdéle
- Přidat memoizaci
= Bez měření nejspíš zrychlíš něco, na čem nezáleží.

?? Proč je `includes` uvnitř `filter` pomalé?
* Pro každý prvek prochází celé druhé pole
- `filter` je zastaralý
- Vytváří kopie textů
= Se `Set` je hledání okamžité.

?? Co typicky způsobí únik paměti?
- Velké obrázky
* Nezastavený interval
- Krátké funkce
= Dokud běží, drží v paměti všechno, na co odkazuje.

=== javascript-48-testing-základy 16

Test spustí tvůj kód se známým vstupem a ověří výsledek. Po každé změně tak během vteřiny víš, jestli jsi něco rozbil.

## Princip

Testovací nástroj není kouzlo, zvládneš ho na pár řádků:

```javascript
function test(nazev, f) {
  try {
    f();
    console.log("✓", nazev);
  } catch (e) {
    console.log("✗", nazev, "–", e.message);
  }
}
const expect = (skutecnost) => ({
  toBe(cekam) {
    if (!Object.is(skutecnost, cekam)) throw new Error(`čekám ${cekam}, dostal jsem ${skutecnost}`);
  },
});

const sleva = (cena) => (cena > 1000 ? cena * 0.9 : cena);
test("levné zboží bez slevy", () => expect(sleva(500)).toBe(500));
test("sleva od 1000 včetně", () => expect(sleva(1000)).toBe(900));
```
```vystup
✓ levné zboží bez slevy
✗ sleva od 1000 včetně – čekám 900, dostal jsem 1000
```

Druhý test odhalil chybu na hranici: mělo tam být `>=`.

## Jest a Vitest

Nejznámější nástroje mají skoro stejný zápis. Pro nový projekt je dobrá volba Vitest, umí rovnou moduly i TypeScript.

```javascript nespoustet
// sleva.test.js
import { describe, expect, test, vi } from "vitest";
import { sleva, objednej } from "./sleva.js";

describe("sleva", () => {
  test("od 1000 Kč odečte 10 %", () => {
    expect(sleva(1000)).toBe(900);
  });

  test("zápornou cenu odmítne", () => {
    expect(() => sleva(-1)).toThrow();
  });
});

test("po objednávce pošle e-mail", async () => {
  const posli = vi.fn();
  await objednej({ cena: 100 }, posli);
  expect(posli).toHaveBeenCalledOnce();
});
```

- `toBe` porovnává totožnost, na objekty a pole je `toEqual`
- `vi.fn()` je falešná funkce, která si pamatuje volání. Test tak neposílá skutečné e-maily.

Node.js má i vlastní nástroj bez instalace: `node --test`.

## Co testovat

- běžný případ, hranice, prázdný a neplatný vstup
- každou opravenou chybu, ať se nevrátí

**Coverage** říká, kolik řádků testy prošly. Sto procent ale neznamená bez chyb, jen že se každý řádek aspoň jednou spustil.

!! Vlastní expect

Dopiš `expect(x)` s metodami `toBe` (totožnost), `toEqual` (stejný obsah, stačí přes JSON) a `toThrow` (`x` je funkce, která má vyhodit chybu). Při neúspěchu každá vyhodí `Error`.

? V `toThrow` nejdřív zjisti, jestli chyba nastala, a teprve mimo `try` vyhoď vlastní.

```start
function expect(x) {
  return {
    toBe(cekam) {},
    toEqual(cekam) {},
    toThrow() {},
  };
}
```
```reseni
function expect(x) {
  return {
    toBe(cekam) {
      if (!Object.is(x, cekam)) throw new Error("Hodnoty se liší");
    },
    toEqual(cekam) {
      if (JSON.stringify(x) !== JSON.stringify(cekam)) throw new Error("Obsah se liší");
    },
    toThrow() {
      let vyhodila = false;
      try {
        x();
      } catch {
        vyhodila = true;
      }
      if (!vyhodila) throw new Error("Čekal jsem chybu");
    },
  };
}
```
```testy
// test: `toBe`
expect(5).toBe(5); throws(() => expect(5).toBe("5")); throws(() => expect([1]).toBe([1]));
// test: `toEqual`
expect({ a: [1] }).toEqual({ a: [1] }); throws(() => expect([1]).toEqual([2]));
// test: `toThrow`
expect(() => { throw new Error("x"); }).toThrow(); throws(() => expect(() => 1).toThrow());
```

!! Odhal chyby

Napiš `testy(prumer)`. Dostane funkci a vrátí `true`, když počítá správně, jinak `false`. Správná funkce vrací průměr pole a pro prázdné pole 0. Kontrola ti podstrčí i rozbité verze.

? Zkus prázdné pole, jeden prvek, víc prvků i takový průměr, který není celé číslo.

```start
function testy(prumer) {
  return prumer([2, 4]) === 3;
}
```
```reseni
function testy(prumer) {
  try {
    return (
      prumer([]) === 0 &&
      prumer([5]) === 5 &&
      prumer([2, 4]) === 3 &&
      prumer([1, 2]) === 1.5 &&
      prumer([1, 2, 9]) === 4 &&
      prumer([-2, 2]) === 0
    );
  } catch {
    return false;
  }
}
```
```testy
// test: Správnou funkci přijme
eq(testy((p) => (p.length ? p.reduce((a, b) => a + b, 0) / p.length : 0)), true);
// test: Odhalí chybu u prázdného pole
eq(testy((p) => p.reduce((a, b) => a + b, 0) / p.length), false);
// test: Odhalí zaokrouhlování
eq(testy((p) => (p.length ? Math.floor(p.reduce((a, b) => a + b, 0) / p.length) : 0)), false);
// test: Odhalí dělení dvěma
eq(testy((p) => (p.length > 1 ? p.reduce((a, b) => a + b, 0) / 2 : p[0] ?? 0)), false);
```

?? Kterou metodou porovnáš dvě pole?
- `toBe`
* `toEqual`
- `toThrow`
= `toBe` by chtělo tentýž objekt.

?? Co znamená pokrytí 100 %?
- Program je bez chyb
* Každý řádek se při testech aspoň jednou spustil
- Testů je sto
= O správnosti výsledků samo nic neříká.

?? K čemu je falešná funkce (mock)?
* Nahradí skutečné odeslání nebo síť a zaznamená volání
- Zrychlí program
- Vygeneruje testy
= Test je pak rychlý a nic nepošle ven.

=== javascript-49-malý-projekt-1 60

Postavíš přehled počasí: vyhledání města, karta s teplotou, stavy načítání a chyby.

## Návrh

Rozděl ho na tři vrstvy:

1. **Data**: `nactiPocasi(mesto)` se ptá služby a vrátí jednoduchý objekt.
2. **Převod**: čisté funkce, které data připraví k zobrazení.
3. **Zobrazení**: funkce, která podle stavu překreslí stránku.

Stránka je vždy v jednom ze čtyř stavů: prázdná, načítá se, má data, nastala chyba. Většina začátečníků zapomene na druhý a čtvrtý.

## Skutečná data

Služba Open-Meteo funguje bez registrace i klíče:

```javascript nespoustet
async function nactiPocasi(mesto) {
  const geo = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?${new URLSearchParams({ name: mesto, count: 1, language: "cs" })}`
  ).then((r) => r.json());
  const misto = geo.results?.[0];
  if (!misto) throw new Error("Město jsem nenašel");

  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?${new URLSearchParams({
      latitude: misto.latitude,
      longitude: misto.longitude,
      current: "temperature_2m,weather_code",
    })}`
  );
  if (!res.ok) throw new Error(`Služba vrátila ${res.status}`);
  const { current } = await res.json();
  return { mesto: misto.name, teplota: current.temperature_2m, kod: current.weather_code };
}
```

Ve cvičeních místo ní použiješ připravenou funkci. Díky vrstvám ji pak u sebe jen vyměníš.

> Pozor na pomalou odpověď. Když uživatel hledá Brno a hned poté Prahu, může odpověď pro Brno dorazit později a Prahu přepsat. Zapamatuj si číslo posledního hledání a starší výsledky zahoď.

!! 1. Převod dat

Napiš `priprav({ mesto, teplota, kod })`. Vrátí objekt s `nadpis` (město), `teplota` (zaokrouhlená, tvar `21 °C`), `popis` podle kódu a `trida`: pod 5 stupňů `zima`, nad 25 `horko`, jinak `mirno`.

Kódy: 0 je `jasno`, 1 až 3 `oblačno`, 45 a 48 `mlha`, 51 až 67 `déšť`, 71 až 77 `sníh`, ostatní `proměnlivo`.

? Popis je řada podmínek s `return` v samostatné funkci. Třída se počítá z původní, nezaokrouhlené teploty.

```start
function priprav({ mesto, teplota, kod }) {
  return { nadpis: mesto };
}
```
```reseni
function popisKodu(kod) {
  if (kod === 0) return "jasno";
  if (kod >= 1 && kod <= 3) return "oblačno";
  if (kod === 45 || kod === 48) return "mlha";
  if (kod >= 51 && kod <= 67) return "déšť";
  if (kod >= 71 && kod <= 77) return "sníh";
  return "proměnlivo";
}

function priprav({ mesto, teplota, kod }) {
  let trida = "mirno";
  if (teplota < 5) trida = "zima";
  if (teplota > 25) trida = "horko";
  return {
    nadpis: mesto,
    teplota: `${Math.round(teplota)} °C`,
    popis: popisKodu(kod),
    trida,
  };
}
```
```testy
// test: Mírné počasí
eq(priprav({ mesto: "Brno", teplota: 20.6, kod: 2 }), { nadpis: "Brno", teplota: "21 °C", popis: "oblačno", trida: "mirno" });
// test: Zima a horko
eq([priprav({ teplota: 4.9, kod: 71 }).trida, priprav({ teplota: 25.1, kod: 0 }).trida, priprav({ teplota: 5, kod: 0 }).trida], ["zima", "horko", "mirno"]);
// test: Všechny popisy
eq([0, 3, 48, 61, 75, 95].map((kod) => priprav({ teplota: 10, kod }).popis), ["jasno", "oblačno", "mlha", "déšť", "sníh", "proměnlivo"]);
```

!![dom:javascript] 2. Celá aplikace

Po odeslání formuláře zavolej `nactiPocasi(mesto)`. Během čekání je v `#stav` text `Načítám…`. Po úspěchu se `#stav` vyprázdní a v `#karta` je město a teplota (`Brno 18 °C`). Při chybě je v `#stav` její zpráva a `#karta` je prázdná. Pozdní odpověď staršího hledání ignoruj.

? Nahoře drž `let posledni = 0`. V obsluze `const moje = ++posledni` a po `await` ověř `if (moje !== posledni) return`.

```setup
<form id="hledani"><input name="mesto" aria-label="Město" value="Brno"><button>Hledat</button></form>
<p id="stav"></p>
<h2 id="karta"></h2>
<script>
  const DATA = { Brno: [18, 60], Praha: [21, 10] };
  async function nactiPocasi(mesto) {
    const [teplota, ms] = DATA[mesto] ?? [null, 10];
    await new Promise((r) => setTimeout(r, ms));
    if (teplota === null) throw new Error("Město jsem nenašel");
    return { mesto, teplota };
  }
</script>
```
```start
const form = document.querySelector("#hledani");
const stav = document.querySelector("#stav");
const karta = document.querySelector("#karta");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const mesto = form.mesto.value.trim();
});
```
```reseni
const form = document.querySelector("#hledani");
const stav = document.querySelector("#stav");
const karta = document.querySelector("#karta");
let posledni = 0;

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const mesto = form.mesto.value.trim();
  const moje = ++posledni;
  stav.textContent = "Načítám…";
  try {
    const p = await nactiPocasi(mesto);
    if (moje !== posledni) return;
    stav.textContent = "";
    karta.textContent = `${p.mesto} ${p.teplota} °C`;
  } catch (chyba) {
    if (moje !== posledni) return;
    stav.textContent = chyba.message;
    karta.textContent = "";
  }
});
```
```testy
// test: Ukáže načítání a potom počasí
window.__h = (m) => { $("#hledani input").value = m; $("#hledani").dispatchEvent(new Event("submit", { cancelable: true, bubbles: true })); };
__h("Brno"); eq($("#stav").textContent, "Načítám…"); await cekej(150);
eq([$("#stav").textContent, $("#karta").textContent], ["", "Brno 18 °C"]);
// test: Neznámé město ukáže chybu
__h("Xyz"); await cekej(100); eq([$("#stav").textContent, $("#karta").textContent], ["Město jsem nenašel", ""]);
// test: Pozdní odpověď nepřepíše novější
__h("Brno"); __h("Praha"); await cekej(200); eq($("#karta").textContent, "Praha 21 °C");
```

?? Které stavy musí stránka s načítáním dat umět ukázat?
- Jen data
* Prázdno, načítání, data a chybu
- Data a chybu
= Bez stavu načítání uživatel neví, jestli se něco děje.

?? Proč oddělit načítání dat od zobrazení?
* Zdroj dat jde vyměnit a převod otestovat bez stránky
- Kvůli rychlosti
- `fetch` to vyžaduje
= Ve cvičení je místo skutečné služby falešná a zbytek kódu to nepozná.

?? Co hrozí při dvou rychlých hledáních za sebou?
- Nic
* Pomalejší starší odpověď přepíše novější
- Prohlížeč druhé zakáže
= Pořadí odpovědí nemusí odpovídat pořadí požadavků.

=== javascript-50-malý-projekt-2 60

Druhý projekt je chat. Zprávy tu simuluje robot v prohlížeči, skutečný chat by místo něj používal spojení se serverem.

## Jak funguje skutečný chat

`fetch` se umí jen zeptat. Chat potřebuje, aby server mohl zprávu poslat sám. K tomu slouží **WebSocket**, trvale otevřené spojení oběma směry:

```javascript nespoustet
const ws = new WebSocket("wss://example.com/chat");
ws.addEventListener("message", (e) => pridejZpravu(JSON.parse(e.data)));
ws.addEventListener("close", () => setTimeout(pripojZnovu, 1000));
ws.send(JSON.stringify({ text: "Ahoj" }));
```

## Návrh

- **Stav**: pole zpráv `{ autor, text, cas }`
- **Úložiště** oznamuje změny (vzor Observer z lekce o návrhových vzorech)
- **Zobrazení** se přihlásí k odběru a překreslí seznam

Když přijde zpráva od robota nebo od uživatele, projde stejnou cestou. Zobrazení nezajímá, odkud je.

## Na co nezapomenout

- Text zprávy vkládej přes `textContent`. Chat je učebnicový cíl útoku XSS.
- Po nové zprávě posuň seznam dolů: `seznam.scrollTop = seznam.scrollHeight`.
- Seznamu dej `aria-live="polite"`, aby čtečka obrazovky nové zprávy přečetla.

!! 1. Úložiště zpráv

Napiš `vytvorChat()`, která vrátí objekt s metodami `posli(autor, text)`, `zpravy()` a `odebirej(f)`. Prázdný text se ignoruje, text se ořízne. Odběratel dostane po každé zprávě **kopii** pole a `odebirej` vrátí funkci na odhlášení.

? Zprávy a odběratele drž v closure. Kopii vytvoří `[...zpravy]`.

```start
function vytvorChat() {
  const zpravy = [];
  return {
    posli(autor, text) {
      zpravy.push({ autor, text });
    },
    zpravy: () => zpravy,
  };
}
```
```reseni
function vytvorChat() {
  const zpravy = [];
  const odberatele = new Set();
  return {
    posli(autor, text) {
      const cisty = text.trim();
      if (!cisty) return;
      zpravy.push({ autor, text: cisty });
      for (const f of odberatele) f([...zpravy]);
    },
    zpravy: () => [...zpravy],
    odebirej(f) {
      odberatele.add(f);
      return () => odberatele.delete(f);
    },
  };
}
```
```testy
// test: Ukládá oříznuté zprávy a prázdné vynechá
globalThis.c1 = vytvorChat(); c1.posli("Eva", " Ahoj "); c1.posli("Eva", "   ");
eq(c1.zpravy(), [{ autor: "Eva", text: "Ahoj" }]);
// test: Odběratel dostane všechny zprávy
globalThis.v1 = null; globalThis.n1 = 0; globalThis.zrus1 = c1.odebirej((z) => { v1 = z; n1++; }); c1.posli("Jan", "Čau"); eq([v1.length, n1], [2, 1]);
// test: Po odhlášení už ne
zrus1(); c1.posli("Jan", "x"); eq(n1, 1);
// test: Vrácené pole je kopie
c1.zpravy().push("cizí"); eq(c1.zpravy().length, 3);
```

!![dom:javascript] 2. Chat s robotem

Po odeslání formuláře se zpráva objeví v `#zpravy` jako `<li>` s textem `Ty: Ahoj` a políčko se vyprázdní. Do 200 ms odpoví robot: `Robot: Říkáš: Ahoj`. Než odpoví, je v `#stav` text `Robot píše…`, potom nic.

? Funkci `pridej(autor, text)` použij pro oba. Odpověď naplánuj přes `setTimeout` na 100 ms.

```setup
<ul id="zpravy" aria-live="polite"></ul>
<p id="stav"></p>
<form id="napis"><input name="text" aria-label="Zpráva" autocomplete="off"><button>Poslat</button></form>
```
```start
const form = document.querySelector("#napis");
const seznam = document.querySelector("#zpravy");

function pridej(autor, text) {
}
```
```reseni
const form = document.querySelector("#napis");
const seznam = document.querySelector("#zpravy");
const stav = document.querySelector("#stav");

function pridej(autor, text) {
  const li = document.createElement("li");
  li.textContent = `${autor}: ${text}`;
  seznam.append(li);
  seznam.scrollTop = seznam.scrollHeight;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = form.text.value.trim();
  if (!text) return;
  pridej("Ty", text);
  form.reset();
  stav.textContent = "Robot píše…";
  setTimeout(() => {
    pridej("Robot", `Říkáš: ${text}`);
    stav.textContent = "";
  }, 100);
});
```
```testy
// test: Zpráva se objeví hned
window.__p = (t) => { $("#napis input").value = t; $("#napis").dispatchEvent(new Event("submit", { cancelable: true, bubbles: true })); };
__p("Ahoj"); eq($$("#zpravy li").map((x) => x.textContent), ["Ty: Ahoj"]); eq($("#napis input").value, "");
// test: Robot píše a odpoví
eq($("#stav").textContent, "Robot píše…"); await cekej(250);
eq([$$("#zpravy li")[1]?.textContent, $("#stav").textContent], ["Robot: Říkáš: Ahoj", ""]);
// test: Prázdnou zprávu nepošle
__p("  "); eq($$("#zpravy li").length, 2);
// test: HTML ve zprávě se nevyhodnotí
__p("<img src=x>"); eq($$("#zpravy img").length, 0); assert($$("#zpravy li")[2].textContent.includes("<img"));
```

?? Proč chat používá WebSocket místo `fetch`?
* Server může poslat zprávu sám od sebe
- Je šifrovaný
- `fetch` neumí text
= `fetch` vždy začíná dotazem z prohlížeče.

?? Proč text zprávy vkládat přes `textContent`?
- Kvůli diakritice
* Cizí zpráva by jinak mohla spustit kód
- Je to rychlejší
= Útoku se říká XSS.

?? Jakou výhodu má odběr změn?
* Zobrazení reaguje na každou zprávu, ať přišla odkudkoli
- Zprávy se neztratí po obnovení stránky
- Není potřeba formulář
= Uživatel, robot i server používají stejnou cestu.

=== javascript-51-malý-projekt-3 60

Poslední projekt je košík e-shopu. Spojí čisté funkce, úložiště, události i vykreslování z dat.

## Návrh

```text
kliknutí → čistá funkce vrátí nový košík → ulož → vykresli
```

Košík je pole `{ id, nazev, cena, kusu }`. Změny dělají čisté funkce, takže jdou otestovat bez stránky. Vykreslení je vždy celé znovu.

```javascript
const kosik = [{ id: 1, nazev: "Tričko", cena: 399, kusu: 2 }];
const celkem = (k) => k.reduce((s, p) => s + p.cena * p.kusu, 0);
console.log(celkem(kosik));
console.log(new Intl.NumberFormat("cs-CZ").format(1234567).replaceAll("\u00a0", " "), "Kč");
```
```vystup
798
1 234 567 Kč
```

## Peníze

- Počítej v celých korunách nebo haléřích.
- Do úložiště ukládej jen `id` a počet kusů, cenu vezmi z aktuálního ceníku.

>! Cenu nikdy nevěř prohlížeči. Uživatel ji může v nástrojích pro vývojáře přepsat. Skutečnou částku musí spočítat server.

!! 1. Funkce košíku

Napiš čisté funkce, které vracejí nový košík a původní nemění:

`pridej(kosik, produkt)`: nový produkt přidá s `kusu: 1`, u stávajícího zvýší počet
`zmenKusy(kosik, id, kusu)`: nastaví počet, při nule a méně položku odebere
`celkem(kosik)`: součet; do 1000 Kč přičte dopravu 99, prázdný košík stojí 0

? `some` zjistí, jestli produkt v košíku je. Úpravu dělá `map`, odebrání `filter`. Doprava se neplatí od 1000 Kč včetně.

```start
function pridej(kosik, produkt) {
  kosik.push({ ...produkt, kusu: 1 });
  return kosik;
}

function zmenKusy(kosik, id, kusu) {
  return kosik;
}

function celkem(kosik) {
  return 0;
}
```
```reseni
function pridej(kosik, produkt) {
  if (kosik.some((p) => p.id === produkt.id)) {
    return kosik.map((p) => (p.id === produkt.id ? { ...p, kusu: p.kusu + 1 } : p));
  }
  return [...kosik, { ...produkt, kusu: 1 }];
}

function zmenKusy(kosik, id, kusu) {
  return kosik.map((p) => (p.id === id ? { ...p, kusu } : p)).filter((p) => p.kusu > 0);
}

function celkem(kosik) {
  if (kosik.length === 0) return 0;
  const zbozi = kosik.reduce((s, p) => s + p.cena * p.kusu, 0);
  return zbozi >= 1000 ? zbozi : zbozi + 99;
}
```
```testy
// test: Stejný produkt zvýší počet
globalThis.pero = { id: 1, nazev: "Pero", cena: 50 }; globalThis.bota = { id: 2, nazev: "Boty", cena: 950 };
eq(pridej(pridej([], pero), pero), [{ id: 1, nazev: "Pero", cena: 50, kusu: 2 }]);
// test: Původní košík se nemění
const k1 = []; pridej(k1, pero); eq(k1, []);
const k2 = pridej([], pero); pridej(k2, pero); eq(k2[0].kusu, 1);
// test: Změna počtu a odebrání
globalThis.k3 = pridej(pridej([], pero), bota); eq(zmenKusy(k3, 1, 5)[0].kusu, 5); eq(zmenKusy(k3, 1, 0).map((p) => p.id), [2]);
// test: Doprava zdarma od 1000 Kč
eq([celkem([]), celkem(pridej([], pero)), celkem(k3)], [0, 149, 1000]);
```

!![dom:javascript] 2. Košík na stránce

Tlačítka `.pridat` mají `data-id`. Po kliknutí přidej produkt do košíku. V `#kosik` ukaž řádky `<li>` ve tvaru `Pero × 2` s tlačítkem `.ubrat` (ubere jeden kus) a v `#celkem` součet `100 Kč`. Košík ukládej do `localStorage` pod klíč `kosik` jako JSON.

? Jedna funkce `vykresli()` ukládá i kreslí. Klikání na `.ubrat` řeš jedním posluchačem na `#kosik`, `id` si ulož do `dataset`.

```setup
<button class="pridat" data-id="1">Pero 50 Kč</button>
<button class="pridat" data-id="2">Sešit 30 Kč</button>
<ul id="kosik"></ul>
<p>Celkem: <b id="celkem">0 Kč</b></p>
```
```start
const PRODUKTY = { 1: { nazev: "Pero", cena: 50 }, 2: { nazev: "Sešit", cena: 30 } };
let kosik = {}; // id → počet kusů

function vykresli() {
}
```
```reseni
const PRODUKTY = { 1: { nazev: "Pero", cena: 50 }, 2: { nazev: "Sešit", cena: 30 } };
let kosik = {}; // id → počet kusů

function vykresli() {
  localStorage.setItem("kosik", JSON.stringify(kosik));
  let celkem = 0;
  const radky = Object.entries(kosik).map(([id, kusu]) => {
    const { nazev, cena } = PRODUKTY[id];
    celkem += cena * kusu;
    const li = document.createElement("li");
    const popis = document.createElement("span");
    popis.textContent = `${nazev} × ${kusu}`;
    const ubrat = document.createElement("button");
    ubrat.className = "ubrat";
    ubrat.dataset.id = id;
    ubrat.textContent = "−";
    li.append(popis, " ", ubrat);
    return li;
  });
  document.querySelector("#kosik").replaceChildren(...radky);
  document.querySelector("#celkem").textContent = `${celkem} Kč`;
}

document.querySelectorAll(".pridat").forEach((b) =>
  b.addEventListener("click", () => {
    const { id } = b.dataset;
    kosik = { ...kosik, [id]: (kosik[id] ?? 0) + 1 };
    vykresli();
  })
);

document.querySelector("#kosik").addEventListener("click", (e) => {
  const tlacitko = e.target.closest(".ubrat");
  if (!tlacitko) return;
  const { id } = tlacitko.dataset;
  const novy = { ...kosik, [id]: kosik[id] - 1 };
  if (novy[id] === 0) delete novy[id];
  kosik = novy;
  vykresli();
});
```
```testy
// test: Přidání zvyšuje počet i cenu
const b1 = $$(".pridat"); b1[0].click(); b1[0].click(); b1[1].click();
eq($$("#kosik li").length, 2); assert($("#kosik li").textContent.includes("Pero × 2"), $("#kosik li").textContent);
eq($("#celkem").textContent, "130 Kč");
// test: Košík se ukládá
const u1 = localStorage.getItem("kosik"); assert(u1 && typeof JSON.parse(u1) === "object" && u1 !== "{}", "V localStorage chybí kosik.");
// test: Ubírání až do zmizení řádku
$("#kosik .ubrat").click(); eq($("#celkem").textContent, "80 Kč");
$("#kosik .ubrat").click(); eq($$("#kosik li").length, 1); eq($("#celkem").textContent, "30 Kč");
```

?? Proč server počítá cenu znovu?
- Prohlížeč počítá nepřesně
* Uživatel může data v prohlížeči změnit
- Kvůli rychlosti
= Vše, co přijde z prohlížeče, je jen návrh.

?? Proč funkce košíku vracejí nový objekt?
* Jdou snadno otestovat a nic nezmění na dálku
- `localStorage` to vyžaduje
- Šetří paměť
= Stejný přístup používá React a další knihovny.

?? Kde začít příště s podobným projektem?
- U barev
* U dat a čistých funkcí
- U animací
= Když sedí výpočty, zobrazení je už jen poslední krok.
