@ Moderní rozložení

=== html-10-flexbox-základy 14

Flexbox skládá prvky do řady nebo sloupce a rozdělí mezi ně místo. Zapíná se na **rodiči**.

```html
<style>
  .rada { display: flex; gap: 12px; }
  .rada div { background: seagreen; color: white; padding: 12px; }
</style>
<div class="rada"><div>1</div><div>2</div><div>3</div></div>
```

`gap` je mezera mezi prvky, na krajích nepřidá nic.

## Dvě osy

**Hlavní osa** vede ve směru `flex-direction`: `row` (vedle sebe, výchozí) nebo `column` (pod sebou). **Vedlejší** je na ni kolmá.

- `justify-content` rozmístí prvky na **hlavní** ose: `start`, `center`, `end`, `space-between`, `space-around`
- `align-items` zarovná na **vedlejší** ose: `stretch` (výchozí), `start`, `center`, `end`, `baseline`

```html
<style>
  .hlavicka { display: flex; justify-content: space-between; align-items: center; background: honeydew; padding: 8px 16px; }
  .logo { font-size: 2rem; }
</style>
<header class="hlavicka"><span class="logo">Logo</span><nav>Menu</nav></header>
```

## Dokonalý střed

Tři řádky, které kdysi byly nejtěžší úlohou v CSS:

```html
<style>
  .stred { display: flex; justify-content: center; align-items: center; height: 120px; background: #eee; }
</style>
<div class="stred">Uprostřed</div>
```

>! S `flex-direction: column` se osy prohodí. `justify-content` pak zarovnává svisle a `align-items` vodorovně.

## Zalamování

Prvky se normálně zmenšují, aby zůstaly v jedné řadě. `flex-wrap: wrap` jim dovolí přejít na další.

!! Záhlaví webu

Logo dej vlevo a menu vpravo, svisle na střed. Odkazy v menu mají mezi sebou mezeru 16 px.

? Flexbox použij dvakrát: na `header` i na `nav`.

```start
<style>
  .logo { font-size: 32px; }
</style>
<header>
  <span class="logo">VeVit</span>
  <nav><a href="#a">Kurzy</a><a href="#b">Blog</a><a href="#c">Kontakt</a></nav>
</header>
```
```reseni
<style>
  .logo { font-size: 32px; }
  header { display: flex; justify-content: space-between; align-items: center; }
  nav { display: flex; gap: 16px; }
</style>
<header>
  <span class="logo">VeVit</span>
  <nav><a href="#a">Kurzy</a><a href="#b">Blog</a><a href="#c">Kontakt</a></nav>
</header>
```
```testy
// test: Logo vlevo, menu vpravo
const h = $("header").getBoundingClientRect(), n = $("nav").getBoundingClientRect(), l = $(".logo").getBoundingClientRect();
assert(Math.abs(l.left - h.left) < 2 && Math.abs(n.right - h.right) < 2, "Menu nesahá k pravému okraji.");
// test: Svisle na střed
const l = $(".logo").getBoundingClientRect(), n = $("nav").getBoundingClientRect(); assert(Math.abs((l.top + l.bottom) / 2 - (n.top + n.bottom) / 2) < 2, "Logo a menu nemají stejný střed.");
// test: Mezery 16 px
const a = $$("nav a").map((x) => x.getBoundingClientRect()); eq([Math.round(a[1].left - a[0].right), Math.round(a[2].left - a[1].right)], [16, 16]);
```

!! Na střed

Kartu umísti přesně doprostřed oblasti `.plocha`, vodorovně i svisle.

? `display: flex` na `.plocha` a dvě zarovnání `center`.

```start
<style>
  .plocha { height: 200px; background: #eee; }
  .karta { width: 100px; height: 60px; background: seagreen; }
</style>
<div class="plocha"><div class="karta"></div></div>
```
```reseni
<style>
  .plocha { height: 200px; background: #eee; display: flex; justify-content: center; align-items: center; }
  .karta { width: 100px; height: 60px; background: seagreen; }
</style>
<div class="plocha"><div class="karta"></div></div>
```
```testy
// test: Vodorovně na střed
const p = $(".plocha").getBoundingClientRect(), k = $(".karta").getBoundingClientRect(); assert(Math.abs(p.left + p.width / 2 - k.left - k.width / 2) < 1.5);
// test: Svisle na střed
const p2 = $(".plocha").getBoundingClientRect(), k2 = $(".karta").getBoundingClientRect(); assert(Math.abs(p2.top + p2.height / 2 - k2.top - k2.height / 2) < 1.5);
// test: Rozměry zůstaly
eq([styl(".plocha", "height"), styl(".karta", "width")], ["200px", "100px"]);
```

?? Kam se píše `display: flex`?
* Na rodiče
- Na každého potomka
- Na `body`
= Potomci se pak uspořádají sami.

?? Co zarovnává `justify-content`?
- Vždy vodorovně
* Prvky na hlavní ose
- Text uvnitř prvků
= U `flex-direction: column` je hlavní osa svislá.

?? Co udělá `justify-content: space-between`?
- Přidá mezery i na kraje
* První a poslední prvek dá na kraje, zbytek místa rozdělí mezi ně
- Vycentruje prvky
= Typické použití je záhlaví s logem a menu.

=== html-11-flexbox-pokročilé 14

O tom, kolik místa prvek dostane, rozhodují tři vlastnosti na **potomcích**:

- `flex-basis`: výchozí velikost
- `flex-grow`: jaký díl **volného** místa si vezme (0 = žádný)
- `flex-shrink`: jak moc se zmenší, když místo chybí (0 = vůbec)

```html
<style>
  .rada { display: flex; gap: 8px; }
  .rada > * { background: honeydew; border: 1px solid seagreen; padding: 8px; }
  .roste { flex-grow: 1; }
</style>
<div class="rada"><span>Hledat</span><span class="roste">roztáhnu se</span><span>OK</span></div>
```

## Zkratka flex

- `flex: 1` rovnoměrné sloupce bez ohledu na obsah
- `flex: 2` vedle `flex: 1` dostane dvojnásobek
- `flex: none` pevná velikost
- `flex: 1 1 200px` začni na 200 px, růst i zmenšit se smíš

Poslední zápis spolu s `flex-wrap: wrap` dá karty, které se samy zalamují:

```html
<style>
  .karty { display: flex; flex-wrap: wrap; gap: 12px; }
  .karty > div { flex: 1 1 200px; background: honeydew; padding: 16px; }
</style>
<div class="karty"><div>Jedna</div><div>Dva</div><div>Tři</div><div>Čtyři</div></div>
```

## Jeden jinak než ostatní

- `align-self` přepíše zarovnání jednomu prvku
- `margin-left: auto` spolkne volné místo a odsune prvek i všechny za ním doprava

>! Dlouhý text prvek nezmenší pod velikost nejdelšího slova. Když ti něco přetéká, dej prvku `min-width: 0`.

>! `order` mění jen vzhled. Klávesa Tab a čtečka jdou dál podle HTML, takže pořadí raději změň tam.

!! Vyhledávací řádek

Políčko má zabrat všechno volné místo, tlačítko zůstane tak velké, jak potřebuje jeho text, a nezmenší se.

? Políčko `flex: 1`, tlačítko `flex: none`.

```start
<style>
  form { display: flex; gap: 8px; }
</style>
<form><input aria-label="Hledat"><button>Vyhledat kurz</button></form>
```
```reseni
<style>
  form { display: flex; gap: 8px; }
  input { flex: 1; min-width: 0; }
  button { flex: none; }
</style>
<form><input aria-label="Hledat"><button>Vyhledat kurz</button></form>
```
```testy
// test: Řádek je zaplněný až do kraje
const f = $("form").getBoundingClientRect(), b = $("button").getBoundingClientRect(); assert(Math.abs(f.right - b.right) < 2, "Vpravo zbývá volné místo.");
// test: Políčko roste, tlačítko ne
assert(Number(styl("input", "flex-grow")) > 0 && styl("button", "flex-grow") === "0");
// test: Tlačítko se nezmenší
eq(styl("button", "flex-shrink"), "0");
```

!! Tlačítko u dna

Karty mají různě dlouhý text. Zařiď, aby tlačítka byla vždy u dna karty, tedy ve stejné výšce.

? Z karty udělej svislý flexbox a tlačítku dej `margin-top: auto`.

```start
<style>
  .karty { display: flex; gap: 12px; }
  .karta { flex: 1; border: 1px solid silver; padding: 12px; }
</style>
<div class="karty">
  <div class="karta"><p>Krátký text.</p><button>Více</button></div>
  <div class="karta"><p>Mnohem delší text, který se určitě zalomí na několik řádků, protože je v úzkém sloupci a pokračuje pořád dál a dál.</p><button>Více</button></div>
</div>
```
```reseni
<style>
  .karty { display: flex; gap: 12px; }
  .karta { flex: 1; border: 1px solid silver; padding: 12px; display: flex; flex-direction: column; }
  .karta button { margin-top: auto; }
</style>
<div class="karty">
  <div class="karta"><p>Krátký text.</p><button>Více</button></div>
  <div class="karta"><p>Mnohem delší text, který se určitě zalomí na několik řádků, protože je v úzkém sloupci a pokračuje pořád dál a dál.</p><button>Více</button></div>
</div>
```
```testy
// test: Tlačítka jsou ve stejné výšce
const t = $$("button").map((x) => x.getBoundingClientRect().bottom); assert(Math.abs(t[0] - t[1]) < 1.5, `Rozdíl je ${Math.round(Math.abs(t[0] - t[1]))} px.`);
// test: Karty jsou vedle sebe a stejně široké
const k = $$(".karta").map((x) => x.getBoundingClientRect()); assert(k[1].left > k[0].left && Math.abs(k[0].width - k[1].width) < 1.5);
```

?? Co znamená `flex-grow: 1`?
* Prvek si vezme díl volného místa
- Prvek je široký 1 px
- Prvek se nezmění
= Nula, výchozí hodnota, znamená, že neroste.

?? Jak odsunout poslední položku menu doprava?
- `float: right`
* `margin-left: auto`
- `order: 99`
= Automatický okraj spotřebuje všechno volné místo.

?? Proč se vyhnout `order`?
- Není podporované
* Vizuální pořadí se rozejde s pořadím pro klávesnici a čtečku
- Zpomaluje stránku
= Pořadí uprav přímo v HTML.

=== html-12-css-grid-základy 15

Flexbox rozmisťuje v jednom směru. **Grid** pracuje s řádky i sloupci najednou.

```html
<style>
  .mrizka { display: grid; grid-template-columns: 100px 1fr 1fr; gap: 10px; }
  .mrizka > div { background: honeydew; border: 1px solid seagreen; padding: 10px; }
</style>
<div class="mrizka">
  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div>
</div>
```

`grid-template-columns` určí sloupce. Prvky se do mřížky skládají samy a řádky přibývají podle potřeby.

Jednotka **fr** je díl volného místa. `1fr 2fr` dá druhému sloupci dvojnásobek. `repeat(3, 1fr)` je zkratka za tři stejné sloupce.

## Přes víc políček

```html
<style>
  .m { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .m > div { background: seagreen; color: white; padding: 12px; }
  .siroky { grid-column: span 2; }
  .cely { grid-column: 1 / -1; }
</style>
<div class="m"><div class="siroky">dva sloupce</div><div>3</div><div>4</div><div class="cely">celá šířka</div></div>
```

Čísla v `1 / -1` jsou **čáry** mezi sloupci. Číslují se od jedné a -1 je poslední.

## Umístění na přesné místo

`grid-area: 1 / 2 / 3 / 4` znamená začátek řádku, začátek sloupce, konec řádku, konec sloupce. Dva prvky mohou být i na stejném místě a překrývat se.

## Zarovnání

`justify-items` a `align-items` zarovnají obsah uvnitř políček, `place-items: center` obojí najednou.

> Kdy co? Menu nebo řada tlačítek: flexbox. Rozložení stránky nebo galerie: grid. Klidně jeden uvnitř druhého.

!! Galerie

Udělej z `.galerie` mřížku se třemi stejně širokými sloupci a mezerou 10 px. První obrázek má být přes dva sloupce a dva řádky.

? `repeat(3, 1fr)`, prvnímu `grid-column: span 2` a `grid-row: span 2`.

```start
<style>
  .galerie div { background: seagreen; min-height: 50px; }
</style>
<div class="galerie"><div id="hlavni"></div><div></div><div></div><div></div><div></div><div></div></div>
```
```reseni
<style>
  .galerie { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .galerie div { background: seagreen; min-height: 50px; }
  #hlavni { grid-column: span 2; grid-row: span 2; }
</style>
<div class="galerie"><div id="hlavni"></div><div></div><div></div><div></div><div></div><div></div></div>
```
```testy
// test: Tři stejné sloupce
const s = styl(".galerie", "grid-template-columns").split(" ").map(parseFloat); eq(s.length, 3); assert(Math.abs(s[0] - s[2]) < 1);
// test: Mezera 10 px
eq([styl(".galerie", "column-gap"), styl(".galerie", "row-gap")], ["10px", "10px"]);
// test: Hlavní je přes 2 × 2 políčka
const h = $("#hlavni").getBoundingClientRect(), m = $$(".galerie div")[1].getBoundingClientRect(); assert(Math.abs(h.width - 2 * m.width - 10) < 1.5 && Math.abs(h.height - 2 * m.height - 10) < 1.5);
```

!! Rozložení stránky

Postranní panel má pevných 120 px, obsah zbytek šířky. Záhlaví a patička jdou přes celou šířku.

? Sloupce `120px 1fr`, záhlaví a patičce `grid-column: 1 / -1`.

```start
<style>
  body { margin: 0; }
  body > * { padding: 8px; background: honeydew; }
</style>
<header>Záhlaví</header>
<aside>Panel</aside>
<main>Obsah</main>
<footer>Patička</footer>
```
```reseni
<style>
  body { margin: 0; display: grid; grid-template-columns: 120px 1fr; gap: 8px; }
  body > * { padding: 8px; background: honeydew; }
  header, footer { grid-column: 1 / -1; }
</style>
<header>Záhlaví</header>
<aside>Panel</aside>
<main>Obsah</main>
<footer>Patička</footer>
```
```testy
// test: Panel má 120 px a obsah je vedle něj
const a = $("aside").getBoundingClientRect(), m = $("main").getBoundingClientRect(); eq(Math.round(a.width), 120); assert(m.left >= a.right && Math.abs(m.top - a.top) < 1);
// test: Obsah sahá ke kraji
assert(Math.abs($("main").getBoundingClientRect().right - document.body.getBoundingClientRect().right) < 1.5);
// test: Záhlaví a patička přes celou šířku
for (const x of ["header", "footer"]) assert(Math.abs($(x).getBoundingClientRect().width - document.body.getBoundingClientRect().width) < 1.5, x);
```

?? Co znamená `1fr`?
- Jeden pixel
* Jeden díl volného místa
- Jeden rámeček
= Volné místo se rozdělí podle poměru jednotlivých `fr`.

?? Jak roztáhnout prvek přes celou šířku mřížky?
* `grid-column: 1 / -1`
- `grid-column: 100%`
- `width: 1fr`
= Čára -1 je poslední, ať má mřížka sloupců kolik chce.

?? Kdy je flexbox vhodnější než grid?
- Na rozložení celé stránky
* Na jednu řadu prvků
- Nikdy
= Grid vyniká, když ti záleží na řádcích i sloupcích zároveň.

=== html-13-grid-pokročilé 15

## Sloupce podle místa

Jediný řádek, díky kterému se galerie přizpůsobí každé obrazovce:

```html
<style>
  .karty { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
  .karty > div { background: honeydew; border: 1px solid seagreen; padding: 16px; }
</style>
<div class="karty"><div>A</div><div>B</div><div>C</div><div>D</div><div>E</div></div>
```

`minmax(140px, 1fr)` říká: nejméně 140 px, jinak stejný díl. `auto-fit` si spočítá, kolik se jich vejde.

- `auto-fit` prázdné sloupce zruší a karty roztáhne
- `auto-fill` prázdné sloupce ponechá, takže pár karet zůstane malých

>! Na obrazovce užší než 140 px by karta přetekla. Bezpečnější je `minmax(min(140px, 100%), 1fr)`.

## Pojmenované oblasti

Rozložení si můžeš doslova nakreslit:

```html
<style>
  .stranka {
    display: grid;
    grid-template-columns: 100px 1fr;
    grid-template-areas:
      "hlava hlava"
      "menu  obsah"
      "pata  pata";
    gap: 8px;
  }
  .stranka > * { background: honeydew; padding: 8px; }
  .a { grid-area: hlava; } .b { grid-area: menu; } .c { grid-area: obsah; } .d { grid-area: pata; }
</style>
<div class="stranka"><div class="a">Hlava</div><div class="b">Menu</div><div class="c">Obsah</div><div class="d">Pata</div></div>
```

Tečka znamená prázdné místo. Na mobilu pak stačí přepsat jen `grid-template-areas`.

## Společné řádky karet

`subgrid` dovolí vnořené mřížce použít čáry rodiče. Nadpisy, texty i tlačítka ve všech kartách tak zarovnáš do stejné výšky: `grid-row: span 3; grid-template-rows: subgrid;`.

!! Pružná galerie

Nastav `.karty` jako mřížku, kde má každý sloupec aspoň 100 px, sloupce se rovnoměrně roztáhnou a jejich počet se řídí šířkou. Nepoužívej media queries.

? `repeat(auto-fit, minmax(100px, 1fr))`

```start
<style>
  .karty > div { background: seagreen; height: 40px; }
</style>
<div class="karty"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>
```
```reseni
<style>
  .karty { display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 10px; }
  .karty > div { background: seagreen; height: 40px; }
</style>
<div class="karty"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>
```
```testy
// test: V širokém i úzkém prostoru jiný počet sloupců
const sl = (w) => { $(".karty").style.width = w; const n = styl(".karty", "grid-template-columns").split(" ").length; $(".karty").style.width = ""; return n; };
eq([sl("700px") > sl("350px"), sl("350px") > sl("150px"), sl("150px")], [true, true, 1]);
// test: Sloupce vyplní celou šířku
$(".karty").style.width = "350px"; const k = $(".karty").getBoundingClientRect(), p = Math.max(...$$(".karty > div").map((x) => x.getBoundingClientRect().right)); $(".karty").style.width = ""; assert(Math.abs(k.right - p) < 1.5);
// test: Bez `@media`
assert(!kod.includes("@media"));
```

!! Nakresli rozložení

Pomocí `grid-template-areas` umísti prvky: záhlaví přes celou šířku, pod ním `obsah` vlevo (široký) a `panel` vpravo (100 px), dole patička přes celou šířku. Pořadí v HTML neměň.

? Sloupce `1fr 100px`. Prostřední řádek oblastí je `"obsah panel"`.

```start
<style>
  .s > * { background: honeydew; padding: 6px; }
</style>
<div class="s">
  <header>Záhlaví</header>
  <aside>Panel</aside>
  <main>Obsah</main>
  <footer>Patička</footer>
</div>
```
```reseni
<style>
  .s {
    display: grid;
    grid-template-columns: 1fr 100px;
    grid-template-areas:
      "zahlavi zahlavi"
      "obsah panel"
      "paticka paticka";
    gap: 8px;
  }
  .s > * { background: honeydew; padding: 6px; }
  header { grid-area: zahlavi; }
  main { grid-area: obsah; }
  aside { grid-area: panel; }
  footer { grid-area: paticka; }
</style>
<div class="s">
  <header>Záhlaví</header>
  <aside>Panel</aside>
  <main>Obsah</main>
  <footer>Patička</footer>
</div>
```
```testy
// test: Obsah vlevo, panel vpravo
const m = $("main").getBoundingClientRect(), a = $("aside").getBoundingClientRect(); assert(m.right <= a.left && Math.abs(m.top - a.top) < 1); eq(Math.round(a.width), 100);
// test: Záhlaví a patička přes celou šířku
const s = $(".s").getBoundingClientRect(); assert(["header", "footer"].every((x) => Math.abs($(x).getBoundingClientRect().width - s.width) < 1.5));
// test: Použil jsi pojmenované oblasti
assert(styl(".s", "grid-template-areas") !== "none");
```

?? Co udělá `repeat(auto-fit, minmax(200px, 1fr))`?
- Vždy vytvoří 200 sloupců
* Vytvoří tolik sloupců, kolik se vejde, každý aspoň 200 px
- Nastaví sloupce na přesně 200 px
= Zbylé místo si sloupce rozdělí.

?? Čím se liší `auto-fill`?
- Je starší
* Ponechá prázdné sloupce
- Neumí `minmax`
= Rozdíl uvidíš, jen když je prvků málo.

?? Co znamená tečka v `grid-template-areas`?
* Prázdné políčko
- Konec řádku
- Libovolný prvek
= Místo zůstane volné.

=== html-14-responzivní-design 14

Přes polovinu lidí přijde na web z telefonu. **Responzivní** stránka se přizpůsobí každé šířce.

Základem je řádek v hlavičce: `<meta name="viewport" content="width=device-width, initial-scale=1">`. Bez něj telefon stránku vykreslí jako na počítači a zmenší.

## Media queries

Styly uvnitř platí, jen když je splněná podmínka.

```html
<style>
  .sloupce { display: grid; gap: 12px; }
  .sloupce > div { background: honeydew; padding: 12px; }
  @media (min-width: 600px) {
    .sloupce { grid-template-columns: 1fr 1fr; }
  }
</style>
<div class="sloupce"><div>První</div><div>Druhý</div></div>
```

## Nejdřív mobil

Napiš základní styly pro malou obrazovku a pomocí `min-width` přidávej pro větší. Mobilní rozložení bývá nejjednodušší: všechno pod sebou.

Místu, kde se rozložení mění, se říká **breakpoint**. Nevybírej ho podle konkrétních telefonů. Roztahuj okno a zlom přidej tam, kde stránka přestane vypadat dobře.

## Co se hodí vždy

```css
img, video {
  max-width: 100%;
  height: auto;
}
.obsah {
  width: min(100% - 2rem, 70rem);
  margin-inline: auto;
}
```

- Pevné šířky nahraď `max-width`.
- Tlačítka na dotyk aspoň 44 × 44 px.
- Řádek textu drž do zhruba 70 znaků: `max-width: 65ch`.

## Nejen šířka

- `(prefers-color-scheme: dark)` uživatel chce tmavý vzhled
- `(prefers-reduced-motion: reduce)` nechce animace
- `(hover: hover)` má myš
- `print` tisk

> V nástrojích pro vývojáře stiskni Ctrl+Shift+M a vyzkoušej stránku v různých velikostech.

!! Karty na mobil i počítač

Karty jsou na mobilu pod sebou. Od šířky okna 700 px mají být tři vedle sebe. Použij přístup „nejdřív mobil“.

? `@media (min-width: 700px) { .karty { grid-template-columns: repeat(3, 1fr); } }`

```start
<style>
  .karty { display: grid; gap: 10px; }
  .karty > div { background: honeydew; padding: 10px; }
</style>
<div class="karty"><div>1</div><div>2</div><div>3</div></div>
```
```reseni
<style>
  .karty { display: grid; gap: 10px; }
  .karty > div { background: honeydew; padding: 10px; }
  @media (min-width: 700px) {
    .karty { grid-template-columns: repeat(3, 1fr); }
  }
</style>
<div class="karty"><div>1</div><div>2</div><div>3</div></div>
```
```testy
// test: Pravidlo pro šířku od 700 px
const m = pravidla().find((r) => r.media && /min-width:\s*700px|width\s*>=\s*700px/.test(r.media.mediaText)); assert(m, "Chybí @media (min-width: 700px).");
// test: Uvnitř jsou tři sloupce
const r = [...m_()].map((x) => x.style?.gridTemplateColumns || "").join(""); function m_() { return pravidla().find((x) => x.media)?.cssRules ?? []; } assert(/repeat\(3|(1fr\s*){3}/.test(r), "Čekám tři sloupce.");
// test: Základ je bez sloupců
assert(!/repeat|1fr/.test(pravidla().filter((x) => x.selectorText === ".karty" && !x.parentRule).map((x) => x.style.gridTemplateColumns).join("")), "Mimo @media mají být karty pod sebou.");
```

!! Tmavý režim a velké obrázky

Obrázek nesmí nikdy přetéct rodiče a musí si zachovat poměr stran. Pro uživatele s tmavým režimem nastav `body` pozadí `#111` a barvu textu `#eee`.

? `max-width: 100%; height: auto;` a `@media (prefers-color-scheme: dark)`.

```start
<style>
  .ram { width: 200px; border: 1px solid silver; }
</style>
<div class="ram"><img alt="Zelená plocha" width="400" height="200" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect width='400' height='200' fill='seagreen'/%3E%3C/svg%3E"></div>
```
```reseni
<style>
  .ram { width: 200px; border: 1px solid silver; }
  img { max-width: 100%; height: auto; }
  @media (prefers-color-scheme: dark) {
    body { background: #111; color: #eee; }
  }
</style>
<div class="ram"><img alt="Zelená plocha" width="400" height="200" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'%3E%3Crect width='400' height='200' fill='seagreen'/%3E%3C/svg%3E"></div>
```
```testy
// test: Obrázek se vejde a drží poměr stran
const i = $("img").getBoundingClientRect(); eq([Math.round(i.width), Math.round(i.height)], [200, 100]);
// test: Malý obrázek se neroztáhne
$(".ram").style.width = "600px"; const w = $("img").getBoundingClientRect().width; $(".ram").style.width = ""; eq(Math.round(w), 400);
// test: Tmavý režim
const t = pravidla().find((r) => r.media?.mediaText.includes("prefers-color-scheme: dark")); assert(t, "Chybí @media (prefers-color-scheme: dark)."); const b = [...t.cssRules].find((r) => /body|html|:root/.test(r.selectorText)); eq([b?.style.color], ["rgb(238, 238, 238)"]);
```

?? Co znamená přístup „nejdřív mobil“?
* Základní styly jsou pro malé obrazovky a větší se přidávají
- Web funguje jen na mobilu
- Mobilní web má jinou adresu
= Používá se `min-width`, takže se styly postupně přidávají.

?? Jak volit breakpointy?
- Podle rozměrů nejnovějších telefonů
* Podle toho, kdy se rozložení přestane hodit
- Vždy 768 px
= Zařízení se mění, obsah je tvůj.

?? K čemu je značka `viewport`?
- Zapíná animace
* Řekne telefonu, ať použije skutečnou šířku displeje
- Načte mobilní styly
= Bez ní by media queries na telefonu nefungovaly podle očekávání.

@ Pohyb, moderní CSS a přístupnost

=== html-15-css-animace 13

## Přechody

`transition` změnu hodnoty rozloží v čase. Píše se na **výchozí** stav, aby fungovala oběma směry.

```html
<style>
  .tlacitko { background: seagreen; color: white; padding: 12px 24px; border: 0; transition: background 0.2s, transform 0.2s; }
  .tlacitko:hover { background: darkgreen; transform: translateY(-2px); }
</style>
<button class="tlacitko">Najeď na mě</button>
```

Zápis: vlastnost, délka, průběh, zpoždění. Průběh `ease-out` působí přirozeně, `linear` strojově.

Ne všechno jde animovat. `display` se přepne skokem, proto se skrývá přes `opacity` nebo `transform`.

## Animace

`@keyframes` popíše kroky, `animation` je spustí. Nepotřebuje žádnou akci uživatele a umí se opakovat.

```html
<style>
  @keyframes pulz {
    from { transform: scale(1); }
    50% { transform: scale(1.2); }
    to { transform: scale(1); }
  }
  .srdce { display: inline-block; font-size: 3rem; margin: 12px; animation: pulz 1s ease-in-out infinite; }
</style>
<span class="srdce">❤</span>
```

Zkratka: jméno, délka, průběh, zpoždění, počet opakování (`infinite`), směr (`alternate`), `forwards` (po skončení zůstat v posledním kroku).

## Plynulost

Bez námahy jdou animovat `transform` a `opacity`. Šířka, výška nebo `top` nutí prohlížeč při každém snímku přepočítat celou stránku.

## Ohleduplnost

Některým lidem se z pohybu dělá zle. Vyjde jim vstříc tohle:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

> Přechody v ovládání drž mezi 150 a 300 ms. Delší zdržují.

!! Karta, která se zvedne

Karta se při najetí posune o 4 px nahoru a dostane stín. Obě změny ať trvají 0.2 s, i při návratu.

? `transition` patří na `.karta`, `transform: translateY(-4px)` a `box-shadow` na `.karta:hover`.

```start
<style>
  .karta { width: 160px; padding: 20px; margin: 20px; border: 1px solid silver; }
</style>
<div class="karta">Najeď</div>
```
```reseni
<style>
  .karta { width: 160px; padding: 20px; margin: 20px; border: 1px solid silver; transition: transform 0.2s, box-shadow 0.2s; }
  .karta:hover { transform: translateY(-4px); box-shadow: 0 8px 16px rgb(0 0 0 / 20%); }
</style>
<div class="karta">Najeď</div>
```
```testy
// test: Přechod je na základním stavu
assert(styl(".karta", "transition-duration").split(", ").every((x) => x === "0.2s"), "Délka má být 0.2s na .karta.");
// test: Posun a stín při najetí
const h = pravidla().find((r) => r.selectorText?.includes(":hover")); assert(h, "Chybí :hover."); assert(/translate(Y|3d)?\(.*-4px/.test(h.style.transform) || /-4px/.test(h.style.translate), "Čekám posun o -4px."); assert(h.style.boxShadow);
```

!! Načítání

Z prvku `.kolo` udělej točící se ukazatel: jedna otáčka za 1 s, pořád dokola, rovnoměrně. Při omezeném pohybu animaci vypni.

? `@keyframes` s cílem `transform: rotate(360deg)`, průběh `linear`, počet `infinite`.

```start
<style>
  .kolo { width: 40px; height: 40px; margin: 20px; border: 4px solid lightgray; border-top-color: seagreen; border-radius: 50%; }
</style>
<div class="kolo" role="status" aria-label="Načítám"></div>
```
```reseni
<style>
  .kolo { width: 40px; height: 40px; margin: 20px; border: 4px solid lightgray; border-top-color: seagreen; border-radius: 50%; animation: tocit 1s linear infinite; }
  @keyframes tocit {
    to { transform: rotate(360deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    .kolo { animation: none; }
  }
</style>
<div class="kolo" role="status" aria-label="Načítám"></div>
```
```testy
// test: Nekonečná rovnoměrná animace na 1 s
const r = pravidla().find((x) => x.selectorText === ".kolo" && !x.parentRule).style; eq([r.animationDuration, r.animationTimingFunction, r.animationIterationCount], ["1s", "linear", "infinite"]);
// test: Klíčové snímky otáčejí o 360°
const k = pravidla().find((x) => x.type === CSSRule.KEYFRAMES_RULE); assert(k && /360deg|1turn/.test(k.cssText), "Chybí otočení o 360 stupňů.");
// test: Respektuje omezený pohyb
assert(pravidla().some((x) => x.media?.mediaText.includes("prefers-reduced-motion")));
```

?? Kam patří `transition`?
- Na stav `:hover`
* Na základní stav prvku
- Do `@keyframes`
= Na `:hover` by se animovala jen cesta tam, zpátky by prvek skočil.

?? Které vlastnosti se animují nejplynuleji?
- `width` a `height`
- `top` a `left`
* `transform` a `opacity`
= Nenutí prohlížeč znovu počítat rozložení.

?? Co dělá `infinite`?
* Animace se opakuje pořád dokola
- Animace je pomalejší
- Zůstane poslední krok
= Poslední krok zachová `forwards`.

=== html-16-css-transformace 12

`transform` prvek posune, otočí nebo zvětší, aniž by ovlivnil okolí. Místo v rozložení si drží původní.

```html
<style>
  .r { display: flex; gap: 40px; padding: 30px; }
  .r div { width: 60px; height: 60px; background: seagreen; color: white; }
</style>
<div class="r">
  <div style="transform: translate(10px, -10px)">posun</div>
  <div style="transform: rotate(20deg)">otočení</div>
  <div style="transform: scale(1.3)">velikost</div>
  <div style="transform: skew(15deg)">zkosení</div>
</div>
```

- `translate(x, y)`: procenta se počítají z velikosti **prvku samotného**
- `rotate(45deg)`: kladný úhel po směru hodin
- `scale(1.5)`: `scaleX(-1)` zrcadlí
- `skew(10deg)`: zkosí

## Pořadí

Transformace se skládají a každá pracuje v souřadnicích té předchozí. `translateX(100px) rotate(45deg)` prvek posune a pak otočí na místě. Obráceně se otočí i osa a prvek odjede šikmo.

Každou jde zapsat i samostatně: `translate: 10px 0; rotate: 45deg; scale: 1.2;`. Pak je můžeš měnit nezávisle.

## Střed otáčení

Výchozí je střed prvku. Změní ho `transform-origin: top left`.

## Třetí rozměr

```html
<style>
  .scena { perspective: 400px; padding: 20px; }
  .karta { width: 120px; height: 80px; background: seagreen; color: white; display: grid; place-items: center; transform: rotateY(40deg); }
</style>
<div class="scena"><div class="karta">3D</div></div>
```

`perspective` na rodiči určí, jak silný bude dojem hloubky.

Všechny tyhle funkce prohlížeč nakonec převede na `matrix()`, tedy matici čísel. Ručně ji psát nemusíš, uvidíš ji ale ve vypočtených hodnotách.

!! Polaroid

Fotku otoč o 5 stupňů proti směru hodin a při najetí ji narovnej a zvětši na 1.1násobek.

? Proti směru hodin je záporný úhel. V `:hover` napiš `rotate(0) scale(1.1)`.

```start
<style>
  .foto { width: 120px; margin: 30px; padding: 10px 10px 30px; border: 1px solid silver; transition: transform 0.2s; }
</style>
<div class="foto">Prázdniny</div>
```
```reseni
<style>
  .foto { width: 120px; margin: 30px; padding: 10px 10px 30px; border: 1px solid silver; transition: transform 0.2s; transform: rotate(-5deg); }
  .foto:hover { transform: rotate(0) scale(1.1); }
</style>
<div class="foto">Prázdniny</div>
```
```testy
// test: Otočení o 5° doleva
const u = (() => { const s = getComputedStyle($(".foto")); if (s.rotate !== "none") return parseFloat(s.rotate); const m = new DOMMatrix(s.transform); return (Math.atan2(m.b, m.a) * 180) / Math.PI; })(); assert(Math.abs(u + 5) < 0.1, `Úhel je ${Math.round(u)}°.`);
// test: Při najetí se zvětší
const h = pravidla().find((r) => r.selectorText?.includes(":hover")); assert(h && /1\.1/.test(h.style.transform + h.style.scale), "V :hover čekám zvětšení 1.1.");
// test: A narovná
const t = pravidla().find((r) => r.selectorText?.includes(":hover")).style; assert(!/-?5deg/.test(t.transform + t.rotate) && (t.transform || t.rotate), "V :hover nemá být otočená.");
```

!! Šipka z rámečků

Z prázdného prvku `.sipka` vytvoř šipku doprava: 12 × 12 px, rámeček `3px solid` jen nahoře a vpravo, otočený o 45 stupňů.

? `border-top` a `border-right`, pak `transform: rotate(45deg)`.

```start
<style>
  .sipka { display: inline-block; margin: 20px; }
</style>
<span class="sipka"></span>
```
```reseni
<style>
  .sipka { display: inline-block; margin: 20px; width: 12px; height: 12px; border-top: 3px solid; border-right: 3px solid; transform: rotate(45deg); }
</style>
<span class="sipka"></span>
```
```testy
// test: Rozměry
eq([styl(".sipka", "width"), styl(".sipka", "height")], ["12px", "12px"]);
// test: Rámeček jen nahoře a vpravo
eq(["top", "right", "bottom", "left"].map((s) => styl(".sipka", `border-${s}-width`)), ["3px", "3px", "0px", "0px"]);
// test: Otočení o 45°
const s = getComputedStyle($(".sipka")), m = new DOMMatrix(s.transform === "none" ? undefined : s.transform); assert(s.rotate === "45deg" || Math.abs((Math.atan2(m.b, m.a) * 180) / Math.PI - 45) < 0.1);
```

?? Z čeho se počítají procenta v `translate(-50%, 0)`?
- Ze šířky rodiče
* Ze šířky prvku samotného
- Ze šířky okna
= Proto se tím dá vystředit prvek neznámé velikosti.

?? Co se stane s okolím při `scale(2)`?
- Odsune se
* Nic, prvek ho překryje
- Zmenší se
= Transformace nemění místo, které prvek v rozložení zabírá.

?? K čemu je `transform-origin`?
* Určí bod, kolem kterého se prvek otáčí a zvětšuje
- Vrátí prvek na původní místo
- Zapne 3D
= Výchozí je střed prvku.

=== html-17-css-variables 12

Vlastní vlastnosti, neboli CSS proměnné, začínají dvěma pomlčkami. Hodnotu čte `var()`.

```html
<style>
  :root {
    --hlavni: seagreen;
    --mezera: 16px;
  }
  .panel { background: var(--hlavni); color: white; padding: var(--mezera); }
  .ramecek { border: 2px solid var(--hlavni); padding: var(--mezera); }
</style>
<div class="panel">Panel</div>
<div class="ramecek">Rámeček</div>
```

`:root` je kořen dokumentu, takže proměnná platí všude. Změníš jedno místo a přebarvíš celý web.

## Platnost

Proměnné se dědí. Když ji na prvku přepíšeš, změní se jen pro něj a jeho potomky.

```html
<style>
  .tlacitko { --barva: seagreen; background: var(--barva); color: white; padding: 8px 16px; border: 0; }
  .nebezpecne { --barva: crimson; }
</style>
<button class="tlacitko">Uložit</button>
<button class="tlacitko nebezpecne">Smazat</button>
```

Varianta tlačítka tak mění jedinou hodnotu, ne celý styl.

## Náhradní hodnota

`var(--barva, gray)` použije šedou, když proměnná není definovaná.

## Tmavý režim

```css
:root { --pozadi: white; --text: #222; }
@media (prefers-color-scheme: dark) {
  :root { --pozadi: #111; --text: #eee; }
}
body { background: var(--pozadi); color: var(--text); }
```

Zbytek stylů o tmavém režimu vůbec neví.

>! Proměnná není textová náhrada za kus zápisu. `var(--n)px` nefunguje, potřebuješ `calc(var(--n) * 1px)`.

Rozdíl proti proměnným v Sassu: CSS proměnné žijí v prohlížeči, takže je umí změnit media query i JavaScript.

!! Zaveď proměnné

Barva `#2e8b57` je v kódu třikrát. Nahraď ji proměnnou `--hlavni` definovanou na `:root`. Vzhled se nesmí změnit.

? Definice `:root { --hlavni: #2e8b57; }` a všude `var(--hlavni)`.

```start
<style>
  h2 { color: #2e8b57; }
  a { color: #2e8b57; }
  .ram { border: 1px solid #2e8b57; }
</style>
<h2>Nadpis</h2><p class="ram"><a href="#">Odkaz</a></p>
```
```reseni
<style>
  :root { --hlavni: #2e8b57; }
  h2 { color: var(--hlavni); }
  a { color: var(--hlavni); }
  .ram { border: 1px solid var(--hlavni); }
</style>
<h2>Nadpis</h2><p class="ram"><a href="#">Odkaz</a></p>
```
```testy
// test: Barva je zapsaná jen jednou
eq((kod.match(/#2e8b57/gi) || []).length, 1);
// test: Vzhled zůstal
eq([styl("h2", "color"), styl("a", "color"), styl(".ram", "border-top-color")], Array(3).fill("rgb(46, 139, 87)"));
// test: Změna proměnné přebarví vše
document.documentElement.style.setProperty("--hlavni", "rgb(1, 2, 3)"); const v = [styl("h2", "color"), styl("a", "color"), styl(".ram", "border-top-color")]; document.documentElement.style.removeProperty("--hlavni"); eq(v, Array(3).fill("rgb(1, 2, 3)"));
```

!! Varianty štítku

Štítek má pozadí z proměnné `--barva`, a když není nastavená, `gray`. Třída `.uspech` ji nastaví na `green`, `.chyba` na `red`. Vlastnost `background` napiš jen jednou.

? `background: var(--barva, gray)` u `.stitek`, varianty jen nastaví proměnnou.

```start
<style>
  .stitek { color: white; padding: 4px 8px; }
</style>
<span class="stitek">běžný</span>
<span class="stitek uspech">hotovo</span>
<span class="stitek chyba">chyba</span>
```
```reseni
<style>
  .stitek { color: white; padding: 4px 8px; background: var(--barva, gray); }
  .uspech { --barva: green; }
  .chyba { --barva: red; }
</style>
<span class="stitek">běžný</span>
<span class="stitek uspech">hotovo</span>
<span class="stitek chyba">chyba</span>
```
```testy
// test: Barvy štítků
eq($$(".stitek").map((x) => styl(x, "background-color")), ["rgb(128, 128, 128)", "rgb(0, 128, 0)", "rgb(255, 0, 0)"]);
// test: `background` je jen jednou
eq((kod.match(/background(-color)?\s*:/g) || []).length, 1);
```

?? Jak se definuje CSS proměnná?
- `$barva: red;`
* `--barva: red;`
- `var barva = red;`
= Zápis s dolarem patří do Sassu.

?? Co udělá `var(--x, 10px)`, když `--x` neexistuje?
- Pravidlo selže
* Použije 10px
- Použije nulu
= Druhý parametr je náhradní hodnota.

?? Pro koho platí proměnná nastavená na `.karta`?
* Pro kartu a její potomky
- Pro celý dokument
- Jen pro kartu
= Vlastní vlastnosti se dědí jako barva písma.

=== html-18-moderní-css 14

Spoustu věcí, na které bývaly potřeba skripty nebo řada media queries, dnes zvládne jeden řádek.

## Pružné velikosti

- `min(a, b)` vezme menší: `width: min(100%, 600px)`
- `max(a, b)` vezme větší
- `clamp(nejméně, ideálně, nejvíc)` drží hodnotu v mezích

```html
<style>
  h1 { font-size: clamp(1.5rem, 1rem + 4vw, 3.5rem); }
  .obsah { width: min(100% - 2rem, 40rem); margin-inline: auto; }
</style>
<div class="obsah"><h1>Rostu s oknem</h1><p>Obsah má nejvýš 40rem.</p></div>
```

>! V `clamp` na písmo přidej vždy i `rem`. Samotné `vw` nereaguje, když si uživatel stránku přiblíží.

## Poměr stran

```html
<style>
  .video { aspect-ratio: 16 / 9; width: 240px; background: seagreen; }
</style>
<div class="video"></div>
```

U obrázků přidej `object-fit: cover`, ať se oříznou, a ne zdeformují.

## Container queries

Media query se ptá na okno. Karta ale může být jednou v úzkém panelu, jindy v širokém obsahu. **Container query** se ptá na velikost rodiče.

```html
<style>
  .misto { container-type: inline-size; border: 1px dashed silver; margin: 8px 0; }
  .karta { display: grid; gap: 8px; padding: 8px; }
  @container (min-width: 300px) {
    .karta { grid-template-columns: 80px 1fr; }
  }
  .foto { background: seagreen; min-height: 50px; }
</style>
<div class="misto" style="width: 200px"><div class="karta"><div class="foto"></div><p>Úzké místo</p></div></div>
<div class="misto" style="width: 340px"><div class="karta"><div class="foto"></div><p>Široké místo</p></div></div>
```

## Další užitečné novinky

- `:has()` vybere rodiče podle obsahu: `label:has(input:checked)`
- `:focus-visible` rámeček jen při ovládání klávesnicí
- vnořování: `.karta { &:hover { … } }`
- `text-wrap: balance` rovnoměrné řádky nadpisu

> Jestli novinku zvládnou všechny prohlížeče, zjistíš na caniuse.com nebo u článku na MDN podle štítku Baseline.

!! Pružný obsah

Nadpisu dej velikost, která má aspoň 24 px, nejvíc 48 px a mezi tím je 5 % šířky okna. Obrázkové ploše `.foto` dej poměr stran 4 : 3.

? `font-size: clamp(24px, 5vw, 48px)` a `aspect-ratio: 4 / 3`.

```start
<style>
  .foto { width: 200px; background: seagreen; }
</style>
<h1>Nadpis</h1>
<div class="foto"></div>
```
```reseni
<style>
  h1 { font-size: clamp(24px, 5vw, 48px); }
  .foto { width: 200px; background: seagreen; aspect-ratio: 4 / 3; }
</style>
<h1>Nadpis</h1>
<div class="foto"></div>
```
```testy
// test: Velikost odpovídá šířce okna
const v = Math.min(48, Math.max(24, innerWidth * 0.05)); assert(Math.abs(parseFloat(styl("h1", "font-size")) - v) < 0.5, `Při šířce ${innerWidth} čekám ${v}px, je ${styl("h1", "font-size")}.`);
// test: Použil jsi `clamp`
assert(kod.includes("clamp("));
// test: Plocha 200 × 150
eq(Math.round($(".foto").getBoundingClientRect().height), 150);
```

!! Karta podle místa

Karta má mít obrázek vedle textu (sloupce `60px 1fr`), když je její **obal** široký aspoň 250 px. V užším zůstane pod sebou.

? Obalu `.misto` dej `container-type: inline-size` a použij `@container (min-width: 250px)`.

```start
<style>
  .karta { display: grid; gap: 6px; }
  .foto { background: seagreen; min-height: 40px; }
</style>
<div class="misto" style="width: 180px"><div class="karta"><div class="foto"></div><p>Úzká</p></div></div>
<div class="misto" style="width: 300px"><div class="karta"><div class="foto"></div><p>Široká</p></div></div>
```
```reseni
<style>
  .misto { container-type: inline-size; }
  .karta { display: grid; gap: 6px; }
  .foto { background: seagreen; min-height: 40px; }
  @container (min-width: 250px) {
    .karta { grid-template-columns: 60px 1fr; }
  }
</style>
<div class="misto" style="width: 180px"><div class="karta"><div class="foto"></div><p>Úzká</p></div></div>
<div class="misto" style="width: 300px"><div class="karta"><div class="foto"></div><p>Široká</p></div></div>
```
```testy
// test: Úzká karta má jeden sloupec
eq(styl($$(".karta")[0], "grid-template-columns").split(" ").length, 1);
// test: Široká má dva, první 60 px
const s = styl($$(".karta")[1], "grid-template-columns").split(" "); eq([s.length, s[0]], [2, "60px"]);
// test: Reaguje na změnu šířky obalu
const o = $$(".misto")[0]; o.style.width = "280px"; const n = styl($$(".karta")[0], "grid-template-columns").split(" ").length; o.style.width = "180px"; eq(n, 2);
```

?? Co je prostřední hodnota v `clamp(1rem, 5vw, 3rem)`?
- Nejmenší povolená
* Ideální velikost, která se mění s oknem
- Největší povolená
= První je spodní a třetí horní mez.

?? Na co se ptá container query?
- Na šířku okna
* Na velikost obalujícího prvku
- Na typ zařízení
= Stejná komponenta se tak přizpůsobí místu, kam ji dáš.

?? Co vybere `form:has(:invalid)`?
* Formulář, který obsahuje neplatné políčko
- Neplatné políčko
- Všechny formuláře
= `:has()` vybírá prvek podle toho, co je uvnitř.

=== html-19-přístupnost 15

Přístupný web může použít i ten, kdo nevidí, neovládá myš, nerozezná barvy nebo má zrovna ruku v sádře. Pro řadu webů a e-shopů to v EU od roku 2025 vyžaduje i zákon.

Dobrá zpráva: většinu práce udělá správné HTML.

## Klávesnice

Odlož myš a projdi stránku klávesou Tab. Musíš se dostat na všechno, co jde použít, a pořád vidět, kde jsi.

```html
<style>
  a:focus-visible, button:focus-visible { outline: 3px solid orange; outline-offset: 2px; }
</style>
<a href="#obsah">Přeskočit na obsah</a>
<button>Tlačítko</button>
```

>! `outline: none` bez náhrady je jedna z nejhorších chyb. Kdo ovládá web klávesnicí, se na něm ztratí.

## Kontrast

Běžný text potřebuje poměr kontrastu aspoň **4,5 : 1**, velký 3 : 1. Světle šedá na bílé neprojde. Poměr ukáže výběr barvy ve vývojářských nástrojích.

Informaci nikdy nepředávej jen barvou. K červenému políčku přidej i text, co je špatně.

## Popisky

- obrázek má `alt`, políčko `<label>`
- tlačítko jen s ikonou potřebuje jméno: `<button aria-label="Zavřít">×</button>`
- stránka má `lang="cs"`, jeden `h1` a nadpisy popořadě

## ARIA

Atributy ARIA doplní, co HTML neumí říct. První pravidlo zní: když existuje vhodná značka, použij ji a ARIA vynech.

```html
<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden><li><a href="#a">Kurzy</a></li></ul>
<p role="status">Uloženo</p>
```

- `aria-expanded` je panel otevřený?
- `aria-current="page"` aktuální stránka v menu
- `role="status"` čtečka změnu textu sama přečte
- `aria-hidden="true"` ozdoba, kterou má čtečka přeskočit

## Jak to ověřit

Lighthouse v prohlížeči najde část chyb. Zbytek jen zkouška klávesnicí a čtečkou (NVDA na Windows, VoiceOver na Macu).

!! Oprav formulář

Stránka má čtyři chyby: políčko nemá popisek, tlačítko s křížkem nemá jméno, obrázek nemá popis a zaměření není vidět. Oprav je. Křížek pojmenuj `Zavřít`, obrázek `Logo školy`.

? `<label for>`, `aria-label`, `alt` a místo `outline: none` viditelný `:focus-visible`.

```start
<style>
  *:focus { outline: none; }
</style>
<img src="logo.png">
<form>
  E-mail <input id="email" type="email">
  <button type="button">×</button>
</form>
```
```reseni
<style>
  :focus-visible { outline: 3px solid orange; }
</style>
<img src="logo.png" alt="Logo školy">
<form>
  <label for="email">E-mail</label> <input id="email" type="email">
  <button type="button" aria-label="Zavřít">×</button>
</form>
```
```testy
// test: Obrázek a křížek mají jméno
eq([$("img").getAttribute("alt"), $("button").getAttribute("aria-label")], ["Logo školy", "Zavřít"]);
// test: Políčko má popisek
assert($("#email").labels.length === 1 && $("#email").labels[0].textContent.includes("E-mail"));
// test: Zaměření není schované
assert(!pravidla().some((r) => r.selectorText?.includes(":focus") && /^(none|0px|0)/.test(r.style.outlineStyle || r.style.outlineWidth || r.style.outline)), "outline: none pořád platí.");
```

!! Čitelné barvy

Text a tlačítko mají slabý kontrast. Uprav barvy textu tak, aby poměr byl aspoň 4,5 : 1. Pozadí neměň.

? Na světlém pozadí ztmav text, na oranžovém tlačítku použij místo bílé skoro černou.

```start
<style>
  body { background: white; }
  p { color: #aaaaaa; }
  button { background: orange; color: white; border: 0; padding: 10px; }
</style>
<p>Důležitá informace</p>
<button>Koupit</button>
```
```reseni
<style>
  body { background: white; }
  p { color: #444444; }
  button { background: orange; color: #1a1a1a; border: 0; padding: 10px; }
</style>
<p>Důležitá informace</p>
<button>Koupit</button>
```
```testy
// test: Text na bílé
const jas = (b) => { const [r, g, m] = b.match(/[\d.]+/g).map(Number).map((x) => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * m; };
const k = (a, b) => { const [x, y] = [jas(a), jas(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const p1 = k(styl("p", "color"), "rgb(255,255,255)"); assert(p1 >= 4.5, `Kontrast je jen ${p1.toFixed(1)} : 1.`);
// test: Text na tlačítku
const jas = (b) => { const [r, g, m] = b.match(/[\d.]+/g).map(Number).map((x) => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * m; };
const s = [jas(styl("button", "color")), jas(styl("button", "background-color"))].sort((p, q) => q - p); const p2 = (s[0] + 0.05) / (s[1] + 0.05); assert(p2 >= 4.5, `Kontrast je jen ${p2.toFixed(1)} : 1.`);
// test: Pozadí tlačítka zůstalo
eq(styl("button", "background-color"), "rgb(255, 165, 0)");
```

?? Jaký kontrast potřebuje běžný text?
- 2 : 1
* 4,5 : 1
- 21 : 1
= 21 : 1 je největší možný, černá na bílé.

?? Co je první pravidlo ARIA?
- Přidat `role` každému prvku
* Když existuje vhodná HTML značka, použít ji místo ARIA
- Používat jen `aria-label`
= Skutečné tlačítko umí víc než `div` s rolí tlačítka.

?? Jak pojmenovat tlačítko, na kterém je jen ikona?
- `title` u ikony
* `aria-label`
- Nijak, ikona stačí
= Čtečka by jinak oznámila jen „tlačítko“.

@ Závěrečný projekt

=== html-20-malý-projekt 60

Postavíš úvodní stránku kavárny: záhlaví s menu, úvodní blok, nabídku v kartách, kontaktní formulář a patičku. Na mobilu i na počítači.

## Postup

1. **Obsah v HTML.** Žádné styly, jen správné značky. Stránka musí dávat smysl i takhle.
2. **Základ stylů.** `box-sizing`, písmo, barvy v proměnných.
3. **Mobil.** Vše pod sebou, dost místa kolem textu.
4. **Větší obrazovky.** Karty do mřížky, menu vedle loga.
5. **Doladění.** Stavy `:hover` a `:focus-visible`, kontrola klávesnicí a kontrastu.

## Základ, který použiješ pokaždé

```css
*, *::before, *::after { box-sizing: border-box; }
:root {
  --hlavni: #6f4e37;
  --svetla: #faf6f1;
  --text: #2b2118;
}
body {
  margin: 0;
  font: 1rem/1.6 system-ui, sans-serif;
  color: var(--text);
  background: var(--svetla);
}
img { max-width: 100%; height: auto; }
```

## Na co se zapomíná

- `<title>` a `<meta name="description">` pro vyhledávače
- jeden `h1`
- dlouhý text a dlouhá slova: vyzkoušej, jestli nic nepřeteče
- obrázky ve správné velikosti

> Hotovou stránku můžeš zdarma zveřejnit přes GitHub Pages, Netlify nebo Vercel.

!! 1. Kostra stránky

Napiš HTML bez stylů: `header` s navigací (aspoň 3 odkazy na části stránky), `main` s hlavním nadpisem, sekcí `#nabidka` se třemi `article` (každý má `h3`), sekcí `#kontakt` s formulářem (políčko `email` s popiskem a tlačítko) a `footer`.

? Odkazy v menu vedou na `#nabidka`, `#kontakt` a podobně. Musí existovat prvek s takovým `id`.

```start
<header>
  <a href="#">Kavárna Zrno</a>
</header>
<main>

</main>
```
```reseni
<header>
  <a href="#uvod">Kavárna Zrno</a>
  <nav aria-label="Hlavní">
    <ul>
      <li><a href="#uvod">Úvod</a></li>
      <li><a href="#nabidka">Nabídka</a></li>
      <li><a href="#kontakt">Kontakt</a></li>
    </ul>
  </nav>
</header>
<main>
  <section id="uvod">
    <h1>Káva pražená za rohem</h1>
    <p>Otevřeno každý den od sedmi.</p>
  </section>
  <section id="nabidka">
    <h2>Nabídka</h2>
    <article><h3>Espresso</h3><p>45 Kč</p></article>
    <article><h3>Filtr</h3><p>65 Kč</p></article>
    <article><h3>Koláč dne</h3><p>55 Kč</p></article>
  </section>
  <section id="kontakt">
    <h2>Napiš nám</h2>
    <form>
      <label for="email">E-mail</label>
      <input id="email" name="email" type="email" required>
      <button>Odeslat</button>
    </form>
  </section>
</main>
<footer>© 2027 Kavárna Zrno</footer>
```
```testy
// test: Navigace vede na existující části
const o = $$("header nav a"); assert(o.length >= 3, "Čekám aspoň tři odkazy."); for (const a of o) { const h = a.getAttribute("href"); assert(h?.length > 1 && document.getElementById(h.slice(1)), `Odkaz ${h} nikam nevede.`); }
// test: Jeden hlavní nadpis
eq($$("h1").length, 1);
// test: Tři karty s nadpisem
eq($$("#nabidka article h3").length, 3);
// test: Formulář s popiskem
assert($("#kontakt form button") && $("#kontakt [name=email]")?.labels.length);
// test: Patička
assert($("body > footer"));
```

!! 2. Vzhled

Ke kostře doplň styly: barva `--hlavni` v proměnné použitá na pozadí tlačítka, záhlaví jako flexbox s logem a menu na krajích, karty v mřížce, která sama mění počet sloupců (aspoň 140 px), a viditelné zaměření pro klávesnici.

? Mřížka: `repeat(auto-fit, minmax(140px, 1fr))`. Zaměření: `:focus-visible { outline: … }`.

```start
<style>
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; font: 1rem/1.6 system-ui, sans-serif; }
</style>
<header>
  <strong>Zrno</strong>
  <nav><a href="#n">Menu</a></nav>
</header>
<main>
  <section class="karty" id="n">
    <article>Espresso</article><article>Filtr</article><article>Koláč</article><article>Čaj</article>
  </section>
  <button>Objednat</button>
</main>
```
```reseni
<style>
  *, *::before, *::after { box-sizing: border-box; }
  :root { --hlavni: #6f4e37; }
  body { margin: 0; font: 1rem/1.6 system-ui, sans-serif; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 1rem; }
  main { padding: 1rem; }
  .karty { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 1rem; }
  article { padding: 1rem; border: 1px solid #ddd; border-radius: 12px; }
  button { margin-top: 1rem; padding: 12px 24px; border: 0; border-radius: 8px; background: var(--hlavni); color: white; }
  :focus-visible { outline: 3px solid orange; outline-offset: 2px; }
</style>
<header>
  <strong>Zrno</strong>
  <nav><a href="#n">Menu</a></nav>
</header>
<main>
  <section class="karty" id="n">
    <article>Espresso</article><article>Filtr</article><article>Koláč</article><article>Čaj</article>
  </section>
  <button>Objednat</button>
</main>
```
```testy
// test: Tlačítko používá proměnnou
document.documentElement.style.setProperty("--hlavni", "rgb(9, 8, 7)"); const b = styl("button", "background-color"); document.documentElement.style.removeProperty("--hlavni"); eq(b, "rgb(9, 8, 7)"); assert(styl(document.documentElement, "--hlavni"), "Proměnná má být definovaná na :root.");
// test: Logo a menu na krajích záhlaví
eq(styl("header", "display"), "flex"); const s = $("header strong").getBoundingClientRect(), n = $("nav").getBoundingClientRect(), h = $("header").getBoundingClientRect(); assert(Math.abs((s.left - h.left) - (h.right - n.right)) < 2 && n.left > s.right);
// test: Karty mění počet sloupců
const k = $(".karty"), p = (w) => { k.style.width = w; const c = styl(k, "grid-template-columns").split(" ").length; k.style.width = ""; return c; }; eq([p("200px"), p("700px")], [1, 4]);
// test: Viditelné zaměření
assert(pravidla().some((r) => r.selectorText?.includes(":focus") && r.style.outline && !/none/.test(r.style.outline)));
```

?? Čím začít?
- Barvami
* Obsahem ve správných HTML značkách
- Animacemi
= Dobře postavené HTML funguje i bez stylů a styluje se snáz.

?? Jak ověříš, že stránka funguje na mobilu?
- Zmenším písmo
* Vyzkouším ji v různých šířkách a na skutečném telefonu
- Stačí značka `viewport`
= Simulace v prohlížeči odhalí většinu chyb, telefon zbytek.

?? Proč mít barvy v proměnných?
* Celý vzhled změníš na jednom místě
- Stránka se načte rychleji
- Barvy jsou sytější
= Usnadní to i tmavý režim.
