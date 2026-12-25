@ JavaScript na stránce

=== javascript-18-dom-základy 15

Prohlížeč si z HTML postaví strom objektů. Říká se mu **DOM** a JavaScript ho umí číst i měnit. Vše začíná u objektu `document`.

```html
<h1 id="nadpis">Ahoj</h1>
<p class="info">První</p>
<p class="info">Druhý</p>
<script>
  const nadpis = document.querySelector("#nadpis");
  nadpis.textContent = "Změněno skriptem";

  const odstavce = document.querySelectorAll(".info");
  odstavce.forEach((p, i) => {
    p.textContent = `${i + 1}. odstavec`;
  });
</script>
```

- `querySelector(selektor)` vrátí první vyhovující prvek, nebo `null`
- `querySelectorAll(selektor)` vrátí všechny

Selektory jsou stejné jako v CSS: `#id`, `.trida`, `nav a`, `input[type=email]`.

## Čtení a zápis obsahu

- `textContent` je čistý text
- `innerHTML` je HTML, které se vyhodnotí
- `value` je obsah políčka formuláře

>! Do `innerHTML` nikdy nedávej text od uživatele. Kdyby napsal kousek HTML se skriptem, spustil by se ostatním na stránce. Tomuhle útoku se říká XSS. Na text používej `textContent`.

## Prvek chybí

Nejčastější chyba je `Cannot read properties of null`. Znamená, že `querySelector` nic nenašel: překlep v selektoru, nebo skript běží dřív, než prvek vznikl. Pomůže `defer`.

!![dom:javascript] Doplň vizitku

Do prvku `#jmeno` napiš `Eva Malá`, do `#profese` text `Programátorka`.

? Prvek najdi přes `document.querySelector("#jmeno")` a nastav `textContent`.

```setup
<h2 id="jmeno">?</h2>
<p id="profese">?</p>
```
```start
const jmeno = document.querySelector("#jmeno");
```
```reseni
const jmeno = document.querySelector("#jmeno");
jmeno.textContent = "Eva Malá";
document.querySelector("#profese").textContent = "Programátorka";
```
```testy
// test: Jméno
eq($("#jmeno").textContent, "Eva Malá");
// test: Profese
eq($("#profese").textContent, "Programátorka");
```

!![dom:javascript] Součet tabulky

Sečti čísla ve všech prvcích `.cena` a výsledek s ` Kč` zapiš do `#celkem`.

? Text prvku převeď přes `Number(prvek.textContent)`. Smyčka `for...of` funguje i na výsledek `querySelectorAll`.

```setup
<ul>
  <li>Chleba <b class="cena">42</b></li>
  <li>Máslo <b class="cena">65</b></li>
  <li>Sýr <b class="cena">93</b></li>
</ul>
<p>Celkem: <strong id="celkem">?</strong></p>
```
```start
let soucet = 0;
```
```reseni
let soucet = 0;
for (const prvek of document.querySelectorAll(".cena")) {
  soucet += Number(prvek.textContent);
}
document.querySelector("#celkem").textContent = `${soucet} Kč`;
```
```testy
// test: Celkem je 200 Kč
eq($("#celkem").textContent, "200 Kč");
// test: Ceny čteš ze stránky
assert(kod.includes(".cena") && !kod.includes("200"));
```

?? Co vrátí `querySelector`, když nic nenajde?
- Prázdný prvek
* `null`
- Chybu
= Chyba přijde až při práci s výsledkem.

?? Proč na text od uživatele použít `textContent`?
- Je kratší
* Nevyhodnotí HTML, takže nespustí cizí kód
- `innerHTML` neumí češtinu
= Je to základní obrana proti útoku XSS.

?? Co je DOM?
* Strom objektů, který prohlížeč vytvoří z HTML
- Druh programovacího jazyka
- Soubor se styly
= Změna v DOM se hned projeví na stránce.

=== javascript-19-dom-manipulace 15

Nový prvek vznikne ve dvou krocích: vytvoříš ho a připojíš do stránky.

```html
<ul id="seznam"><li>První</li></ul>
<script>
  const li = document.createElement("li");
  li.textContent = "Druhý";
  li.className = "novy";
  document.querySelector("#seznam").append(li);
</script>
```

- `rodic.append(x)` na konec, `prepend(x)` na začátek
- `prvek.before(x)`, `after(x)` vedle prvku
- `prvek.replaceWith(x)` nahradí, `remove()` odstraní
- `rodic.replaceChildren()` vyprázdní

## Třídy a atributy

```html
<img id="foto" alt="">
<script>
  const foto = document.querySelector("#foto");
  foto.setAttribute("alt", "Západ slunce");
  foto.classList.add("velke");
  foto.classList.toggle("oblibene");
  console.log(foto.outerHTML);
</script>
```

`classList` umí `add`, `remove`, `toggle` a `contains`. Většinu atributů přečteš i jako vlastnost: `foto.alt`, `odkaz.href`, `tlacitko.disabled = true`.

## Vykreslení ze seznamu dat

Tenhle vzor použiješ pořád: data drž v poli a funkce z nich postaví stránku znovu.

```html
<ul id="ukoly"></ul>
<script>
  const ukoly = ["Nákup", "Úklid"];
  function vykresli() {
    document.querySelector("#ukoly").replaceChildren(
      ...ukoly.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      })
    );
  }
  vykresli();
  ukoly.push("Úkol z češtiny");
  vykresli();
</script>
```

Stránka vždy odpovídá datům a nemusíš hlídat, co se kde změnilo.

!![dom:javascript] Seznam měst

Pro každé město z pole vytvoř `<li>` a přidej ho do `#mesta`. Prahu navíc označ třídou `hlavni`.

? Ve smyčce: `createElement`, `textContent`, případně `classList.add` a `append`.

```setup
<style>.hlavni { font-weight: bold; color: seagreen; }</style>
<ul id="mesta"></ul>
```
```start
const mesta = ["Brno", "Praha", "Ostrava"];
```
```reseni
const mesta = ["Brno", "Praha", "Ostrava"];
const seznam = document.querySelector("#mesta");
for (const mesto of mesta) {
  const li = document.createElement("li");
  li.textContent = mesto;
  if (mesto === "Praha") li.classList.add("hlavni");
  seznam.append(li);
}
```
```testy
// test: Tři položky ve správném pořadí
eq($$("#mesta li").map((x) => x.textContent), ["Brno", "Praha", "Ostrava"]);
// test: Jen Praha má třídu `hlavni`
eq($$(".hlavni").map((x) => x.textContent), ["Praha"]);
```

!![dom:javascript] Úklid seznamu

Odstraň ze stránky všechny prvky s třídou `hotovo` a do `#zbyva` napiš počet těch, které v seznamu zůstaly.

? Projdi `querySelectorAll(".hotovo")` a na každém zavolej `remove()`. Potom spočítej zbylé `li`.

```setup
<ul>
  <li class="hotovo">Vstát</li>
  <li>Naučit se DOM</li>
  <li class="hotovo">Snídaně</li>
  <li>Jít běhat</li>
</ul>
<p>Zbývá: <b id="zbyva">?</b></p>
```
```start
const hotove = document.querySelectorAll(".hotovo");
```
```reseni
const hotove = document.querySelectorAll(".hotovo");
hotove.forEach((li) => li.remove());
document.querySelector("#zbyva").textContent = document.querySelectorAll("li").length;
```
```testy
// test: Hotové úkoly zmizely
eq($$("li").map((x) => x.textContent), ["Naučit se DOM", "Jít běhat"]);
// test: Zbývají dva
eq($("#zbyva").textContent, "2");
```

?? Kdy se prvek z `createElement` objeví na stránce?
- Hned po vytvoření
* Až po připojení, třeba přes `append`
- Po obnovení stránky
= Do té doby existuje jen v paměti.

?? Co dělá `classList.toggle("a")`?
* Třídu přidá, když chybí, a odebere, když je přítomná
- Vždy ji přidá
- Nahradí všechny třídy
= Hodí se na přepínače.

?? Jaká je výhoda vykreslení z dat?
- Nepotřebuje HTML
* Stránka vždy odpovídá datům
- Funguje bez JavaScriptu
= Změníš data, zavoláš jednu funkci a nemusíš hledat, co kde upravit.

=== javascript-20-dom-události 16

Stránka reaguje na události: kliknutí, psaní, pohyb myši. Funkci, která se má zavolat, zaregistruješ přes `addEventListener`.

```html
<button id="plus">Kliknuto 0×</button>
<script>
  let pocet = 0;
  const tlacitko = document.querySelector("#plus");
  tlacitko.addEventListener("click", () => {
    pocet++;
    tlacitko.textContent = `Kliknuto ${pocet}×`;
  });
</script>
```

Časté události: `click`, `input`, `change`, `submit`, `keydown`, `focus`, `scroll`.

>! Funkci předávej bez závorek: `addEventListener("click", uloz)`. Se závorkami by se zavolala hned a na kliknutí by nezbylo nic.

## Objekt události

Funkce dostane objekt s podrobnostmi.

- `e.target` prvek, na kterém událost vznikla
- `e.key` stisknutá klávesa
- `e.preventDefault()` zruší výchozí chování, třeba odeslání formuláře

## Bublání a delegování

Událost po prvku pokračuje na jeho rodiče, pak na prarodiče. Místo posluchače na každém tlačítku proto stačí jeden na společném rodiči. Funguje i pro prvky přidané později.

```html
<ul id="menu">
  <li><button data-jidlo="pizza">Pizza</button></li>
  <li><button data-jidlo="salát">Salát</button></li>
</ul>
<p id="volba">Vyber si</p>
<script>
  document.querySelector("#menu").addEventListener("click", (e) => {
    const tlacitko = e.target.closest("button");
    if (!tlacitko) return;
    document.querySelector("#volba").textContent = `Dáš si: ${tlacitko.dataset.jidlo}`;
  });
</script>
```

`closest` najde nejbližšího předka, který odpovídá selektoru. Pomůže, když uživatel klikne na ikonu uvnitř tlačítka.

!![dom:javascript] Počítadlo

Tlačítko `#plus` přičítá jedničku, `#minus` odečítá, ale nikdy pod nulu. Hodnotu ukazuj v `#hodnota`.

? Hodnotu drž v proměnné. Po každé změně ji zapiš do stránky.

```setup
<button id="minus">−</button>
<strong id="hodnota">0</strong>
<button id="plus">+</button>
```
```start
let hodnota = 0;
```
```reseni
let hodnota = 0;
const vystup = document.querySelector("#hodnota");
document.querySelector("#plus").addEventListener("click", () => {
  hodnota++;
  vystup.textContent = hodnota;
});
document.querySelector("#minus").addEventListener("click", () => {
  if (hodnota > 0) hodnota--;
  vystup.textContent = hodnota;
});
```
```testy
// test: Tři plus a jedno minus dají 2
$("#plus").click(); $("#plus").click(); $("#plus").click(); $("#minus").click();
eq($("#hodnota").textContent, "2");
// test: Pod nulu to nejde
for (let i = 0; i < 5; i++) $("#minus").click();
eq($("#hodnota").textContent, "0");
// test: Po dně jde zase nahoru
$("#plus").click();
eq($("#hodnota").textContent, "1");
```

!![dom:javascript] Mazání položek

Kliknutí na křížek smaže jeho řádek. Použij **jediný** posluchač na `#seznam`, musí fungovat i pro později přidané položky.

? Uvnitř ověř `e.target.matches(".smazat")` a řádek najdi přes `e.target.closest("li")`.

```setup
<ul id="seznam">
  <li>Mléko <button class="smazat">×</button></li>
  <li>Vejce <button class="smazat">×</button></li>
  <li>Mouka <button class="smazat">×</button></li>
</ul>
```
```start
const seznam = document.querySelector("#seznam");
```
```reseni
const seznam = document.querySelector("#seznam");
seznam.addEventListener("click", (e) => {
  if (!e.target.matches(".smazat")) return;
  e.target.closest("li").remove();
});
```
```testy
// test: Klik na text nic nesmaže
$("#seznam li").click();
eq($$("#seznam li").length, 3);
// test: Křížek smaže svůj řádek
$$(".smazat")[1].click();
eq($$("#seznam li").map((x) => x.firstChild.textContent.trim()), ["Mléko", "Mouka"]);
// test: Funguje na nově přidanou položku
$("#seznam").insertAdjacentHTML("beforeend", '<li id="nova">Sůl <button class="smazat">×</button></li>');
$("#nova button").click();
assert(!$("#nova"), "Nová položka nešla smazat.");
```

?? Jak správně zaregistrovat funkci `uloz`?
- `b.addEventListener("click", uloz())`
* `b.addEventListener("click", uloz)`
- `b.click = "uloz"`
= Předáváš funkci samotnou, zavolá ji prohlížeč.

?? Co je delegování událostí?
* Jeden posluchač na rodiči místo mnoha na potomcích
- Předání události na server
- Zrušení události
= Využívá toho, že události bublají nahoru.

?? Co dělá `e.preventDefault()`?
- Zastaví bublání
* Zruší výchozí chování prohlížeče
- Odebere posluchač
= Bublání zastavuje `e.stopPropagation()`.

=== javascript-21-formuláře 15

Formulář se standardně odešle na server a stránka se načte znovu. Když ho chceš zpracovat sám, zachyť událost `submit`. Vznikne i po stisku klávesy Enter, proto neposlouchej jen kliknutí na tlačítko.

```html
<form id="prihlaska">
  <label>Jméno <input name="jmeno" required></label>
  <label>Věk <input name="vek" type="number" min="6" value="15"></label>
  <button>Odeslat</button>
</form>
<p id="stav"></p>
<script>
  document.querySelector("#prihlaska").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    document.querySelector("#stav").textContent = JSON.stringify(data);
  });
</script>
```

`FormData` posbírá všechna políčka, která mají atribut `name`.

>! Hodnoty z formuláře jsou vždy texty, i z políčka typu `number`. Na číslo je převeď sám.

## Kontrola v HTML

Spoustu práce udělá prohlížeč: `required`, `minlength`, `min`, `max`, `type="email"`, `pattern`. Dokud pravidla neplatí, `submit` nenastane.

## Vlastní kontrola

Událost `input` přichází po každém znaku, `change` až po opuštění políčka. Chybu piš vedle políčka a řekni, jak ji opravit.

```html
<label>Heslo <input id="heslo" type="password" aria-describedby="rada"></label>
<p id="rada">Aspoň 8 znaků</p>
<script>
  const heslo = document.querySelector("#heslo");
  heslo.addEventListener("input", () => {
    const chybi = 8 - heslo.value.length;
    document.querySelector("#rada").textContent = chybi > 0 ? `Ještě ${chybi} znaků` : "V pořádku";
  });
</script>
```

> Kontrola v prohlížeči je jen pohodlí pro uživatele. Obejít ji umí každý, takže server musí vše ověřit znovu.

!![dom:javascript] Přidej úkol

Po odeslání formuláře přidej text z políčka jako `<li>` do `#ukoly` a políčko vyprázdni. Text ořízni a prázdný nepřidávej.

? `e.preventDefault()`, pak `input.value.trim()`. Vyprázdníš ho přes `input.value = ""` nebo `form.reset()`.

```setup
<form id="novy"><input name="text" aria-label="Úkol"><button>Přidat</button></form>
<ul id="ukoly"></ul>
```
```start
const form = document.querySelector("#novy");
```
```reseni
const form = document.querySelector("#novy");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = form.querySelector("input");
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement("li");
  li.textContent = text;
  document.querySelector("#ukoly").append(li);
  form.reset();
});
```
```testy
// test: Přidá oříznutý text a políčko vyprázdní
$("#novy input").value = "  Nákup "; $("#novy").dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
eq($$("#ukoly li").map((x) => x.textContent), ["Nákup"]);
eq($("#novy input").value, "");
// test: Prázdný text nepřidá
$("#novy input").value = "   "; $("#novy").dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
eq($$("#ukoly li").length, 1);
// test: HTML v textu se nevyhodnotí
$("#novy input").value = "<b>x</b>"; $("#novy").dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
eq($$("#ukoly b").length, 0);
```

!![dom:javascript] Shoda hesel

Při psaní do kteréhokoli políčka porovnej hesla. Do `#stav` napiš `Hesla se shodují`, nebo `Hesla se liší`. Tlačítko je povolené jen při shodě neprázdných hesel.

? Jednu funkci `zkontroluj` přidej na událost `input` obou políček. Tlačítko řídí `tlacitko.disabled`.

```setup
<input id="h1" type="password" aria-label="Heslo">
<input id="h2" type="password" aria-label="Heslo znovu">
<button id="ok" disabled>Uložit</button>
<p id="stav"></p>
```
```start
const h1 = document.querySelector("#h1");
const h2 = document.querySelector("#h2");
```
```reseni
const h1 = document.querySelector("#h1");
const h2 = document.querySelector("#h2");
function zkontroluj() {
  const shoda = h1.value === h2.value;
  document.querySelector("#stav").textContent = shoda ? "Hesla se shodují" : "Hesla se liší";
  document.querySelector("#ok").disabled = !shoda || h1.value === "";
}
h1.addEventListener("input", zkontroluj);
h2.addEventListener("input", zkontroluj);
```
```testy
// test: Různá hesla
$("#h1").value = "abc"; $("#h1").dispatchEvent(new Event("input"));
eq($("#stav").textContent, "Hesla se liší"); assert($("#ok").disabled);
// test: Stejná hesla povolí tlačítko
$("#h2").value = "abc"; $("#h2").dispatchEvent(new Event("input"));
eq($("#stav").textContent, "Hesla se shodují"); assert(!$("#ok").disabled, "Tlačítko má být povolené.");
// test: Prázdná hesla ho nepovolí
$("#h1").value = ""; $("#h2").value = ""; $("#h2").dispatchEvent(new Event("input"));
assert($("#ok").disabled);
```

?? Proč poslouchat `submit`, a ne kliknutí na tlačítko?
* Formulář jde odeslat i klávesou Enter
- Kliknutí nefunguje na mobilu
- `submit` je rychlejší
= `submit` navíc nastane až po úspěšné kontrole políček.

?? Co musí mít políčko, aby ho našlo `FormData`?
- `id`
* `name`
- `class`
= Jméno se stane klíčem v datech.

?? Stačí kontrola dat v prohlížeči?
- Ano
* Ne, server je musí ověřit znovu
- Jen u hesel
= Požadavek může poslat kdokoli úplně bez tvé stránky.

=== javascript-22-css-v-js 12

Vzhled měň hlavně přidáním a odebráním třídy. Styly zůstanou v CSS a skript říká jen, **v jakém stavu** prvek je.

```html
<style>
  .karta { padding: 1rem; border: 2px solid silver; }
  .karta.vybrana { border-color: seagreen; background: honeydew; }
</style>
<div class="karta">Klikni na mě</div>
<script>
  const karta = document.querySelector(".karta");
  karta.addEventListener("click", () => karta.classList.toggle("vybrana"));
</script>
```

## Vlastnost style

Hodí se na hodnoty, které předem neznáš, třeba šířku ukazatele. Názvy se píšou `camelCase` a jednotku musíš připsat.

```html
<div style="background: #ddd"><div id="pruh" style="height: 12px; background: seagreen"></div></div>
<script>
  const splneno = 7, celkem = 10;
  document.querySelector("#pruh").style.width = `${(splneno / celkem) * 100}%`;
</script>
```

`prvek.style` vidí jen styly zapsané přímo na prvku. Skutečnou hodnotu po započtení CSS vrátí `getComputedStyle(prvek).color`.

## CSS proměnné

Jednou změnou přebarvíš celou stránku.

```html
<style>
  :root { --barva: teal; }
  h2 { color: var(--barva); }
</style>
<h2>Nadpis</h2>
<script>
  document.documentElement.style.setProperty("--barva", "crimson");
</script>
```

## dataset

Do HTML si můžeš uložit vlastní údaje jako atributy `data-…`. V JavaScriptu jsou v `dataset`, pomlčky se mění na velká písmena: `data-cena-kc` je `dataset.cenaKc`. Hodnota je vždy text.

!![dom:javascript] Tmavý režim

Kliknutí na `#prepinac` přepne třídu `tmavy` na `document.body` a změní text tlačítka: v tmavém režimu `Světlý režim`, ve světlém `Tmavý režim`.

? `classList.toggle` vrací `true`, když třídu právě přidal.

```setup
<style>body.tmavy { background: #111; color: #eee; }</style>
<button id="prepinac">Tmavý režim</button>
<p>Nějaký text.</p>
```
```start
const prepinac = document.querySelector("#prepinac");
```
```reseni
const prepinac = document.querySelector("#prepinac");
prepinac.addEventListener("click", () => {
  const tmavy = document.body.classList.toggle("tmavy");
  prepinac.textContent = tmavy ? "Světlý režim" : "Tmavý režim";
});
```
```testy
// test: První klik zapne tmavý režim
$("#prepinac").click();
assert(document.body.classList.contains("tmavy")); eq($("#prepinac").textContent, "Světlý režim");
// test: Druhý klik ho vypne
$("#prepinac").click();
assert(!document.body.classList.contains("tmavy")); eq($("#prepinac").textContent, "Tmavý režim");
```

!![dom:javascript] Ukazatel ceny

Každý sloupec má v `data-cena` částku. Nastav mu šířku v procentech tak, aby nejdražší měl 100 %.

? Ceny přečti přes `Number(s.dataset.cena)`, maximum najdi přes `Math.max(...ceny)`.

```setup
<style>.sloupec { background: seagreen; color: white; margin: 4px 0; white-space: nowrap; }</style>
<div class="sloupec" data-cena="50">Čaj</div>
<div class="sloupec" data-cena="200">Oběd</div>
<div class="sloupec" data-cena="100">Zákusek</div>
```
```start
const sloupce = [...document.querySelectorAll(".sloupec")];
```
```reseni
const sloupce = [...document.querySelectorAll(".sloupec")];
const nejvic = Math.max(...sloupce.map((s) => Number(s.dataset.cena)));
for (const s of sloupce) {
  s.style.width = `${(Number(s.dataset.cena) / nejvic) * 100}%`;
}
```
```testy
// test: Šířky jsou 25 %, 100 % a 50 %
eq($$(".sloupec").map((s) => s.style.width), ["25%", "100%", "50%"]);
// test: Ceny čteš z `dataset`
assert(kod.includes("dataset"));
```

?? Jak nejlépe změnit vzhled prvku po kliknutí?
- Přepsat `style` u každé vlastnosti
* Přepnout třídu a styl nechat v CSS
- Smazat prvek a vytvořit nový
= Vzhled zůstane na jednom místě a jde měnit bez zásahu do skriptu.

?? Jak přečteš `data-pocet-kusu="3"`?
- `prvek.data.pocet`
* `prvek.dataset.pocetKusu`
- `prvek.dataset["pocet-kusu"]`
= Výsledek je text `"3"`.

?? Co je špatně na `prvek.style.width = 50`?
* Chybí jednotka
- Šířka nejde měnit
- Číslo musí být větší
= Správně je `"50px"` nebo `"50%"`.

=== javascript-23-localstorage 14

`localStorage` je malé úložiště v prohlížeči. Data přežijí zavření okna i restart počítače.

```html
<p id="info"></p>
<script>
  localStorage.setItem("jmeno", "Eva");
  document.querySelector("#info").textContent = `Uloženo: ${localStorage.getItem("jmeno")}`;
  localStorage.removeItem("jmeno");
  console.log(localStorage.getItem("jmeno"));
</script>
```

- `getItem` vrátí text, nebo `null`, když klíč chybí
- `clear()` smaže vše, co web uložil
- `sessionStorage` funguje stejně, ale jen do zavření panelu

## Objekty přes JSON

Úložiště umí jen texty. Objekt by se uložil jako `[object Object]`. Převeď ho na JSON a zpátky.

```javascript nespoustet
const nastaveni = { tema: "tmavé", hlasitost: 0.4 };
localStorage.setItem("nastaveni", JSON.stringify(nastaveni));

const ulozene = JSON.parse(localStorage.getItem("nastaveni")) ?? { tema: "světlé" };
```

`JSON.parse(null)` vrátí `null`, takže `??` dodá výchozí hodnotu.

## Na co si dát pozor

- Obsah vidí a může změnit uživatel i každý skript na stránce. **Hesla ani přihlašovací tokeny tam nepatří.**
- Vejde se zhruba 5 MB.
- Data má každý web svoje a každý prohlížeč taky. Na telefonu je neuvidíš.
- Uložená data mohou být poškozená nebo ze starší verze, čtení proto obal do `try`.

!![dom:javascript] Pamatuj si jméno

Při psaní do `#jmeno` ukládej hodnotu pod klíč `jmeno`. Funkce `nacti()` ji z úložiště vloží zpět do políčka. Když nic uloženo není, vloží prázdný text.

? Ukládej v události `input`. Při čtení použij `?? ""`.

```setup
<input id="jmeno" aria-label="Jméno">
```
```start
const pole = document.querySelector("#jmeno");

function nacti() {
}
nacti();
```
```reseni
const pole = document.querySelector("#jmeno");

function nacti() {
  pole.value = localStorage.getItem("jmeno") ?? "";
}
nacti();

pole.addEventListener("input", () => {
  localStorage.setItem("jmeno", pole.value);
});
```
```testy
// test: Psaní se ukládá
$("#jmeno").value = "Iva"; $("#jmeno").dispatchEvent(new Event("input"));
eq(localStorage.getItem("jmeno"), "Iva");
// test: Načtení vrátí hodnotu
$("#jmeno").value = "x"; nacti(); eq($("#jmeno").value, "Iva");
// test: Bez uložené hodnoty je políčko prázdné
localStorage.clear(); nacti(); eq($("#jmeno").value, "");
```

!![dom:javascript] Bezpečné úložiště

Napiš `uloz(klic, hodnota)` a `nacti(klic, vychozi)`, které pracují s libovolnými daty přes JSON. Když klíč chybí nebo je uložený text poškozený, vrátí `nacti` výchozí hodnotu.

? `JSON.parse` poškozeného textu vyhodí chybu, zachyť ji přes `try … catch`.

```setup
<p>Pracuj s konzolí.</p>
```
```start
function uloz(klic, hodnota) {
  localStorage.setItem(klic, hodnota);
}

function nacti(klic, vychozi) {
  return localStorage.getItem(klic);
}
```
```reseni
function uloz(klic, hodnota) {
  localStorage.setItem(klic, JSON.stringify(hodnota));
}

function nacti(klic, vychozi) {
  try {
    return JSON.parse(localStorage.getItem(klic)) ?? vychozi;
  } catch {
    return vychozi;
  }
}
```
```testy
// test: Uloží a načte objekt
uloz("a", { x: [1, 2] }); eq(nacti("a", null), { x: [1, 2] });
// test: Chybějící klíč vrátí výchozí hodnotu
eq(nacti("neni", 7), 7);
// test: Poškozená data vrátí výchozí hodnotu
localStorage.setItem("zle", "{rozbité"); eq(nacti("zle", []), []);
// test: Uloží i false a nulu
uloz("n", 0); uloz("f", false); eq([nacti("n", 5), nacti("f", true)], [0, false]);
```

?? Co vrátí `getItem` pro neexistující klíč?
- Prázdný text
* `null`
- Chybu
= Proto se hodí `?? výchozí hodnota`.

?? Jak uložíš objekt?
- Rovnou, `setItem("a", objekt)`
* Převedený přes `JSON.stringify`
- Nejde to
= Bez převodu by se uložil text `[object Object]`.

?? Co do `localStorage` nepatří?
- Barevné téma
- Rozepsaný text
* Heslo
= Přečte ho každý skript, který na stránce běží.
