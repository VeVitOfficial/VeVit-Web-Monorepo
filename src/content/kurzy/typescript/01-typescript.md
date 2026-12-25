@ Základy typů

=== typescript-01-proč-typescript 11

TypeScript je JavaScript s **typy**. U proměnných a funkcí řekneš, jaká data čekají, a překladač ohlásí chybu dřív, než program spustíš.

```typescript
function pozdrav(jmeno: string): string {
  return `Ahoj, ${jmeno.toUpperCase()}`;
}
console.log(pozdrav("Evo"));
```
```vystup
Ahoj, EVO
```

Zápis `jmeno: string` je typová anotace. Kdyby někdo napsal `pozdrav(42)`, editor to hned podtrhne: číslo nemá `toUpperCase`. V čistém JavaScriptu by chyba vyskočila až uživateli.

## Co tím získáš

- překlepy a zapomenuté hodnoty najdeš při psaní
- editor napovídá vlastnosti a parametry
- typy slouží jako dokumentace, která nezastará
- přejmenování ve velkém projektu je bezpečné

## Jak se spouští

Prohlížeč TypeScriptu nerozumí. Překladač `tsc` typy zkontroluje a **odstraní**, zbyde JavaScript.

```bash nespoustet
npm init -y
npm install --save-dev typescript
npx tsc --init
npx tsc
node app.js
```

Soubory mají příponu `.ts`. V nových projektech překlad řeší nástroje jako Vite. Node.js od verze 23.6 umí jednoduché soubory `.ts` spustit přímo, typy ale nekontroluje.

>! Typy existují jen při překladu. Data ze serveru za běhu nikdo nezkontroluje, to musíš udělat sám.

> V tomhle kurzu běží překladač přímo v prohlížeči. Chyby typů uvidíš po stisku tlačítka Spustit.

!! Doplň typy

Funkce počítá obsah obdélníku. Doplň typy parametrů i výsledku, ať překladač přestane hlásit chybu.

? Čísla mají typ `number`. Typ výsledku se píše za závorku s parametry.

```start
function obsah(a, b) {
  return a * b;
}
console.log(obsah(3, 4));
```
```reseni
function obsah(a: number, b: number): number {
  return a * b;
}
console.log(obsah(3, 4));
```
```testy
// test: Počítá obsah
eq(obsah(5, 6), 30);
// chybatypu: Text odmítne
obsah("5", 6);
// oktypu: Výsledek je číslo
const vysledek: number = obsah(1, 2);
```

!! Najdi chybu

Překladač odmítá program kvůli dvěma chybám. Oprav volání i překlep, definici funkce neměň.

? Druhý parametr má být číslo. Vlastnost textu je `length`.

```start
function zkrat(text: string, delka: number): string {
  return text.slice(0, delka);
}
const nazev = "TypeScript";
console.log(zkrat(nazev, "4"));
console.log(nazev.lenght);
```
```reseni
function zkrat(text: string, delka: number): string {
  return text.slice(0, delka);
}
const nazev = "TypeScript";
console.log(zkrat(nazev, 4));
console.log(nazev.length);
```
```testy
// test: Vypíše zkrácený text a délku
eq(logs, ["Type", "10"]);
```

?? Kdy TypeScript hlídá typy?
* Při překladu a psaní v editoru
- Při běhu v prohlížeči
- Při stahování stránky
= Ve výsledném JavaScriptu už žádné typy nejsou.

?? Co spustí prohlížeč?
- Soubor `.ts`
* Přeložený JavaScript
- Obojí
= Typy odstraní `tsc` nebo nástroj jako Vite.

?? Je platný JavaScript i platným zápisem TypeScriptu?
* Ano, TypeScript k němu typy přidává
- Ne, je to jiný jazyk
- Jen bez funkcí
= Kontrola typů ale může v takovém kódu najít chyby.

=== typescript-02-základní-typy 13

```typescript
const jmeno: string = "Eva";
const vek: number = 16;
const aktivni: boolean = true;
const znamky: number[] = [1, 2, 1];
console.log(jmeno, vek, aktivni, znamky);
```
```vystup
Eva 16 true [ 1, 2, 1 ]
```

Typ často psát nemusíš. TypeScript ho **odvodí** z hodnoty:

```typescript
let pocet = 5; // number
const mesta = ["Brno", "Praha"]; // string[]
console.log(pocet + 1, mesta.map((m) => m.length));
```
```vystup
6 [ 4, 5 ]
```

Anotuj parametry funkcí a prázdná pole, u ostatního nech odvození pracovat.

## Tuple

Pole s pevným počtem a typy prvků:

```typescript
const bod: [number, number] = [50.1, 14.4];
const [sirka, delka] = bod;
const zaznam: [jmeno: string, body: number] = ["Eva", 87];
console.log(sirka, delka, zaznam[0]);
```
```vystup
50.1 14.4 Eva
```

## Enum

Pojmenovaná sada hodnot:

```typescript
enum Stav {
  Nova = "nova",
  Hotova = "hotova",
}
const s: Stav = Stav.Nova;
console.log(s);
```
```vystup
nova
```

Dnes se místo něj častěji používá sjednocení textů `"nova" | "hotova"`, poznáš ho v lekci o uniích. Je kratší a po překladu po něm nic nezbude.

## Zvláštní typy

- `null` a `undefined` jsou samostatné typy. Hodnota, která může chybět, je `string | null`.
- `any` kontrolu vypne. Vyhni se mu.
- `unknown` je „nevím co“. Než hodnotu použiješ, musíš typ ověřit.
- `void` funkce nic nevrací.

>! `any` je nakažlivé: co z něj vypočítáš, je taky `any`. Když typ neznáš, použij `unknown`.

!! Správné typy

Proměnným doplň přesné typy místo `any`: souřadnice jsou dvojice čísel, štítky pole textů a poznámka text nebo `null`.

? `[number, number]`, `string[]` a `string | null`.

```start
let pozice: any = [10, 20];
let stitky: any = ["nové", "akce"];
let poznamka: any = null;
```
```reseni
let pozice: [number, number] = [10, 20];
let stitky: string[] = ["nové", "akce"];
let poznamka: string | null = null;
```
```testy
// chybatypu: Tři souřadnice odmítne
pozice = [1, 2, 3];
// chybatypu: Číslo mezi štítky odmítne
stitky.push(5);
// chybatypu: Číselnou poznámku odmítne
poznamka = 5;
// oktypu: Správné hodnoty projdou
pozice = [0, 0]; stitky.push("x"); poznamka = "text";
```

!! Průměr

Napiš funkci `prumer`, která vezme pole čísel a vrátí jejich průměr, nebo `null` pro prázdné pole. Uveď typ parametru i výsledku.

? Výsledek má typ `number | null`.

```start
function prumer(cisla: any) {
  return cisla.reduce((a: number, b: number) => a + b, 0) / cisla.length;
}
```
```reseni
function prumer(cisla: number[]): number | null {
  if (cisla.length === 0) return null;
  return cisla.reduce((a, b) => a + b, 0) / cisla.length;
}
```
```testy
// test: Průměr
eq(prumer([1, 2, 6]), 3);
// test: Prázdné pole
eq(prumer([]), null);
// chybatypu: Pole textů odmítne
prumer(["1"]);
// chybatypu: Výsledek může být null
const x: number = prumer([1]);
```

?? Jaký typ má `const x = "ahoj"` bez anotace?
- `any`
* TypeScript ho odvodí z hodnoty
- Žádný, je to chyba
= U `let` by odvodil `string`, u `const` dokonce přesně `"ahoj"`.

?? Čím se liší `unknown` od `any`?
- Ničím
* Hodnotu `unknown` musíš před použitím ověřit
- `unknown` je jen pro čísla
= `any` kontrolu úplně vypne.

?? Co je tuple?
* Pole s daným počtem prvků a typem každého z nich
- Neměnný objekt
- Druh smyčky
= Například `[string, number]`.

=== typescript-03-funkce-a-typy 12

```typescript
function cena(zaklad: number, dph: number = 21, mena?: string): string {
  const celkem = zaklad * (1 + dph / 100);
  return `${celkem.toFixed(0)} ${mena ?? "Kč"}`;
}
console.log(cena(100), cena(100, 12), cena(100, 21, "€"));
```
```vystup
121 Kč 112 Kč 121 €
```

- `dph = 21`: výchozí hodnota, typ si TypeScript odvodí
- `mena?`: nepovinný parametr, uvnitř má typ `string | undefined`

Nepovinné parametry stojí až za povinnými.

## Funkce jako hodnota

Typ funkce se píše šipkou:

```typescript
type Operace = (a: number, b: number) => number;

const secti: Operace = (a, b) => a + b;
function pouzij(op: Operace, x: number, y: number): number {
  return op(x, y);
}
console.log(pouzij(secti, 2, 3), pouzij((a, b) => a ** b, 2, 3));
```
```vystup
5 8
```

U `secti` typy parametrů psát nemusíš, znají se z `Operace`.

## Libovolný počet argumentů

```typescript
function spoj(oddelovac: string, ...casti: string[]): string {
  return casti.join(oddelovac);
}
console.log(spoj("-", "a", "b", "c"));
```
```vystup
a-b-c
```

## Návratový typ

TypeScript ho odvodí, ale u veřejných funkcí ho napiš. Chyba se pak ukáže uvnitř funkce, ne na deseti místech, kde ji voláš. `void` znamená, že výsledek nemá smysl číst.

**Přetížení** umožní, aby typ výsledku závisel na typu vstupu. Nejdřív vypíšeš varianty, pak společné tělo:

```typescript
function dvakrat(x: number): number;
function dvakrat(x: string): string;
function dvakrat(x: number | string) {
  return typeof x === "number" ? x * 2 : x + x;
}
console.log(dvakrat(4), dvakrat("ha"));
```
```vystup
8 haha
```

!! Uvítání

Napiš `uvitani(jmeno, osloveni)`. Oslovení je nepovinné, bez něj vrátí `Dobrý den, Eva`, s ním `Dobrý den, paní Eva`.

? Nepovinný parametr má za jménem otazník.

```start
function uvitani(jmeno: string, osloveni: string): string {
  return `Dobrý den, ${osloveni} ${jmeno}`;
}
```
```reseni
function uvitani(jmeno: string, osloveni?: string): string {
  return osloveni ? `Dobrý den, ${osloveni} ${jmeno}` : `Dobrý den, ${jmeno}`;
}
```
```testy
// test: Bez oslovení
eq(uvitani("Eva"), "Dobrý den, Eva");
// test: S oslovením
eq(uvitani("Eva", "paní"), "Dobrý den, paní Eva");
// oktypu: Druhý argument jde vynechat
uvitani("Jan");
// chybatypu: Jméno vynechat nejde
uvitani();
```

!! Typ callbacku

Napiš `opakuj(kolikrat, akce)`. Zavolá `akce` s pořadím 0, 1, 2… a vrátí pole výsledků. Callback bere číslo a vrací text.

? Parametr: `akce: (i: number) => string`.

```start
function opakuj(kolikrat: number, akce: any): string[] {
  return [akce(0)];
}
```
```reseni
function opakuj(kolikrat: number, akce: (i: number) => string): string[] {
  const vysledky: string[] = [];
  for (let i = 0; i < kolikrat; i++) {
    vysledky.push(akce(i));
  }
  return vysledky;
}
```
```testy
// test: Posbírá výsledky
eq(opakuj(3, (i) => `č. ${i}`), ["č. 0", "č. 1", "č. 2"]);
// test: Nulakrát
eq(opakuj(0, () => "x"), []);
// chybatypu: Callback musí vracet text
opakuj(2, (i: number) => i);
// chybatypu: Callback dostává číslo
opakuj(2, (i: string) => i);
```

?? Jaký typ má uvnitř funkce parametr `mena?: string`?
- `string`
* `string | undefined`
- `null`
= Volající ho mohl vynechat.

?? Co znamená návratový typ `void`?
* Výsledek funkce se nemá používat
- Funkce vrací `null`
- Funkce nikdy neskončí
= Funkce, která nikdy neskončí normálně, má typ `never`.

?? Jak zapíšeš typ funkce, která bere text a vrací číslo?
- `string: number`
* `(s: string) => number`
- `function<string, number>`
= Jméno parametru je povinné, ale na něm nezáleží.

=== typescript-04-objekty-a-interface 13

Tvar objektu popisuje `interface`:

```typescript
interface Produkt {
  readonly id: number;
  nazev: string;
  cena: number;
  popis?: string;
}

const pero: Produkt = { id: 1, nazev: "Pero", cena: 45 };
pero.cena = 50;
console.log(pero.nazev, pero.cena, pero.popis ?? "bez popisu");
```
```vystup
Pero 50 bez popisu
```

- `popis?` může chybět
- `readonly` jde nastavit jen při vytvoření. Hlídá to překladač, za běhu ne.

Když zapomeneš povinnou vlastnost nebo přidáš neznámou, překladač to ohlásí.

## Rozšíření

```typescript
interface Osoba {
  jmeno: string;
}
interface Zak extends Osoba {
  trida: string;
}
const eva: Zak = { jmeno: "Eva", trida: "2.B" };
console.log(eva.jmeno, eva.trida);
```
```vystup
Eva 2.B
```

## type, nebo interface?

`type` pojmenuje **jakýkoli** typ, nejen objekt:

```typescript nespoustet
type Id = number | string;
type Bod = { x: number; y: number };
```

Pro objekty jsou skoro rovnocenné. Obvyklá volba: `interface` pro objekty a třídy, `type` pro všechno ostatní. Hlavně buď důsledný.

## Záleží na tvaru, ne na jménu

```typescript
interface MaJmeno {
  jmeno: string;
}
function vypis(x: MaJmeno) {
  console.log(x.jmeno);
}
const pes = { jmeno: "Rek", vek: 3 };
vypis(pes);
```
```vystup
Rek
```

Pes o rozhraní `MaJmeno` neví, ale tvar mu odpovídá. Říká se tomu strukturální typování.

## Slovník

Objekt s předem neznámými klíči: `Record<string, number>`, nebo delší zápis `{ [klic: string]: number }`.

!! Popiš knihu

Vytvoř rozhraní `Kniha`: neměnné `isbn` (text), `nazev`, `stran` (číslo) a nepovinné `hodnoceni` (číslo). Funkci `popis` doplň typ parametru.

? `readonly isbn: string;` a `hodnoceni?: number;`

```start
interface Kniha {
}

function popis(k: any): string {
  return `${k.nazev} (${k.stran} s.)`;
}
```
```reseni
interface Kniha {
  readonly isbn: string;
  nazev: string;
  stran: number;
  hodnoceni?: number;
}

function popis(k: Kniha): string {
  return `${k.nazev} (${k.stran} s.)`;
}
```
```testy
// test: Popis knihy
eq(popis({ isbn: "1", nazev: "Babička", stran: 200 }), "Babička (200 s.)");
// oktypu: Hodnocení je nepovinné
const k1: Kniha = { isbn: "1", nazev: "A", stran: 1 }; const k2: Kniha = { isbn: "1", nazev: "A", stran: 1, hodnoceni: 5 };
// chybatypu: ISBN nejde změnit
const k3: Kniha = { isbn: "1", nazev: "A", stran: 1 }; k3.isbn = "2";
// chybatypu: Název je povinný
popis({ isbn: "1", stran: 1 });
```

!! Rozšířené rozhraní

Z `Zprava` odvoď `ObrazkovaZprava`, která má navíc `url` a nepovinný `popisek`. Funkce `nahled` vrátí popisek, a když chybí, `obrázek od AUTOR`.

? `interface ObrazkovaZprava extends Zprava { … }`

```start
interface Zprava {
  autor: string;
  cas: number;
}

function nahled(z: Zprava): string {
  return `obrázek od ${z.autor}`;
}
```
```reseni
interface Zprava {
  autor: string;
  cas: number;
}

interface ObrazkovaZprava extends Zprava {
  url: string;
  popisek?: string;
}

function nahled(z: ObrazkovaZprava): string {
  return z.popisek ?? `obrázek od ${z.autor}`;
}
```
```testy
// test: S popiskem i bez
eq(nahled({ autor: "Eva", cas: 1, url: "a.png", popisek: "Pes" }), "Pes");
eq(nahled({ autor: "Eva", cas: 1, url: "a.png" }), "obrázek od Eva");
// oktypu: Obrázková zpráva je i zpráva
const o: ObrazkovaZprava = { autor: "E", cas: 1, url: "x" }; const zp: Zprava = o;
// chybatypu: Adresa je povinná
nahled({ autor: "Eva", cas: 1 });
```

?? Co znamená `readonly`?
* Vlastnost jde nastavit jen při vytvoření objektu
- Vlastnost je tajná
- Objekt je za běhu zmrazený
= Za běhu objekt chrání až `Object.freeze`.

?? Co umí `type` a `interface` ne?
- Popsat objekt
* Pojmenovat unii, třeba `number | string`
- Nepovinné vlastnosti
= Rozhraní popisuje jen tvar objektů a funkcí.

?? Musí objekt říct, že rozhraní splňuje?
- Ano, přes `implements`
* Ne, stačí odpovídající tvar
- Jen u tříd
= TypeScript porovnává strukturu, ne jména.

=== typescript-05-unie-a-průniky 13

**Unie** říká „jedno z toho“, píše se svislítkem.

```typescript
type Velikost = "S" | "M" | "L";

function cenaPotisku(v: Velikost): number {
  return v === "L" ? 120 : 100;
}
console.log(cenaPotisku("L"), cenaPotisku("S"));
```
```vystup
120 100
```

Typu `"S"` se říká **literální**: jediná povolená hodnota. Překlep `"XL"` editor odmítne a správné možnosti sám nabídne.

## Zúžení

S unií `number | string` smíš dělat jen to, co umí obě možnosti. Po kontrole typu ale TypeScript ví, co přesně máš:

```typescript
function delka(x: string | number): number {
  if (typeof x === "string") return x.length;
  return String(x).length;
}
console.log(delka("ahoj"), delka(12345));
```
```vystup
4 5
```

## Rozlišená unie

Nejužitečnější vzor v TypeScriptu. Varianty mají společnou vlastnost s jinou hodnotou:

```typescript
type Stav =
  | { typ: "nacita" }
  | { typ: "hotovo"; data: string[] }
  | { typ: "chyba"; zprava: string };

function ukaz(s: Stav): string {
  switch (s.typ) {
    case "nacita":
      return "Načítám…";
    case "hotovo":
      return `${s.data.length} položek`;
    case "chyba":
      return `Chyba: ${s.zprava}`;
  }
}
console.log(ukaz({ typ: "hotovo", data: ["a", "b"] }));
console.log(ukaz({ typ: "chyba", zprava: "offline" }));
```
```vystup
2 položek
Chyba: offline
```

Nesmyslný stav „chyba i data zároveň“ ani nejde zapsat. A když přidáš čtvrtou variantu, překladač ukáže, kde ji zapomněl `switch` ošetřit.

## Průnik

`&` spojí typy dohromady, objekt musí splnit všechny:

```typescript
type SCasem = { vytvoreno: number };
type Clanek = { nadpis: string } & SCasem;
const c: Clanek = { nadpis: "Ahoj", vytvoreno: 2027 };
console.log(c);
```
```vystup
{ nadpis: "Ahoj", vytvoreno: 2027 }
```

!! Semafor

Vytvoř typ `Barva` s hodnotami `"červená"`, `"oranžová"`, `"zelená"` a funkci `dalsi(b)`, která vrátí následující barvu: červená → zelená → oranžová → červená.

? Unie literálů: `type Barva = "červená" | …`. Funkce bere i vrací `Barva`.

```start
type Barva = string;

function dalsi(b: Barva): Barva {
  return b;
}
```
```reseni
type Barva = "červená" | "oranžová" | "zelená";

function dalsi(b: Barva): Barva {
  if (b === "červená") return "zelená";
  if (b === "zelená") return "oranžová";
  return "červená";
}
```
```testy
// test: Celý cyklus
eq([dalsi("červená"), dalsi("zelená"), dalsi("oranžová")], ["zelená", "oranžová", "červená"]);
// chybatypu: Modrá neexistuje
dalsi("modrá");
// oktypu: Volání jde řetězit
dalsi(dalsi("zelená"));
```

!! Obsah tvarů

Vytvoř rozlišenou unii `Tvar`: `{ druh: "kruh", polomer }` nebo `{ druh: "obdelnik", a, b }`. Funkce `obsah` vrátí obsah tvaru.

? Rozhoduj přes `switch (t.druh)`. V každé větvi TypeScript ví, které vlastnosti existují.

```start
type Tvar = { druh: string; polomer?: number; a?: number; b?: number };

function obsah(t: Tvar): number {
  return 0;
}
```
```reseni
type Tvar =
  | { druh: "kruh"; polomer: number }
  | { druh: "obdelnik"; a: number; b: number };

function obsah(t: Tvar): number {
  switch (t.druh) {
    case "kruh":
      return Math.PI * t.polomer ** 2;
    case "obdelnik":
      return t.a * t.b;
  }
}
```
```testy
// test: Obdélník a kruh
eq(obsah({ druh: "obdelnik", a: 3, b: 4 }), 12); eq(obsah({ druh: "kruh", polomer: 1 }).toFixed(3), "3.142");
// chybatypu: Kruh bez poloměru
obsah({ druh: "kruh" });
// chybatypu: Kruh se stranou
obsah({ druh: "kruh", a: 1, b: 2 });
// chybatypu: Neznámý druh
obsah({ druh: "hvězda" });
```

?? Co znamená `string | number`?
* Text, nebo číslo
- Text a číslo zároveň
- Číslo zapsané jako text
= „Obojí zároveň“ vyjadřuje průnik `&`.

?? K čemu je společná vlastnost `typ` v rozlišené unii?
- Ke zrychlení
* TypeScript podle ní pozná, o kterou variantu jde
- Je povinná v každém objektu
= Po kontrole `s.typ === "chyba"` smíš číst `s.zprava`.

?? Co je literální typ?
- Dlouhý text
* Typ s jedinou konkrétní hodnotou, třeba `"S"`
- Typ pro šablony
= Spojením literálů přes `|` vznikne výčet povolených hodnot.

@ Objekty a obecné typy

=== typescript-06-třídy-a-oop 14

Vlastnosti třídy se deklarují i s typem a můžeš určit, kdo na ně smí.

```typescript
class Ucet {
  private zustatek = 0;

  constructor(public readonly majitel: string) {}

  vloz(kc: number): void {
    if (kc <= 0) throw new RangeError("Vklad musí být kladný");
    this.zustatek += kc;
  }
  stav(): number {
    return this.zustatek;
  }
}
const u = new Ucet("Eva");
u.vloz(500);
console.log(u.majitel, u.stav());
```
```vystup
Eva 500
```

- `public`: přístupné všude (výchozí)
- `private`: jen uvnitř třídy
- `protected`: i v potomcích

Slovo `public` přímo v parametru konstruktoru vytvoří vlastnost a rovnou ji naplní.

>! `private` hlídá jen překladač. Skutečně nedostupná je až vlastnost s mřížkou: `#zustatek`.

## Splnění rozhraní

`implements` ověří, že třída má vše, co rozhraní slibuje:

```typescript
interface Tisknutelne {
  vytiskni(): string;
}
class Faktura implements Tisknutelne {
  constructor(private cislo: number) {}
  vytiskni(): string {
    return `Faktura č. ${this.cislo}`;
  }
}
const veci: Tisknutelne[] = [new Faktura(7)];
console.log(veci.map((v) => v.vytiskni()));
```
```vystup
[ "Faktura č. 7" ]
```

## Abstraktní třída

Rozpracovaný základ. Nejde z ní vytvořit objekt a potomci musí doplnit označené metody.

```typescript
abstract class Zvire {
  constructor(protected jmeno: string) {}
  abstract zvuk(): string;
  predstav(): string {
    return `${this.jmeno} dělá ${this.zvuk()}`;
  }
}
class Pes extends Zvire {
  override zvuk(): string {
    return "haf";
  }
}
console.log(new Pes("Rek").predstav());
```
```vystup
Rek dělá haf
```

Slovo `override` ohlídá, že metodu rodiče opravdu přepisuješ a neudělal jsi překlep.

!! Teploměr

Napiš třídu `Teplomer` s neměnným veřejným `misto` (z konstruktoru), soukromým seznamem měření, metodou `zapis(c)` a `maximum()`, která vrátí nejvyšší hodnotu nebo `null`.

? `constructor(public readonly misto: string) {}` a `private mereni: number[] = [];`

```start
class Teplomer {
  misto = "";
  mereni: number[] = [];
}
```
```reseni
class Teplomer {
  private mereni: number[] = [];

  constructor(public readonly misto: string) {}

  zapis(c: number): void {
    this.mereni.push(c);
  }
  maximum(): number | null {
    return this.mereni.length ? Math.max(...this.mereni) : null;
  }
}
```
```testy
// test: Najde maximum
const t = new Teplomer("Brno"); eq(t.maximum(), null); t.zapis(-5); t.zapis(-2); eq([t.maximum(), t.misto], [-2, "Brno"]);
// chybatypu: Měření jsou soukromá
new Teplomer("x").mereni;
// chybatypu: Místo nejde změnit
new Teplomer("x").misto = "y";
// oktypu: Místo jde číst
const m: string = new Teplomer("x").misto;
```

!! Platby

Doplň abstraktní třídu `Platba` s metodou `poplatek(castka)` a hotovou metodou `celkem(castka)`. Potomci: `Kartou` má poplatek 1 % z částky, `Dobirka` vždy 40.

? `abstract poplatek(castka: number): number;` a `celkem` ji zavolá přes `this`.

```start
class Platba {
  celkem(castka: number): number {
    return castka;
  }
}
```
```reseni
abstract class Platba {
  abstract poplatek(castka: number): number;

  celkem(castka: number): number {
    return castka + this.poplatek(castka);
  }
}

class Kartou extends Platba {
  override poplatek(castka: number): number {
    return castka * 0.01;
  }
}

class Dobirka extends Platba {
  override poplatek(): number {
    return 40;
  }
}
```
```testy
// test: Celkové ceny
eq([new Kartou().celkem(1000), new Dobirka().celkem(1000)], [1010, 1040]);
// chybatypu: Abstraktní třídu nejde vytvořit
new Platba();
// oktypu: Obě jsou platby
const p: Platba[] = [new Kartou(), new Dobirka()];
```

?? Kde je dostupná vlastnost `protected`?
- Všude
* Ve třídě a jejích potomcích
- Jen ve třídě
= Jen ve třídě samotné je `private`.

?? Co dělá `constructor(public jmeno: string) {}`?
* Vytvoří vlastnost `jmeno` a uloží do ní argument
- Jen přijme parametr
- Vytvoří statickou proměnnou
= Ušetří deklaraci i přiřazení.

?? Co jde s abstraktní třídou?
- Vytvořit z ní objekt
* Odvodit od ní potomka
- Nic, je to komentář
= Potomek musí doplnit všechny abstraktní metody.

=== typescript-07-generika 15

Funkce vrátí první prvek pole. Jaký typ má výsledek? Záleží na poli. **Generikum** je typ jako parametr, píše se do lomených závorek:

```typescript
function prvni<T>(pole: T[]): T | undefined {
  return pole[0];
}
const a = prvni([10, 20]); // number | undefined
const b = prvni(["x", "y"]); // string | undefined
console.log(a?.toFixed(1), b?.toUpperCase());
```
```vystup
10.0 X
```

`T` doplní TypeScript sám podle argumentu. S `any` by se informace o typu ztratila.

## Víc parametrů

```typescript
function dvojice<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
const [jmeno, vek] = dvojice("Eva", 16);
console.log(jmeno.length, vek + 1);
```
```vystup
3 17
```

## Omezení

Uvnitř funkce o `T` nic nevíš. Když od něj něco potřebuješ, řekni si o to přes `extends`:

```typescript
function nejdelsi<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
console.log(nejdelsi("kočka", "pes"), nejdelsi([1], [1, 2]));
```
```vystup
kočka [ 1, 2 ]
```

Častý případ je klíč objektu:

```typescript
function hodnoty<T, K extends keyof T>(pole: T[], klic: K): T[K][] {
  return pole.map((x) => x[klic]);
}
const lide = [{ jmeno: "Eva", vek: 16 }, { jmeno: "Jan", vek: 20 }];
console.log(hodnoty(lide, "jmeno"), hodnoty(lide, "vek"));
```
```vystup
[ "Eva", "Jan" ] [ 16, 20 ]
```

`keyof T` je unie názvů vlastností. Neexistující klíč překladač odmítne.

## Generické typy a výchozí hodnota

```typescript
interface Odpoved<T = string> {
  ok: boolean;
  data: T;
}
const text: Odpoved = { ok: true, data: "ahoj" };
const cisla: Odpoved<number[]> = { ok: true, data: [1, 2] };
console.log(text.data, cisla.data.length);
```
```vystup
ahoj 2
```

> Generikum použij, když typ spojuje víc míst, třeba vstup a výstup. Pokud se `T` objeví jen jednou, nejspíš ho nepotřebuješ.

!! Poslední prvek

Napiš generickou funkci `posledni`, která vrátí poslední prvek pole, nebo `undefined`. Typ prvku musí zůstat zachovaný.

? `function posledni<T>(pole: T[]): T | undefined`

```start
function posledni(pole: any[]): any {
  return pole[0];
}
```
```reseni
function posledni<T>(pole: T[]): T | undefined {
  return pole[pole.length - 1];
}
```
```testy
// test: Poslední prvek
eq([posledni([1, 2, 3]), posledni(["a"]), posledni([])], [3, "a", undefined]);
// oktypu: Typ zůstane zachovaný
const s: string | undefined = posledni(["a", "b"]);
// chybatypu: Z pole textů není číslo
const n: number | undefined = posledni(["a", "b"]);
```

!! Seskupení

Napiš `seskup(pole, klic)`. Dostane pole objektů a název vlastnosti a vrátí `Map`, kde pod každou hodnotou je pole objektů. Neexistující vlastnost musí překladač odmítnout.

? `<T, K extends keyof T>(pole: T[], klic: K): Map<T[K], T[]>`

```start
function seskup(pole: any[], klic: string): Map<any, any[]> {
  return new Map();
}
```
```reseni
function seskup<T, K extends keyof T>(pole: T[], klic: K): Map<T[K], T[]> {
  const skupiny = new Map<T[K], T[]>();
  for (const x of pole) {
    const skupina = skupiny.get(x[klic]) ?? [];
    skupina.push(x);
    skupiny.set(x[klic], skupina);
  }
  return skupiny;
}
```
```testy
// test: Roztřídí podle vlastnosti
const m = seskup([{ j: "Eva", t: "A" }, { j: "Jan", t: "B" }, { j: "Iva", t: "A" }], "t");
eq(m.get("A").map((x) => x.j), ["Eva", "Iva"]); eq(m.size, 2);
// chybatypu: Neznámá vlastnost
seskup([{ a: 1 }], "b");
// chybatypu: Klíče mají typ vlastnosti
seskup([{ a: 1 }], "a").get("text");
```

?? Kdo obvykle doplní konkrétní typ za `T`?
- Vždy programátor
* TypeScript podle argumentů
- Prohlížeč
= Ručně ho zapíšeš, jen když ho není z čeho odvodit.

?? Co znamená `T extends { length: number }`?
- `T` je potomek třídy
* `T` musí mít číselnou vlastnost `length`
- `T` je pole
= Vyhoví text, pole i vlastní objekt s délkou.

?? Co je `keyof Osoba`?
* Unie názvů vlastností typu `Osoba`
- Pole hodnot
- První vlastnost
= Pro `{ jmeno, vek }` je to `"jmeno" | "vek"`.

=== typescript-08-utility-types 12

TypeScript má hotové typy, které z jednoho typu odvodí jiný. Nemusíš tak popisovat totéž dvakrát.

```typescript
interface Uzivatel {
  id: number;
  jmeno: string;
  email: string;
  telefon?: string;
}

function uprav(u: Uzivatel, zmeny: Partial<Uzivatel>): Uzivatel {
  return { ...u, ...zmeny };
}
console.log(uprav({ id: 1, jmeno: "Eva", email: "e@x.cz" }, { jmeno: "Eva Malá" }));
```
```vystup
{ id: 1, jmeno: "Eva Malá", email: "e@x.cz" }
```

- `Partial<T>`: všechny vlastnosti nepovinné
- `Required<T>`: všechny povinné
- `Readonly<T>`: všechny jen pro čtení
- `Pick<T, "a" | "b">`: jen vybrané
- `Omit<T, "a">`: všechny kromě uvedených
- `Record<K, V>`: objekt s klíči `K` a hodnotami `V`

```typescript
interface Uzivatel {
  id: number;
  jmeno: string;
  email: string;
}
type NovyUzivatel = Omit<Uzivatel, "id">;
type Vizitka = Pick<Uzivatel, "jmeno" | "email">;

let dalsiId = 1;
const vytvor = (u: NovyUzivatel): Uzivatel => ({ id: dalsiId++, ...u });
const v: Vizitka = vytvor({ jmeno: "Jan", email: "j@x.cz" });
console.log(v);
```
```vystup
{ id: 1, jmeno: "Jan", email: "j@x.cz" }
```

`Vizitka` při vypsání ukáže i `id`. Typy nic nemažou, jen omezují, co smíš použít.

## Record

```typescript
type Den = "po" | "ut" | "st";
const hodin: Record<Den, number> = { po: 6, ut: 7, st: 5 };
console.log(hodin.ut);
```
```vystup
7
```

Zapomenutý den překladač ohlásí.

## Práce s uniemi a funkcemi

- `Exclude<"a" | "b", "a">` je `"b"`
- `NonNullable<string | null>` je `string`
- `ReturnType<typeof f>` typ výsledku funkce, `Parameters<typeof f>` jejích parametrů
- `Awaited<Promise<number>>` je `number`

`typeof hodnota` v místě typu znamená „typ této hodnoty“.

!! Úprava článku

Z rozhraní `Clanek` odvoď `NovyClanek` (bez `id` a `vytvoreno`) a `ZmenaClanku` (nepovinný `nadpis` a `text`, nic jiného). Nevypisuj vlastnosti znovu.

? `Omit<Clanek, "id" | "vytvoreno">` a `Partial<Pick<…>>` nebo `Partial<NovyClanek>`.

```start
interface Clanek {
  id: number;
  nadpis: string;
  text: string;
  vytvoreno: string;
}
type NovyClanek = Clanek;
type ZmenaClanku = Clanek;
```
```reseni
interface Clanek {
  id: number;
  nadpis: string;
  text: string;
  vytvoreno: string;
}
type NovyClanek = Omit<Clanek, "id" | "vytvoreno">;
type ZmenaClanku = Partial<NovyClanek>;
```
```testy
// oktypu: Nový článek bez id
const n: NovyClanek = { nadpis: "A", text: "B" };
// chybatypu: Text je u nového článku povinný
const n2: NovyClanek = { nadpis: "A" };
// oktypu: Změna může být částečná
const z: ZmenaClanku = { text: "C" }; const z2: ZmenaClanku = {};
// chybatypu: Id měnit nejde
const z3: ZmenaClanku = { id: 5 };
```

!! Překlady

Vytvoř typ `Jazyk` (`"cs"`, `"en"`, `"de"`) a objekt `pozdravy` typu `Record`, který má text pro každý jazyk. Funkce `pozdrav(j)` ho vrátí.

? `const pozdravy: Record<Jazyk, string> = { … }`

```start
type Jazyk = string;
const pozdravy: Record<Jazyk, string> = { cs: "Ahoj" };

function pozdrav(j: Jazyk): string {
  return pozdravy[j];
}
```
```reseni
type Jazyk = "cs" | "en" | "de";
const pozdravy: Record<Jazyk, string> = { cs: "Ahoj", en: "Hello", de: "Hallo" };

function pozdrav(j: Jazyk): string {
  return pozdravy[j];
}
```
```testy
// test: Každý jazyk má pozdrav
eq(["cs", "en", "de"].every((j) => typeof pozdrav(j) === "string" && pozdrav(j).length > 0), true);
// chybatypu: Neznámý jazyk
pozdrav("fr");
// chybatypu: Chybějící jazyk
const p: typeof pozdravy = { cs: "a", en: "b" };
```

?? Co udělá `Partial<T>`?
- Vybere polovinu vlastností
* Udělá všechny vlastnosti nepovinné
- Odstraní `null`
= Hodí se na funkce, které upravují jen část objektu.

?? Jak získáš typ bez vlastnosti `heslo`?
* `Omit<Uzivatel, "heslo">`
- `Pick<Uzivatel, "heslo">`
- `Exclude<Uzivatel, "heslo">`
= `Exclude` pracuje s uniemi, ne s vlastnostmi objektu.

?? Odstraní `Omit` vlastnost i z objektu za běhu?
- Ano
* Ne, mění jen typ
- Jen u `const`
= Z dat ji musíš odebrat sám, například přes `const { heslo, ...zbytek } = u`.

@ Pokročilé typy

=== typescript-09-pokročilé-typy 15

Typy se dají i počítat. Většinou je jen používáš z knihoven, ale vyplatí se umět je přečíst.

## Mapované typy

Projdou vlastnosti jednoho typu a vyrobí jiný. Takhle je napsaný `Partial`:

```typescript
type Volitelny<T> = { [K in keyof T]?: T[K] };
type Prepinace<T> = { [K in keyof T]: boolean };

interface Nastaveni {
  tema: string;
  hlasitost: number;
}
const zmena: Volitelny<Nastaveni> = { hlasitost: 5 };
const upraveno: Prepinace<Nastaveni> = { tema: false, hlasitost: true };
console.log(zmena, upraveno);
```
```vystup
{ hlasitost: 5 } { tema: false, hlasitost: true }
```

Znaménkem modifikátor odebereš: `-readonly` nebo `-?`. Klíče jde i přejmenovat:

```typescript
type Gettery<T> = { [K in keyof T & string as `get${Capitalize<K>}`]: () => T[K] };
const g: Gettery<{ jmeno: string; vek: number }> = {
  getJmeno: () => "Eva",
  getVek: () => 16,
};
console.log(g.getJmeno(), g.getVek());
```
```vystup
Eva 16
```

## Podmíněné typy

`A extends B ? X : Y` je podmínka v typech.

```typescript
type Prvek<T> = T extends (infer U)[] ? U : T;

const a: Prvek<string[]> = "text";
const b: Prvek<number> = 5;
console.log(a, b);
```
```vystup
text 5
```

`infer U` znamená „zjisti tento typ a pojmenuj ho `U`“. Stejně funguje `ReturnType`:

```typescript nespoustet
type Vysledek<F> = F extends (...args: any[]) => infer R ? R : never;
```

Na unii se podmínka použije pro každou část zvlášť. `never` z ní zmizí, proto `Exclude<T, U>` je jen `T extends U ? never : T`.

## Kdy přestat

>! Typ, kterému po měsíci nerozumíš ani ty, víc škodí než pomáhá. Nejdřív zkus obyčejné rozhraní nebo unii.

!! Nullable

Napiš mapovaný typ `Nullable<T>`, ve kterém každá vlastnost smí být i `null`, a funkci `prazdny`, která ze seznamu klíčů udělá objekt se samými `null`.

? `{ [K in keyof T]: T[K] | null }`

```start
type Nullable<T> = T;

function prazdny(klice: string[]): Record<string, null> {
  return {};
}
```
```reseni
type Nullable<T> = { [K in keyof T]: T[K] | null };

function prazdny(klice: string[]): Record<string, null> {
  const o: Record<string, null> = {};
  for (const k of klice) o[k] = null;
  return o;
}
```
```testy
// test: Objekt samých null
eq(prazdny(["a", "b"]), { a: null, b: null });
// oktypu: Vlastnost smí být null
const f: Nullable<{ jmeno: string; vek: number }> = { jmeno: null, vek: 5 };
// chybatypu: Vlastnost nesmí chybět
const f2: Nullable<{ jmeno: string; vek: number }> = { jmeno: null };
// chybatypu: Jiný typ neprojde
const f3: Nullable<{ vek: number }> = { vek: "5" };
```

!! Rozbal Promise

Napiš podmíněný typ `Rozbal<T>`: z `Promise<X>` vrátí `X`, jiný typ nechá být.

? `T extends Promise<infer X> ? X : T`

```start
type Rozbal<T> = T;
```
```reseni
type Rozbal<T> = T extends Promise<infer X> ? X : T;
```
```testy
// oktypu: Z Promise zbude hodnota
const a: Rozbal<Promise<number>> = 5; const b: Rozbal<string> = "x";
// chybatypu: Promise s číslem není text
const c: Rozbal<Promise<number>> = "x";
// chybatypu: Obyčejný typ zůstane
const d: Rozbal<string> = 5;
```

?? Co dělá `[K in keyof T]`?
- Projde hodnoty objektu za běhu
* Projde názvy vlastností typu `T`
- Vytvoří pole klíčů
= Výsledkem je nový typ, za běhu se neděje nic.

?? K čemu je `infer`?
* Uvnitř podmínky pojmenuje typ, který TypeScript zjistí
- Vypne kontrolu
- Vytvoří proměnnou
= Používá se jen v podmíněných typech.

?? Co je `Exclude<"a" | "b" | "c", "a">`?
- `"a"`
* `"b" | "c"`
- `never`
= Části, které vyhoví podmínce, se změní na `never` a z unie zmizí.

=== typescript-10-type-guards 13

Zúžení typu (type guard) je kontrola za běhu, které rozumí i překladač.

```typescript
function popis(x: string | number | Date | string[]): string {
  if (typeof x === "string") return `text o ${x.length} znacích`;
  if (typeof x === "number") return `číslo ${x.toFixed(1)}`;
  if (x instanceof Date) return `rok ${x.getFullYear()}`;
  return `pole s ${x.length} prvky`;
}
console.log(popis("ahoj"), popis(3), popis(new Date(2027, 0, 1)), popis(["a"]));
```
```vystup
text o 4 znacích číslo 3.0 rok 2027 pole s 1 prvky
```

- `typeof` pro základní typy
- `instanceof` pro třídy
- `Array.isArray(x)` pro pole
- `"klic" in x` podle vlastnosti

```typescript
type Kocka = { mnoukni(): string };
type Pes = { stekni(): string };
const ozvi = (z: Kocka | Pes) => ("mnoukni" in z ? z.mnoukni() : z.stekni());
console.log(ozvi({ stekni: () => "haf" }));
```
```vystup
haf
```

>! `typeof null` je `"object"`. Při ověřování objektu vždy přidej `x !== null`.

## Vlastní kontrola

Návratový typ `x is Typ` řekne překladači, co znamená `true`:

```typescript
interface Uzivatel {
  jmeno: string;
  vek: number;
}
function jeUzivatel(x: unknown): x is Uzivatel {
  return (
    typeof x === "object" && x !== null &&
    "jmeno" in x && typeof x.jmeno === "string" &&
    "vek" in x && typeof x.vek === "number"
  );
}
const data: unknown = JSON.parse('{"jmeno":"Eva","vek":16}');
if (jeUzivatel(data)) console.log(data.jmeno.toUpperCase());
```
```vystup
EVA
```

Tohle patří na hranici programu: na data ze serveru, z formuláře, z `localStorage`. Uvnitř už se na typy můžeš spolehnout. Na větší data existuje knihovna Zod, která z jednoho popisu udělá kontrolu i typ.

>! Zápis `data as Uzivatel` nic nekontroluje. Jen překladači řekneš „věř mi“. Když se pleteš, program spadne později a jinde.

## Nic nezapomenout

Proměnná typu `never` nemůže mít žádnou hodnotu. V poslední větvi tak hlídá, že jsi ošetřil vše: `const zbytek: never = x;`. Po přidání nové varianty překladač ukáže přesně sem.

!! Součet čehokoli

Napiš `soucet(x)`, kde `x` je číslo, text s číslem nebo pole čísel. Vrátí číslo. Neplatný text dá 0.

? `typeof x === "number"`, `typeof x === "string"` a zbývá pole. `Number("abc")` je `NaN`.

```start
function soucet(x: number | string | number[]): number {
  return Number(x);
}
```
```reseni
function soucet(x: number | string | number[]): number {
  if (typeof x === "number") return x;
  if (typeof x === "string") {
    const n = Number(x);
    return Number.isNaN(n) ? 0 : n;
  }
  return x.reduce((a, b) => a + b, 0);
}
```
```testy
// test: Číslo a text
eq([soucet(5), soucet("7"), soucet("abc")], [5, 7, 0]);
// test: Pole
eq([soucet([1, 2, 3]), soucet([])], [6, 0]);
```

!! Ověř data ze serveru

Napiš type guard `jeProdukt(x)` pro rozhraní `Produkt` a funkci `nacti(json)`, která text převede a vrátí produkt. Neplatná data vyhodí `Error`.

? `function jeProdukt(x: unknown): x is Produkt`. Nezapomeň na `null`.

```start
interface Produkt {
  nazev: string;
  cena: number;
}

function jeProdukt(x: unknown): boolean {
  return true;
}

function nacti(json: string): Produkt {
  return JSON.parse(json) as Produkt;
}
```
```reseni
interface Produkt {
  nazev: string;
  cena: number;
}

function jeProdukt(x: unknown): x is Produkt {
  return (
    typeof x === "object" && x !== null &&
    "nazev" in x && typeof x.nazev === "string" &&
    "cena" in x && typeof x.cena === "number"
  );
}

function nacti(json: string): Produkt {
  const data: unknown = JSON.parse(json);
  if (!jeProdukt(data)) throw new Error("Neplatný produkt");
  return data;
}
```
```testy
// test: Platný produkt
eq(nacti('{"nazev":"Pero","cena":5}'), { nazev: "Pero", cena: 5 });
// test: Neplatná data
for (const j of ["null", "5", "{}", '{"nazev":"A","cena":"5"}']) throws(() => nacti(j));
// oktypu: Po kontrole zná vlastnosti
const x: unknown = 1; if (jeProdukt(x)) { const c: number = x.cena; }
```

?? Co znamená návratový typ `x is Uzivatel`?
* Když funkce vrátí `true`, je `x` typu `Uzivatel`
- Funkce vrací uživatele
- `x` se převede na uživatele
= Překladač pak uvnitř podmínky typ zná.

?? Co udělá `data as Uzivatel` za běhu?
- Zkontroluje data
- Převede je
* Nic
= Je to jen tvrzení pro překladač.

?? Jak ověříš, že je hodnota pole?
- `typeof x === "array"`
* `Array.isArray(x)`
- `x is array`
= `typeof` pro pole vrátí `"object"`.

=== typescript-11-decorátory 13

Dekorátor je funkce, která upraví třídu nebo její část. Zapisuje se zavináčem nad ni. Potkáš je hlavně ve frameworcích Angular a NestJS.

```typescript
function loguj<This, Args extends unknown[], R>(
  puvodni: (this: This, ...args: Args) => R,
  kontext: ClassMethodDecoratorContext,
) {
  return function (this: This, ...args: Args): R {
    console.log(`→ ${String(kontext.name)}(${args.join(", ")})`);
    return puvodni.apply(this, args);
  };
}

class Kalkulacka {
  @loguj
  secti(a: number, b: number): number {
    return a + b;
  }
}
console.log(new Kalkulacka().secti(2, 3));
```
```vystup
→ secti(2, 3)
5
```

Dekorátor dostane původní metodu a `kontext` s jejím jménem a druhem. Co vrátí, to metodu nahradí. Typové parametry zařídí, že nová funkce má stejný tvar jako stará.

## S nastavením

Když má dekorátor parametry, napiš funkci, která ho **vrátí**:

```typescript
function predpona(text: string) {
  return function <This>(puvodni: (this: This) => string, _k: ClassMethodDecoratorContext) {
    return function (this: This): string {
      return text + puvodni.call(this);
    };
  };
}
class Uzivatel {
  constructor(private jmeno: string) {}
  @predpona("Ahoj, ")
  pozdrav(): string {
    return this.jmeno;
  }
}
console.log(new Uzivatel("Evo").pozdrav());
```
```vystup
Ahoj, Evo
```

## Vlastnost a třída

```typescript
const registr: string[] = [];
function registruj(_trida: unknown, kontext: ClassDecoratorContext) {
  registr.push(String(kontext.name));
}
function minimum(min: number) {
  return (_: undefined, _k: ClassFieldDecoratorContext) => (hodnota: number) => Math.max(min, hodnota);
}

@registruj
class Hrac {
  @minimum(1) uroven = -5;
}
console.log(registr, new Hrac().uroven);
```
```vystup
[ "Hrac" ] 1
```

U vlastnosti dekorátor vrací funkci, která upraví počáteční hodnotu.

>! Existují dvě verze. Tahle je standardní, od TypeScriptu 5. Angular a NestJS používají starší s volbou `experimentalDecorators` a jinými parametry. Návody z internetu proto často nesedí.

!! Počítadlo volání

Napiš dekorátor metody `pocitej`, který při každém zavolání zvýší hodnotu v objektu `volani` pod jménem metody. Metoda má jinak fungovat stejně.

? `volani[jmeno] = (volani[jmeno] ?? 0) + 1` a potom `return puvodni.apply(this, args)`.

```start
const volani: Record<string, number> = {};

function pocitej<This, Args extends unknown[], R>(
  puvodni: (this: This, ...args: Args) => R,
  kontext: ClassMethodDecoratorContext,
) {
  return puvodni;
}

class Hra {
  body = 0;
  @pocitej
  skoruj(n: number): number {
    this.body += n;
    return this.body;
  }
}
```
```reseni
const volani: Record<string, number> = {};

function pocitej<This, Args extends unknown[], R>(
  puvodni: (this: This, ...args: Args) => R,
  kontext: ClassMethodDecoratorContext,
) {
  const jmeno = String(kontext.name);
  return function (this: This, ...args: Args): R {
    volani[jmeno] = (volani[jmeno] ?? 0) + 1;
    return puvodni.apply(this, args);
  };
}

class Hra {
  body = 0;
  @pocitej
  skoruj(n: number): number {
    this.body += n;
    return this.body;
  }
}
```
```testy
// test: Metoda funguje a volání se počítají
const h = new Hra(); eq([h.skoruj(2), h.skoruj(3)], [2, 5]); eq(volani.skoruj, 2);
// chybatypu: Typy metody zůstaly
new Hra().skoruj("5");
```

!! Zaokrouhlení

Napiš dekorátor vlastnosti `zaokrouhli(mist)`, který počáteční číslo zaokrouhlí na daný počet desetinných míst.

? Stejná stavba jako `minimum`. Zaokrouhlení: `Number(hodnota.toFixed(mist))`.

```start
function zaokrouhli(mist: number) {
  return (_: undefined, _k: ClassFieldDecoratorContext) => (hodnota: number) => hodnota;
}

class Mereni {
  @zaokrouhli(2) teplota = 21.4567;
  @zaokrouhli(0) vlhkost = 54.6;
}
```
```reseni
function zaokrouhli(mist: number) {
  return (_: undefined, _k: ClassFieldDecoratorContext) => (hodnota: number) => Number(hodnota.toFixed(mist));
}

class Mereni {
  @zaokrouhli(2) teplota = 21.4567;
  @zaokrouhli(0) vlhkost = 54.6;
}
```
```testy
// test: Hodnoty jsou zaokrouhlené
const m = new Mereni(); eq([m.teplota, m.vlhkost], [21.46, 55]);
// test: Dekorátor zůstal použitý
assert((kod.match(/@zaokrouhli/g) || []).length === 2);
```

?? Co je dekorátor?
- Komentář nad třídou
* Funkce, která upraví třídu, metodu nebo vlastnost
- Druh dědičnosti
= Zavináč ji na dané místo použije.

?? Jak napsat dekorátor s parametrem `@limit(5)`?
* Funkce `limit` vrátí samotný dekorátor
- Parametr se předá metodě
- Nejde to
= Nejdřív se zavolá `limit(5)` a její výsledek se použije jako dekorátor.

?? Proč dekorátor z návodu pro NestJS nemusí fungovat jinde?
- Je placený
* Používá starší verzi zapnutou přes `experimentalDecorators`
- Funguje jen na serveru
= Obě verze mají jiné parametry.

=== typescript-12-namespaces-a-moduly 11

Každý soubor s `import` nebo `export` je modul. Typy se exportují stejně jako hodnoty.

```typescript nespoustet
// tvary.ts
export interface Bod {
  x: number;
  y: number;
}
export const vzdalenost = (a: Bod, b: Bod): number => Math.hypot(a.x - b.x, a.y - b.y);
```

```typescript nespoustet
// app.ts
import { vzdalenost, type Bod } from "./tvary.js";
```

Slovo `type` říká, že jde jen o typ a po překladu má import zmizet. Nástroje, které překládají soubory po jednom, ho potřebují.

>! V Node.js se v importu píše přípona **výsledného** souboru, tedy `.js`, i když zdroj je `.ts`. Nástroje jako Vite příponu nevyžadují.

## Barrel

Soubor `index.ts`, který znovu vyveze obsah složky:

```typescript nespoustet
// tvary/index.ts
export * from "./bod.js";
export { Kruh } from "./kruh.js";
export type { Barva } from "./barva.js";
```

Jinde pak stačí `import { Kruh, vzdalenost } from "./tvary/index.js"`. Barrely nepřeháněj, ve velkých projektech zpomalují překlad.

## Namespace

Starší způsob seskupení, ještě z doby před moduly:

```typescript
namespace Matematika {
  export const PI2 = Math.PI * 2;
  const tajne = 42;
  export function obvod(r: number): number {
    return PI2 * r;
  }
}
console.log(Matematika.obvod(1).toFixed(2));
```
```vystup
6.28
```

Co není exportované, zvenku nevidíš. V novém kódu používej moduly. Namespace uvidíš v souborech s popisem starších knihoven.

## Typy pro knihovny

Knihovny napsané v JavaScriptu mají typy v souborech `.d.ts`. Buď je dodávají samy, nebo se instalují zvlášť: `npm i -D @types/express`.

!![fill:typescript] Import typu

Soubor `uzivatel.js` ve stejné složce exportuje rozhraní `Uzivatel`. Napiš řádek, který importuje **jen typ**.

? `import type { … } from "…";`

```reseni
import type { Uzivatel } from "./uzivatel.js";
```
```prijmi
/import type ?\{ ?Uzivatel ?\} ?from ?["']\.\/uzivatel(\.js|\.ts)?["'];?/
/import ?\{ ?type Uzivatel ?\} ?from ?["']\.\/uzivatel(\.js|\.ts)?["'];?/
```

!! Jmenný prostor

Zabal obě funkce do `namespace Text`. Zvenku má být vidět `Text.nadpis` a `Text.zkrat`, pomocná `velke` ne.

? Co má být vidět, dostane `export`.

```start
function velke(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function nadpis(s: string): string {
  return `== ${velke(s)} ==`;
}
function zkrat(s: string, n: number): string {
  return s.length > n ? s.slice(0, n) + "…" : s;
}
```
```reseni
namespace Text {
  function velke(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  export function nadpis(s: string): string {
    return `== ${velke(s)} ==`;
  }
  export function zkrat(s: string, n: number): string {
    return s.length > n ? s.slice(0, n) + "…" : s;
  }
}
```
```testy
// test: Funkce v prostoru
eq([Text.nadpis("ahoj"), Text.zkrat("abcdef", 3)], ["== Ahoj ==", "abc…"]);
// chybatypu: Pomocná funkce není vidět
Text.velke("a");
```

?? Co udělá `import type`?
- Načte soubor dvakrát
* Naimportuje jen typ a po překladu zmizí
- Převede hodnotu na typ
= Do výsledného JavaScriptu se nic nedostane.

?? Co je barrel?
* Soubor, který znovu exportuje obsah jiných modulů
- Knihovna s typy
- Zkomprimovaný balíček
= Obvykle `index.ts` ve složce.

?? Co použít v novém projektu?
- `namespace`
* Moduly s `import` a `export`
- Globální proměnné
= Moduly jsou standard JavaScriptu.

=== typescript-13-configurace 12

Nastavení překladače je v souboru `tsconfig.json`. Vytvoří ho `npx tsc --init`.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "rootDir": "src",
    "outDir": "dist",
    "sourceMap": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

- `target`: do jaké verze JavaScriptu překládat
- `module`: jaké moduly vytvořit. Pro Node.js `NodeNext`, s Vite `ESNext` a `"moduleResolution": "bundler"`.
- `outDir`: kam uložit výsledek
- `noEmit`: jen kontrolovat, překlad obstará jiný nástroj

## Přísný režim

`strict` zapne několik kontrol najednou. Dvě nejdůležitější:

- `strictNullChecks`: `null` a `undefined` se musí ošetřit
- `noImplicitAny`: parametr bez typu je chyba

```typescript
const lide = [{ jmeno: "Eva" }];
const nalezeny = lide.find((x) => x.jmeno === "Jan");
console.log(nalezeny?.jmeno ?? "nenalezen");
```
```vystup
nenalezen
```

Bez otazníku by přísný režim program odmítl: `find` nemusí nic najít.

>! Nový projekt začni vždy se `strict`. Zapínat ho dodatečně ve velkém projektu znamená opravit stovky chyb najednou.

`noUncheckedIndexedAccess` jde ještě dál: `pole[0]` má typ `T | undefined`, protože pole může být prázdné. Součástí `strict` není.

## Zkratky cest

```json
{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  }
}
```

Místo `../../../lib/cena` napíšeš `@/lib/cena`. Zkratku musí znát i nástroj, který projekt sestavuje, `tsc` cesty ve výsledku nepřepisuje.

> Kontrolu spusť i v CI: `npx tsc --noEmit`. Vite a podobné nástroje typy jen odstraní a chyby neohlásí.

!![fill:typescript] Zapni kontroly

Napiš řádek do `compilerOptions`, který zapne celou sadu přísných kontrol.

? Klíč ve dvojitých uvozovkách, hodnota `true`.

```reseni
"strict": true
```
```prijmi
/"strict" ?: ?true ?,?/
```

!! Přežij přísný režim

Program v přísném režimu neprojde. Uprav ho tak, aby pro neznámé id vrátil `neznámý` a pro uživatele bez e-mailu `bez e-mailu`. Nepoužívej `!` ani `any`.

? `find` může vrátit `undefined`. Pomůže `if` a operátor `??`.

```start
interface Uzivatel {
  id: number;
  email?: string;
}
const uzivatele: Uzivatel[] = [{ id: 1, email: "EVA@x.cz" }, { id: 2 }];

function email(id): string {
  const u = uzivatele.find((x) => x.id === id);
  return u.email.toLowerCase();
}
```
```reseni
interface Uzivatel {
  id: number;
  email?: string;
}
const uzivatele: Uzivatel[] = [{ id: 1, email: "EVA@x.cz" }, { id: 2 }];

function email(id: number): string {
  const u = uzivatele.find((x) => x.id === id);
  if (!u) return "neznámý";
  return u.email?.toLowerCase() ?? "bez e-mailu";
}
```
```testy
// test: Všechny tři případy
eq([email(1), email(2), email(3)], ["eva@x.cz", "bez e-mailu", "neznámý"]);
// test: Bez obcházení kontroly
assert(!/\bany\b|\w!\.|\)!/.test(kod), "Nepoužívej any ani vykřičník.");
```

?? Co zapíná `strict`?
- Rychlejší překlad
* Sadu přísných kontrol typů
- Kontrolu pravopisu
= Mimo jiné `strictNullChecks` a `noImplicitAny`.

?? Kontroluje typy Vite při sestavení?
- Ano
* Ne, jen je odstraní
- Jen v produkci
= Proto se zvlášť spouští `tsc --noEmit`.

?? Co určuje `target`?
* Verzi JavaScriptu ve výsledku
- Složku s výsledkem
- Prohlížeč, který se otevře
= Složku nastavuje `outDir`.

@ Závěrečný projekt

=== typescript-14-malý-projekt 60

Postavíš klienta pro REST API, který zná typy všech adres. Špatná cesta nebo zapomenutá data budou chyba už v editoru.

## Cíl

```typescript nespoustet
const api = vytvorKlienta(fetch);
const ukoly = await api.get("/ukoly"); // Ukol[]
await api.post("/ukoly", { text: "Nákup" }); // správná data
await api.get("/ukly"); // chyba při překladu
```

## Mapa adres

Celé API popíše jeden typ. Klíče jsou cesty, hodnoty říkají, co se posílá a co vrací:

```typescript
interface Ukol {
  id: number;
  text: string;
  hotovo: boolean;
}
interface Api {
  "/ukoly": { get: Ukol[]; post: Omit<Ukol, "id" | "hotovo"> };
  "/statistiky": { get: { celkem: number }; post: never };
}
type Cesta = keyof Api;
const c: Cesta = "/ukoly";
const s: Api["/statistiky"]["get"] = { celkem: 3 };
console.log(c, s.celkem);
```
```vystup
/ukoly 3
```

`Api[C]["get"]` pak v generické funkci vybere typ odpovědi podle cesty.

## Chyby jako hodnota

Klient nebude chyby vyhazovat, ale vracet rozlišenou unii. Volající je tak nemůže přehlédnout:

```typescript nespoustet
type Vysledek<T> = { ok: true; data: T } | { ok: false; chyba: string };
```

>! Typ odpovědi je slib serveru, ne záruka. V opravdovém projektu data na hranici ověř, jak ses učil u type guards.

!! 1. Výsledek

Napiš generický typ `Vysledek<T>` a funkci `zpracuj(res)`. Pro úspěšnou odpověď vrátí `{ ok: true, data }`, jinak `{ ok: false, chyba: "Chyba 404" }` se skutečným číslem.

? Funkce je `async function zpracuj<T>(res: Response): Promise<Vysledek<T>>`.

```start
type Vysledek<T> = any;

async function zpracuj<T>(res: Response): Promise<Vysledek<T>> {
  return { ok: true, data: await res.json() };
}
```
```reseni
type Vysledek<T> = { ok: true; data: T } | { ok: false; chyba: string };

async function zpracuj<T>(res: Response): Promise<Vysledek<T>> {
  if (!res.ok) return { ok: false, chyba: `Chyba ${res.status}` };
  return { ok: true, data: (await res.json()) as T };
}
```
```testy
// test: Úspěch
eq(await zpracuj(Response.json([1])), { ok: true, data: [1] });
// test: Chyba
eq(await zpracuj(new Response("", { status: 404 })), { ok: false, chyba: "Chyba 404" });
// chybatypu: Data bez kontroly číst nejde
const v = {} as Vysledek<number>; v.data;
// oktypu: Po kontrole ano
const v2 = {} as Vysledek<number>; if (v2.ok) { const n: number = v2.data; } else { const s: string = v2.chyba; }
```

!! 2. Typovaný klient

Napiš `vytvorKlienta(stahni)`. Vrátí objekt s metodami `get(cesta)` a `post(cesta, telo)`. Typ odpovědi i těla určuje mapa `Api`. Základ adresy je `https://api.test`, POST posílá JSON.

? `get<C extends keyof Api>(cesta: C): Promise<Api[C]["get"]>`. V těle `(await stahni(…)).json()`.

```start
interface Ukol {
  id: number;
  text: string;
}
interface Api {
  "/ukoly": { get: Ukol[]; post: { text: string } };
  "/pocet": { get: number; post: { reset: boolean } };
}
type Stahni = (url: string, init?: RequestInit) => Promise<Response>;

function vytvorKlienta(stahni: Stahni) {
  return {
    async get(cesta: string): Promise<any> {
      return null;
    },
    async post(cesta: string, telo: any): Promise<boolean> {
      return false;
    },
  };
}
```
```reseni
interface Ukol {
  id: number;
  text: string;
}
interface Api {
  "/ukoly": { get: Ukol[]; post: { text: string } };
  "/pocet": { get: number; post: { reset: boolean } };
}
type Stahni = (url: string, init?: RequestInit) => Promise<Response>;

function vytvorKlienta(stahni: Stahni) {
  const zaklad = "https://api.test";
  return {
    async get<C extends keyof Api>(cesta: C): Promise<Api[C]["get"]> {
      const res = await stahni(zaklad + cesta);
      return res.json();
    },
    async post<C extends keyof Api>(cesta: C, telo: Api[C]["post"]): Promise<boolean> {
      const res = await stahni(zaklad + cesta, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(telo),
      });
      return res.ok;
    },
  };
}
```
```testy
// test: GET zavolá správnou adresu
let url1; const k1 = vytvorKlienta(async (u) => { url1 = u; return Response.json([{ id: 1, text: "A" }]); });
eq(await k1.get("/ukoly"), [{ id: 1, text: "A" }]); eq(url1, "https://api.test/ukoly");
// test: POST pošle JSON
let o2; const k2 = vytvorKlienta(async (_, o) => { o2 = o; return new Response(null, { status: 201 }); });
eq(await k2.post("/ukoly", { text: "B" }), true); eq([o2.method, JSON.parse(o2.body)], ["POST", { text: "B" }]);
// chybatypu: Neznámá adresa
vytvorKlienta(fetch).get("/ukly");
// chybatypu: Tělo patří k jiné adrese
vytvorKlienta(fetch).post("/ukoly", { reset: true });
// oktypu: Typ odpovědi podle adresy
async () => { const k = vytvorKlienta(fetch); const n: number = await k.get("/pocet"); const t: string | undefined = (await k.get("/ukoly"))[0]?.text; };
// chybatypu: Počet není text
async () => { const s: string = await vytvorKlienta(fetch).get("/pocet"); };
```

?? Co vybere `Api["/ukoly"]["get"]`?
- Hodnotu z objektu za běhu
* Typ zapsaný v mapě pod touto cestou
- Funkci `get`
= Hranaté závorky fungují i na typech.

?? Jakou výhodu má `Vysledek<T>` proti výjimce?
* Překladač donutí volajícího zkontrolovat `ok`
- Je rychlejší
- Nepotřebuje `async`
= Na výjimku se v místě volání snadno zapomene.

?? Zaručí typy, že server pošle správná data?
- Ano
* Ne, data je potřeba ověřit za běhu
- Jen s `strict`
= Typy po překladu neexistují.
