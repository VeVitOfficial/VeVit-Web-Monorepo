@ Struktura stránky v HTML

=== html-01-úvod-do-html 10

HTML popisuje, **co** na stránce je: nadpis, odstavec, obrázek. Jak to vypadá, řeší až CSS. Prohlížeč HTML přečte a stránku podle něj postaví.

Základem je **značka** (tag). Většina jich je v páru: otevírací `<p>` a zavírací `</p>`. Celku i s obsahem se říká prvek. Doplňující údaje jsou **atributy**, například `href="…"`.

## Kostra dokumentu

```html
<!DOCTYPE html>
<html lang="cs">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Moje první stránka</title>
  </head>
  <body>
    <h1>Ahoj, světe!</h1>
    <p>Tohle je odstavec.</p>
  </body>
</html>
```

- `<!DOCTYPE html>` říká, že jde o moderní HTML
- `lang="cs"` pomůže překladačům a čtečkám obrazovky
- `<head>` jsou údaje o stránce, které na ní nejsou vidět
- `charset="utf-8"` zajistí správnou diakritiku
- `viewport` zařídí rozumnou velikost na telefonu
- `<body>` je viditelný obsah

> Vytvoř si soubor `index.html`, vlož do něj kostru a otevři ho v prohlížeči. Na každém webu se můžeš podívat na zdrojový kód klávesami Ctrl+U.

## Vnořování

Prvky jdou vkládat do sebe, ale nesmí se křížit. Co jsi otevřel naposledy, zavíráš první: `<p>Tohle je <strong>důležité</strong>.</p>`.

Prohlížeč chyby opravuje mlčky a po svém. Stránku proto kontroluj na validator.w3.org.

!! První stránka

Doplň do těla stránky nadpis `<h1>` s textem `Moje stránka` a pod něj dva odstavce s libovolným textem. Vyplň i titulek stránky.

? Titulek patří do značky `<title>` v hlavičce, ostatní mezi `<body>` a `</body>`.

```start
<!DOCTYPE html>
<html lang="cs">
  <head>
    <meta charset="utf-8">
    <title></title>
  </head>
  <body>

  </body>
</html>
```
```reseni
<!DOCTYPE html>
<html lang="cs">
  <head>
    <meta charset="utf-8">
    <title>Moje stránka</title>
  </head>
  <body>
    <h1>Moje stránka</h1>
    <p>Učím se HTML.</p>
    <p>Baví mě to.</p>
  </body>
</html>
```
```testy
// test: Nadpis první úrovně
eq($("h1")?.textContent.trim(), "Moje stránka");
// test: Dva neprázdné odstavce
assert($$("body p").filter((p) => p.textContent.trim()).length >= 2, "Čekám dva odstavce s textem.");
// test: Stránka má titulek
assert(document.title.trim(), "Vyplň značku title.");
```

!! Oprav vnoření

Značky jsou zkřížené a jedna chybí. Oprav je: slovo `velmi` má být uvnitř odstavce důležité (`strong`) a druhá věta má být samostatný odstavec.

? Každá otevřená značka potřebuje zavírací. `</strong>` patří před `</p>`.

```start
<p>HTML je <strong>velmi</p></strong> jednoduché.
<p>Stačí to zkusit.
```
```reseni
<p>HTML je <strong>velmi</strong> jednoduché.</p>
<p>Stačí to zkusit.</p>
```
```testy
// test: První odstavec je celý
eq($("p").textContent.trim(), "HTML je velmi jednoduché.");
// test: Důležité je jen slovo velmi
eq($$("strong").map((x) => x.textContent.trim()).filter(Boolean), ["velmi"]);
// test: Zavírací značky nechybí
eq((kod.match(/<\/p>/g) || []).length, 2);
```

?? Co patří do `<head>`?
- Hlavní nadpis stránky
* Titulek a kódování
- Patička
= Obsah hlavičky dokumentu se na stránce nezobrazuje.

?? K čemu je `<!DOCTYPE html>`?
* Prohlížeč podle něj pozná moderní HTML
- Nastavuje jazyk stránky
- Je to komentář
= Bez něj se přepne do režimu pro prastaré stránky.

?? Který zápis je správně?
- `<p><strong>text</p></strong>`
* `<p><strong>text</strong></p>`
- `<p><strong>text</p>`
= Značky se zavírají v opačném pořadí, než se otevřely.

=== html-02-základní-tagy 12

Nadpisy mají šest úrovní, `h1` až `h6`. Vybírej je podle **významu**, ne podle velikosti písma. `h1` je název stránky, `h2` kapitola, `h3` podkapitola. Úrovně nepřeskakuj.

```html
<h1>Výlet na Sněžku</h1>
<p>Vyrazili jsme <strong>v šest ráno</strong> a bylo <em>opravdu</em> chladno.</p>
<h2>Cesta nahoru</h2>
<p>Pec pod Sněžkou<br>542 01</p>
<hr>
<p>Zpátky jsme jeli vlakem.</p>
```

- `<strong>` důležité, `<em>` zdůrazněné
- `<br>` zalomení řádku, hodí se do adres a básní
- `<hr>` předěl mezi tématy

`<br>`, `<hr>` a `<img>` nemají obsah, a proto ani zavírací značku.

>! Mezery mezi odstavci nedělej pomocí `<br><br>`. Na odstavce je `<p>`, na mezery CSS.

## Odkazy

```html
<p>
  <a href="https://cs.wikipedia.org">Wikipedie</a>,
  <a href="kontakt.html">kontakt</a>,
  <a href="mailto:info@example.com">napiš mi</a>
</p>
```

Adresa může být úplná, nebo **relativní** k aktuální stránce. `#cil` skočí na prvek s `id="cil"`. Text odkazu má říct, kam vede. „Klikni sem“ nepomůže nikomu.

## Obrázky

```html
<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='60'%3E%3Crect width='120' height='60' fill='seagreen'/%3E%3C/svg%3E" alt="Zelený obdélník" width="120" height="60">
```

Obvykle píšeš jen `<img src="foto/snezka.jpg" alt="Vrchol Sněžky v mlze">`.

- `alt` popisuje obrázek těm, kdo ho nevidí. U čistě ozdobného nech `alt=""`.
- `width` a `height` rezervují místo, aby stránka při načítání neposkočila.

!! Článek

Vytvoř článek: hlavní nadpis `Můj pes`, odstavec se slovem `Rek` označeným jako důležité, podnadpis druhé úrovně `Kde ho najdeš` a pod ním odstavec s odkazem na `https://www.psi.cz`.

? Pořadí značek: `h1`, `p` se `strong`, `h2`, `p` s `a`.

```start
<h1></h1>
```
```reseni
<h1>Můj pes</h1>
<p>Jmenuje se <strong>Rek</strong> a je mu pět let.</p>
<h2>Kde ho najdeš</h2>
<p>Fotky jsou na stránce <a href="https://www.psi.cz">o psech</a>.</p>
```
```testy
// test: Nadpisy
eq([$("h1")?.textContent.trim(), $("h2")?.textContent.trim()], ["Můj pes", "Kde ho najdeš"]);
// test: Rek je důležitý
eq($("p strong")?.textContent.trim(), "Rek");
// test: Odkaz vede na správnou adresu a má text
const a = $("h2 + p a"); assert(a, "Odkaz patří do odstavce pod podnadpisem."); assert(/^https:\/\/www\.psi\.cz\/?$/.test(a.href)); assert(a.textContent.trim());
```

!! Obrázek s popisem

Přidej obrázek ze souboru `mapa.png` široký 300 a vysoký 200 bodů s popisem `Mapa školy`. Celý obrázek má být odkazem na `mapa.html`.

? Značku `<img>` vlož mezi `<a href="…">` a `</a>`.

```start
<img src="mapa.png">
```
```reseni
<a href="mapa.html"><img src="mapa.png" alt="Mapa školy" width="300" height="200"></a>
```
```testy
// test: Popis obrázku
eq($("img")?.getAttribute("alt"), "Mapa školy");
// test: Rozměry
eq([$("img").getAttribute("width"), $("img").getAttribute("height")], ["300", "200"]);
// test: Obrázek je uvnitř odkazu
eq($("a > img")?.parentElement.getAttribute("href"), "mapa.html");
```

?? Podle čeho vybrat úroveň nadpisu?
- Podle velikosti písma
* Podle místa v osnově stránky
- Vždy `h1`
= Velikost změníš v CSS, osnovu ale čtou vyhledávače i čtečky.

?? Co napsat do `alt` u ozdobného obrázku?
- Atribut vynechat
* Nechat ho prázdný, `alt=""`
- Slovo „obrázek“
= Bez atributu by čtečka přečetla název souboru.

?? Který text odkazu je nejlepší?
- Klikni sem
- Více
* Ceník kurzů
= Musí dávat smysl i sám, bez okolní věty.

=== html-03-seznamy-a-tabulky 13

```html
<h2>Nákup</h2>
<ul>
  <li>mléko</li>
  <li>ovoce
    <ul>
      <li>jablka</li>
    </ul>
  </li>
</ul>
<h2>Postup</h2>
<ol>
  <li>Smíchej suroviny.</li>
  <li>Peč půl hodiny.</li>
</ol>
```

- `<ul>`: na pořadí nezáleží, zobrazí odrážky
- `<ol>`: na pořadí záleží, čísluje
- `<li>`: položka. Přímo do seznamu nesmí nic jiného.

Seznam v seznamu patří **dovnitř** položky, ne vedle ní. Seznamem bývá i navigace webu.

## Tabulky

```html
<table>
  <caption>Rozvrh</caption>
  <thead>
    <tr><th scope="col">Den</th><th scope="col">1. hodina</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Pondělí</th><td>Čeština</td></tr>
    <tr><th scope="row">Úterý</th><td>Matematika</td></tr>
  </tbody>
</table>
```

- `<tr>` řádek, `<td>` buňka, `<th>` záhlaví
- `<caption>` název tabulky
- `scope` říká, jestli záhlaví platí pro sloupec, nebo řádek
- `colspan="2"` roztáhne buňku přes dva sloupce, `rowspan` přes řádky

>! Tabulka je na data. Rozložení stránky se tabulkami dělalo před dvaceti lety, dnes je na to CSS.

!! Recept

Vytvoř seznam surovin (bez pořadí, aspoň tři) a pod ním číslovaný postup o aspoň dvou krocích.

? Suroviny `<ul>`, postup `<ol>`, v obou jsou položky `<li>`.

```start
<h2>Suroviny</h2>

<h2>Postup</h2>
```
```reseni
<h2>Suroviny</h2>
<ul>
  <li>mouka</li>
  <li>vejce</li>
  <li>mléko</li>
</ul>
<h2>Postup</h2>
<ol>
  <li>Vše smíchej.</li>
  <li>Smaž na pánvi.</li>
</ol>
```
```testy
// test: Tři suroviny
assert($$("ul > li").length >= 3, "V seznamu ul čekám aspoň tři položky.");
// test: Dva kroky postupu
assert($$("ol > li").length >= 2);
// test: V seznamech jsou jen položky
assert($$("ul > *, ol > *").every((x) => x.tagName === "LI"));
```

!! Tabulka výsledků

Vytvoř tabulku s názvem `Výsledky`, záhlavím `Jméno` a `Body` a dvěma řádky: Eva 12, Jan 9. Poslední řádek má jednu buňku přes oba sloupce s textem `Celkem 21`.

? Záhlaví jsou `<th>`. Sloučená buňka má `colspan="2"`.

```start
<table>
</table>
```
```reseni
<table>
  <caption>Výsledky</caption>
  <thead>
    <tr><th scope="col">Jméno</th><th scope="col">Body</th></tr>
  </thead>
  <tbody>
    <tr><td>Eva</td><td>12</td></tr>
    <tr><td>Jan</td><td>9</td></tr>
    <tr><td colspan="2">Celkem 21</td></tr>
  </tbody>
</table>
```
```testy
// test: Název a záhlaví
eq($("caption")?.textContent.trim(), "Výsledky"); eq($$("th").slice(0, 2).map((x) => x.textContent.trim()), ["Jméno", "Body"]);
// test: Řádky s daty
const r = $$("tr").map((x) => [...x.cells].map((c) => c.textContent.trim()).join("|")); assert(r.includes("Eva|12") && r.includes("Jan|9"), r.join(" / "));
// test: Sloučená buňka
eq($("[colspan='2']")?.textContent.trim(), "Celkem 21");
```

?? Kdy použít `<ol>`?
* Když záleží na pořadí
- Když je položek víc než pět
- Na navigaci
= Typicky postup, žebříček nebo kroky.

?? Co je `<th>`?
- Řádek tabulky
* Buňka záhlaví
- Název tabulky
= Řádek je `<tr>`, název `<caption>`.

?? Kam patří vnořený seznam?
- Mezi dvě položky `<li>`
* Dovnitř položky `<li>`
- Za celý seznam
= Přímým potomkem seznamu smí být jen položka.

=== html-04-formuláře 15

Formulář sbírá data od uživatele. Po odeslání je prohlížeč pošle na adresu z atributu `action`.

```html
<form action="/prihlaska" method="post">
  <p><label for="jmeno">Jméno</label>
     <input id="jmeno" name="jmeno" required autocomplete="name"></p>
  <p><label for="email">E-mail</label>
     <input id="email" name="email" type="email" required></p>
  <p><label for="trida">Třída</label>
     <select id="trida" name="trida">
       <option value="1">první</option>
       <option value="2">druhá</option>
     </select></p>
  <p><label for="vzkaz">Vzkaz</label>
     <textarea id="vzkaz" name="vzkaz" rows="3"></textarea></p>
  <p><label><input type="checkbox" name="souhlas" required> Souhlasím s pravidly</label></p>
  <button>Odeslat</button>
</form>
```

- `<label>` je popisek. Atribut `for` odkazuje na `id` políčka. Kliknutí na popisek políčko aktivuje a čtečka ho přečte.
- `name` je jméno, pod kterým data dorazí na server. Bez něj se políčko neodešle.
- `method="post"` pro odesílání, `get` pro vyhledávání (data jsou vidět v adrese)

>! `placeholder` není náhrada popisku. Zmizí, jakmile začneš psát, a špatně se čte.

## Typy políček

`text`, `email`, `password`, `number`, `date`, `tel`, `url`, `color`, `range`, `file`. Správný typ na telefonu otevře vhodnou klávesnici a prohlížeč hodnotu zkontroluje.

Další kontrola: `required`, `minlength`, `maxlength`, `min`, `max`, `pattern`.

## Výběr jedné možnosti

Přepínače spojí stejné `name`. Skupině dá nadpis `<fieldset>` a `<legend>`.

```html
<fieldset>
  <legend>Velikost trička</legend>
  <label><input type="radio" name="velikost" value="S"> S</label>
  <label><input type="radio" name="velikost" value="M" checked> M</label>
</fieldset>
```

> Tlačítko ve formuláři odesílá. Když odesílat nemá, dej mu `type="button"`.

!! Přihláška

Vytvoř formulář s metodou `post`: povinný text `jmeno`, povinný e-mail `email`, číslo `vek` od 10 do 99 a tlačítko. Každé políčko má svůj popisek.

? Popisek: `<label for="vek">Věk</label>` a u políčka `id="vek" name="vek"`.

```start
<form method="post">
  <input name="jmeno">
</form>
```
```reseni
<form method="post">
  <label for="jmeno">Jméno</label>
  <input id="jmeno" name="jmeno" required>
  <label for="email">E-mail</label>
  <input id="email" name="email" type="email" required>
  <label for="vek">Věk</label>
  <input id="vek" name="vek" type="number" min="10" max="99">
  <button>Odeslat</button>
</form>
```
```testy
// test: Povinné jméno a e-mail
assert($("[name=jmeno]")?.required && $("[name=email]")?.required, "Obě políčka mají být povinná."); eq($("[name=email]").type, "email");
// test: Věk 10 až 99
const v = $("[name=vek]"); eq([v?.type, v?.min, v?.max], ["number", "10", "99"]);
// test: Každé políčko má popisek
assert($$("input").every((i) => i.labels.length && i.labels[0].textContent.trim()), "Některé políčko nemá label.");
// test: Odesílací tlačítko
assert($("form button:not([type=button]), form input[type=submit]"));
```

!! Výběr dopravy

Vytvoř skupinu přepínačů `doprava` s nadpisem `Doprava` a možnostmi s hodnotami `posta` a `osobne`. Předem vybraná je `posta`. Pod ni přidej `<select name="platba">` s možnostmi `karta` a `hotovost` s popiskem.

? Oba přepínače mají `name="doprava"`. Vybraný má atribut `checked`.

```start
<fieldset>
</fieldset>
```
```reseni
<fieldset>
  <legend>Doprava</legend>
  <label><input type="radio" name="doprava" value="posta" checked> Pošta</label>
  <label><input type="radio" name="doprava" value="osobne"> Osobně</label>
</fieldset>
<label for="platba">Platba</label>
<select id="platba" name="platba">
  <option value="karta">Kartou</option>
  <option value="hotovost">Hotově</option>
</select>
```
```testy
// test: Skupina s nadpisem
eq($("fieldset legend")?.textContent.trim(), "Doprava");
// test: Jde vybrat jen jeden přepínač, předem pošta
eq($$("fieldset [type=radio][name=doprava]").map((x) => x.value), ["posta", "osobne"]); eq($("[name=doprava]:checked")?.value, "posta");
// test: Výběr platby s popiskem
eq([...($("select[name=platba]")?.options ?? [])].map((o) => o.value), ["karta", "hotovost"]); assert($("select").labels.length, "Výběru chybí label.");
```

?? Co se stane s políčkem bez atributu `name`?
* Jeho hodnota se neodešle
- Nezobrazí se
- Formulář nejde odeslat
= Server by nevěděl, co hodnota znamená.

?? Jak propojit popisek s políčkem?
- Napsat je vedle sebe
* `for` popisku se shoduje s `id` políčka
- Stejným `name`
= Druhá možnost je vložit políčko přímo do `<label>`.

?? Čím se spojí přepínače do jedné skupiny?
- Stejným `id`
- Stejnou hodnotou `value`
* Stejným `name`
= Prohlížeč pak dovolí vybrat jen jeden z nich.

=== html-05-sémantické-tagy 12

Stránku by šlo postavit jen ze značek `<div>`. Ty ale neříkají nic o významu. Sémantické značky pojmenují části stránky, takže jim rozumí vyhledávače, čtečky obrazovky i ty za rok.

```html
<header>
  <a href="/">Školní noviny</a>
  <nav aria-label="Hlavní">
    <ul><li><a href="/clanky">Články</a></li><li><a href="/o-nas">O nás</a></li></ul>
  </nav>
</header>
<main>
  <article>
    <h1>Jak jsme sázeli stromy</h1>
    <p>Napsala Eva, <time datetime="2027-04-22">22. dubna 2027</time></p>
    <section>
      <h2>Příprava</h2>
      <p>Začali jsme v dubnu.</p>
    </section>
  </article>
  <aside>Podobné články</aside>
</main>
<footer>© 2027 Školní noviny</footer>
```

- `<header>` záhlaví stránky nebo článku
- `<nav>` hlavní odkazy
- `<main>` hlavní obsah, na stránce jen jednou
- `<article>` celek, který dává smysl sám (článek, příspěvek, karta produktu)
- `<section>` tematická část s vlastním nadpisem
- `<aside>` doplněk, `<footer>` patička

## Kdy použít div a span

Když potřebuješ jen obal kvůli vzhledu a žádná značka významem nesedí. `<div>` je blok, `<span>` kus textu uvnitř řádku.

## Tlačítko, nebo odkaz?

- `<a href>` **někam vede**
- `<button>` **něco udělá**

>! `<div onclick="…">` není tlačítko. Nejde na něj přejít klávesou Tab a čtečka ho jako tlačítko neohlásí.

!! Přestav divy

Nahraď `<div>` vhodnými sémantickými značkami. Texty a atributy `class` můžeš smazat, obsah zachovej.

? Záhlaví, navigace, hlavní obsah s článkem a patička.

```start
<div class="hlavicka">
  <div class="menu"><a href="/">Domů</a></div>
</div>
<div class="obsah">
  <div class="clanek"><h1>Nadpis</h1><p>Text článku.</p></div>
</div>
<div class="paticka">© 2027</div>
```
```reseni
<header>
  <nav><a href="/">Domů</a></nav>
</header>
<main>
  <article><h1>Nadpis</h1><p>Text článku.</p></article>
</main>
<footer>© 2027</footer>
```
```testy
// test: Záhlaví s navigací
assert($("header nav a"));
// test: Hlavní obsah s článkem
assert($("main article h1") && $("main article p"));
// test: Patička je mimo hlavní obsah
assert($("footer")?.textContent.includes("2027") && !$("main footer"));
// test: Žádný `div` nezbyl
eq($$("div").length, 0);
```

!! Odkaz, nebo tlačítko

První `<span>` vede na `/cenik`, druhý po kliknutí přidá zboží do košíku. Použij správné značky a texty nech stejné.

? Přechod na jinou stránku je `<a href>`, akce `<button type="button">`.

```start
<span>Ceník</span>
<span>Přidat do košíku</span>
```
```reseni
<a href="/cenik">Ceník</a>
<button type="button">Přidat do košíku</button>
```
```testy
// test: Ceník je odkaz
eq($("a")?.getAttribute("href"), "/cenik"); eq($("a").textContent.trim(), "Ceník");
// test: Košík je tlačítko
eq($("button")?.textContent.trim(), "Přidat do košíku");
// test: Žádný `span`
eq($$("span").length, 0);
```

?? Kolikrát smí být na stránce viditelné `<main>`?
* Jednou
- Kolikrát chceš
- Ani jednou
= Označuje hlavní obsah, který je jen jeden.

?? Co se hodí na příspěvek v blogu?
- `<section>`
* `<article>`
- `<aside>`
= Příspěvek dává smysl i sám, mimo stránku.

?? Proč nepoužít `<div>` jako tlačítko?
- Nejde obarvit
* Nejde ovládat klávesnicí a čtečka ho nepozná
- Nejde na něj kliknout
= Skutečný `<button>` to všechno umí bez práce navíc.

=== html-06-multimédia 11

```html
<figure>
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='80'%3E%3Crect width='160' height='80' fill='%23357'/%3E%3Ccircle cx='80' cy='40' r='25' fill='gold'/%3E%3C/svg%3E" alt="Žlutý kruh na modrém pozadí" width="160" height="80">
  <figcaption>Obr. 1: Měsíc nad mořem</figcaption>
</figure>
```

`<figure>` spojí obrázek, graf nebo ukázku kódu s popiskem `<figcaption>`. Popisek nenahrazuje `alt`: ten popisuje, co je vidět, popisek přidává souvislost.

## Zvuk a video

```html
<audio controls>
  <source src="rozhovor.mp3" type="audio/mpeg">
</audio>
<video controls width="320" height="180" poster="nahled.jpg" preload="none">
  <source src="vylet.webm" type="video/webm">
  <source src="vylet.mp4" type="video/mp4">
  <track kind="captions" src="titulky.vtt" srclang="cs" label="Česky">
</video>
```

- `controls` zobrazí ovládání, bez něj by zvuk nešel pustit
- prohlížeč vezme první `<source>`, kterému rozumí
- `<track>` přidá titulky
- `poster` je obrázek před spuštěním

>! Automaticky spuštěný zvuk prohlížeče blokují a lidi otravuje. Ozdobné video bez zvuku pustíš pomocí `autoplay muted loop playsinline`.

## Cizí obsah

`<iframe>` vloží jinou stránku, třeba mapu nebo video z YouTube. Vždy mu dej `title`, podle kterého čtečka řekne, co v něm je.

```html
<iframe title="Ukázka vložené stránky" width="300" height="80" srcdoc="<p>Jsem jiná stránka.</p>"></iframe>
```

## Rychlost

`loading="lazy"` odloží načtení obrázku nebo rámu, dokud se k němu uživatel nepřiblíží. Fotky zmenši a ulož ve formátu WebP nebo AVIF. Obrázky v různých velikostech nabídne atribut `srcset`.

!! Fotka s popiskem

Zabal obrázek `les.jpg` do `<figure>` s popiskem `Šumava, podzim 2026`. Obrázek popiš přes `alt`, dej mu rozměry a odložené načítání.

? Atributy: `alt`, `width`, `height` a `loading="lazy"`.

```start
<img src="les.jpg">
```
```reseni
<figure>
  <img src="les.jpg" alt="Žluté listí na lesní cestě" width="600" height="400" loading="lazy">
  <figcaption>Šumava, podzim 2026</figcaption>
</figure>
```
```testy
// test: Popisek
eq($("figure figcaption")?.textContent.trim(), "Šumava, podzim 2026");
// test: Obrázek má popis a rozměry
const i = $("figure img"); assert(i?.getAttribute("alt")?.trim(), "Doplň alt."); assert(i.getAttribute("width") && i.getAttribute("height"), "Doplň width a height.");
// test: Načítá se až v případě potřeby
eq($("img").getAttribute("loading"), "lazy");
```

!! Video s titulky

Vlož video s ovládáním, zdrojem `film.mp4` typu `video/mp4` a českými titulky ze souboru `film.vtt`.

? Titulky: `<track kind="captions" src="film.vtt" srclang="cs" label="Česky">`.

```start
<video></video>
```
```reseni
<video controls width="640" height="360">
  <source src="film.mp4" type="video/mp4">
  <track kind="captions" src="film.vtt" srclang="cs" label="Česky">
</video>
```
```testy
// test: Video má ovládání
assert($("video")?.controls);
// test: Zdroj videa
eq([$("video source")?.getAttribute("src"), $("video source")?.type], ["film.mp4", "video/mp4"]);
// test: České titulky
const t = $("video track"); eq([t?.getAttribute("src"), t?.srclang], ["film.vtt", "cs"]); assert(["captions", "subtitles"].includes(t.kind));
```

?? Jaký je rozdíl mezi `alt` a `<figcaption>`?
- Žádný
* `alt` obrázek popisuje, popisek přidává souvislost pro všechny
- `alt` se zobrazuje pod obrázkem
= `alt` uslyší nevidomý uživatel nebo ho ukáže prohlížeč, když se obrázek nenačte.

?? Proč uvést u videa víc `<source>`?
- Přehrají se po sobě
* Prohlížeč si vybere formát, kterému rozumí
- Kvůli titulkům
= Bere se první, který umí přehrát.

?? Co musí mít `<iframe>` kvůli přístupnosti?
- `alt`
* `title`
- `label`
= Čtečka podle něj oznámí, co je uvnitř.

@ Základy CSS

=== html-07-úvod-do-css 14

CSS určuje, jak stránka vypadá. Pravidlo má **selektor** (koho se týká) a dvojice vlastnost a hodnota.

```html
<style>
  body { font-family: system-ui, sans-serif; color: #222; }
  h1 { color: seagreen; }
  .dulezite { background: gold; font-weight: bold; }
  #paticka { font-size: 0.8rem; }
</style>
<h1>Nadpis</h1>
<p>Běžný text a <span class="dulezite">důležitý text</span>.</p>
<p id="paticka">Patička</p>
```

Styly patří do samostatného souboru, který připojíš v hlavičce: `<link rel="stylesheet" href="styl.css">`. Jeden soubor pak platí pro celý web.

## Selektory

- `p` všechny odstavce
- `.trida` prvky s touto třídou, **používej nejčastěji**
- `#id` jediný prvek
- `nav a` odkazy kdekoli uvnitř navigace
- `ul > li` jen přímí potomci
- `a:hover` stav pod myší, `li:first-child` první položka
- `h1, h2` obojí

## Kdo vyhraje

Když se pravidla přou, rozhoduje **specificita**: `#id` je silnější než `.trida` a ta než značka. Při shodě platí pozdější pravidlo.

```html
<style>
  .modry { color: royalblue; }
  p { color: crimson; }
</style>
<p class="modry">Jsem modrý, třída je silnější než značka.</p>
```

Barva a písmo se **dědí** na potomky, okraje a rozměry ne.

>! `!important` přebije skoro všechno. Skoro vždy je ale lepší opravit selektor.

## Barvy a jednotky

Barvy: `tomato`, `#ff6347`, `rgb(255 99 71 / 50%)`, `hsl(9 100% 64%)`.

- `px` pevná velikost
- `rem` násobek velikosti písma stránky (obvykle 16 px). Vhodné na písmo, protože respektuje nastavení uživatele.
- `%` část rodiče, `vw` a `vh` setina šířky a výšky okna

!! Obarvi stránku

Nadpis udělej červený (`crimson`) a prvkům s třídou `cena` dej tučné písmo a barvu `green`. HTML neměň.

? Selektor třídy začíná tečkou. Tučné písmo je `font-weight: bold`.

```start
<style>

</style>
<h1>Ceník</h1>
<p>Káva <span class="cena">45 Kč</span></p>
<p>Čaj <span class="cena">35 Kč</span></p>
```
```reseni
<style>
  h1 { color: crimson; }
  .cena { font-weight: bold; color: green; }
</style>
<h1>Ceník</h1>
<p>Káva <span class="cena">45 Kč</span></p>
<p>Čaj <span class="cena">35 Kč</span></p>
```
```testy
// test: Nadpis je červený
eq(styl("h1", "color"), "rgb(220, 20, 60)");
// test: Ceny jsou tučné a zelené
for (const c of $$(".cena")) eq([styl(c, "color"), styl(c, "font-weight")], ["rgb(0, 128, 0)", "700"]);
// test: Ostatní text se nezměnil
eq(styl("p", "font-weight"), "400");
```

!! Přesné selektory

Podtržení odstraň jen odkazům v navigaci. Odkazu v textu dej při najetí myší barvu `red`.

? `nav a { text-decoration: none; }` a `p a:hover { … }`.

```start
<style>
  a { color: navy; }
</style>
<nav><a href="#a">Domů</a> <a href="#b">Kontakt</a></nav>
<p>Přečti si <a href="#c">článek</a>.</p>
```
```reseni
<style>
  a { color: navy; }
  nav a { text-decoration: none; }
  p a:hover { color: red; }
</style>
<nav><a href="#a">Domů</a> <a href="#b">Kontakt</a></nav>
<p>Přečti si <a href="#c">článek</a>.</p>
```
```testy
// test: Navigace bez podtržení
assert($$("nav a").every((a) => styl(a, "text-decoration-line") === "none"));
// test: Odkaz v textu podtržený zůstal
eq(styl("p a", "text-decoration-line"), "underline");
// test: Barva při najetí
const r = pravidla().find((x) => x.selectorText?.includes(":hover")); assert(r, "Chybí pravidlo s :hover."); eq(r.style.color, "red"); assert($("p a").matches(r.selectorText.replaceAll(":hover", "")));
```

?? Který selektor je nejsilnější?
- `p`
- `.text`
* `#uvod`
= Pořadí síly je id, třída, značka.

?? Proč psát velikost písma v `rem`?
* Respektuje velikost písma, kterou si uživatel nastavil
- Je přesnější než `px`
- Funguje jen na mobilu
= `px` nastavení uživatele ignoruje.

?? Co vybere `ul > li`?
- Všechny položky kdekoli v seznamu
* Jen přímé potomky seznamu
- První položku
= Mezera místo `>` by vybrala i vnořené položky.

=== html-08-box-model 13

Každý prvek je obdélník ze čtyř vrstev. Zevnitř ven:

1. **obsah** (`width`, `height`)
2. **padding**: vnitřní okraj, má barvu pozadí prvku
3. **border**: rámeček
4. **margin**: vnější okraj, odstup od ostatních

```html
<style>
  .krabice {
    width: 200px;
    padding: 20px;
    border: 5px solid seagreen;
    margin: 10px;
    background: honeydew;
  }
</style>
<div class="krabice">Obsah</div>
```

## Jak je široká?

Ve výchozím nastavení platí `width` jen pro obsah. Krabice nahoře zabere 200 + 2 · 20 + 2 · 5 = **250** bodů. To je nepraktické, proto skoro každý web začíná tímhle:

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

S `border-box` je `width` šířka i s paddingem a rámečkem.

## Zkratky

- `margin: 10px` všechny strany
- `margin: 10px 20px` svisle, vodorovně
- `margin: 1px 2px 3px 4px` nahoře, vpravo, dole, vlevo (po směru hodin)
- `margin-inline: auto` blok s danou šířkou vystředí

## Slučování okrajů

Svislé marginy sousedních bloků se nesčítají, platí větší z nich. Uvnitř flexboxu a gridu se neslučují.

## Blok a řádek

`<div>`, `<p>` a nadpisy jsou **block**: zaberou celou šířku. `<span>` a `<a>` jsou **inline**: tečou v textu a `width` ignorují. `display: inline-block` je kompromis, `display: none` prvek skryje.

> Ve vývojářských nástrojích (F12) najeď na prvek a uvidíš všechny vrstvy barevně.

!! Karta

Kartě nastav šířku 300 px **včetně** okrajů, vnitřní okraj 24 px, rámeček `2px solid silver`, zaoblení 12 px a vystřeď ji vodorovně.

? `box-sizing: border-box`, `border-radius` a `margin: 0 auto`.

```start
<style>
  .karta {
    width: 300px;
  }
</style>
<div class="karta">Jsem karta.</div>
```
```reseni
<style>
  .karta {
    box-sizing: border-box;
    width: 300px;
    padding: 24px;
    border: 2px solid silver;
    border-radius: 12px;
    margin: 0 auto;
  }
</style>
<div class="karta">Jsem karta.</div>
```
```testy
// test: Celková šířka je 300 px
eq(Math.round($(".karta").getBoundingClientRect().width), 300);
// test: Vnitřní okraj, rámeček a zaoblení
eq([styl(".karta", "padding-left"), styl(".karta", "border-top-width"), styl(".karta", "border-top-left-radius")], ["24px", "2px", "12px"]);
// test: Je uprostřed
const k = $(".karta").getBoundingClientRect(), b = document.documentElement.clientWidth; assert(Math.abs(k.left - (b - k.right)) < 2, "Karta není uprostřed.");
```

!! Tlačítko z odkazu

Odkaz má vypadat jako tlačítko: svislý vnitřní okraj 12 px, vodorovný 24 px, výška přesně 48 px včetně okrajů. Teď výška nefunguje, protože je inline.

? `display: inline-block` a `box-sizing: border-box`.

```start
<style>
  .tlacitko {
    background: seagreen;
    color: white;
    height: 48px;
  }
</style>
<p>Text před <a class="tlacitko" href="#">Koupit</a> text za</p>
```
```reseni
<style>
  .tlacitko {
    background: seagreen;
    color: white;
    height: 48px;
    display: inline-block;
    box-sizing: border-box;
    padding: 12px 24px;
  }
</style>
<p>Text před <a class="tlacitko" href="#">Koupit</a> text za</p>
```
```testy
// test: Vnitřní okraje
eq([styl(".tlacitko", "padding-top"), styl(".tlacitko", "padding-left")], ["12px", "24px"]);
// test: Výška je 48 px
eq(Math.round($(".tlacitko").getBoundingClientRect().height), 48);
// test: Zůstalo v řádku s textem
assert($(".tlacitko").getBoundingClientRect().width < 200, "Tlačítko nemá zabrat celou šířku.");
```

?? Prvek má `width: 100px`, `padding: 10px` a výchozí `box-sizing`. Jak je široký?
- 100 px
- 110 px
* 120 px
= Padding se přičte z obou stran.

?? Co je `margin`?
* Odstup od okolních prvků
- Prostor mezi rámečkem a textem
- Tloušťka rámečku
= Prostor uvnitř rámečku je `padding`.

?? Co nastaví `padding: 5px 10px`?
- 5 vlevo, 10 vpravo
* 5 nahoře a dole, 10 vlevo a vpravo
- 5 nahoře, 10 dole
= První hodnota je svislá, druhá vodorovná.

=== html-09-pozicování 14

Prvky se normálně skládají pod sebe tak, jak jdou v kódu. Vlastnost `position` z toho umí prvek vyjmout.

- `static`: výchozí
- `relative`: posune se proti svému místu, místo po něm zůstane
- `absolute`: vyjme se z toku a umístí podle nejbližšího **pozicovaného** předka
- `fixed`: drží na místě v okně i při posouvání
- `sticky`: posouvá se, dokud nedorazí k okraji, tam se přilepí

Polohu určuje `top`, `right`, `bottom`, `left`, najednou `inset`.

## Dvojice relative a absolute

Nejčastější použití: štítek v rohu karty.

```html
<style>
  .karta { position: relative; width: 200px; padding: 20px; border: 1px solid silver; }
  .stitek { position: absolute; top: -10px; right: -10px; background: crimson; color: white; padding: 4px 8px; }
</style>
<div class="karta">Tričko <span class="stitek">Sleva</span></div>
```

Rodič dostane `relative` jen proto, aby se podle něj štítek umístil. Sám se nepohne.

>! Zapomeneš-li na `relative`, štítek odletí do rohu celé stránky.

## Přilepené záhlaví

```html
<style>
  .hlavicka { position: sticky; top: 0; background: seagreen; color: white; padding: 8px; }
  .okno { height: 120px; overflow: auto; border: 1px solid silver; }
</style>
<div class="okno">
  <div class="hlavicka">Záhlaví drží nahoře</div>
  <p>Posouvej…</p><p>Text</p><p>Text</p><p>Text</p><p>Konec</p>
</div>
```

`sticky` bez `top` (nebo jiného okraje) nedělá nic.

## Překrývání

Co je nahoře, určuje `z-index`. Funguje jen na pozicované prvky a potomky flexboxu a gridu. Čísla drž malá: 1, 2, 3.

> Rozložení stránky pozicováním nedělej. Na to je flexbox a grid.

!! Štítek v rohu

Umísti `.pocet` do pravého horního rohu ikony, přesně na `top: 0` a `right: 0`.

? Rodič `.ikona` potřebuje `position: relative`.

```start
<style>
  .ikona { width: 60px; height: 60px; background: lightgray; margin: 20px; }
  .pocet { background: crimson; color: white; }
</style>
<div class="ikona">Pošta <span class="pocet">3</span></div>
```
```reseni
<style>
  .ikona { width: 60px; height: 60px; background: lightgray; margin: 20px; position: relative; }
  .pocet { background: crimson; color: white; position: absolute; top: 0; right: 0; }
</style>
<div class="ikona">Pošta <span class="pocet">3</span></div>
```
```testy
// test: Číslo je v pravém horním rohu ikony
const i = $(".ikona").getBoundingClientRect(), p = $(".pocet").getBoundingClientRect();
assert(Math.abs(i.top - p.top) < 1 && Math.abs(i.right - p.right) < 1, "Číslo není v rohu ikony.");
// test: Ikona zůstala na svém místě
eq([styl(".ikona", "position"), styl(".pocet", "position")], ["relative", "absolute"]);
```

!! Přilepené menu a tlačítko

Menu ať se při posouvání přilepí k hornímu okraji. Tlačítko `.nahoru` ať pořád drží 20 px od pravého a dolního okraje okna.

? Menu: `sticky` a `top: 0`. Tlačítko: `fixed`, `right` a `bottom`.

```start
<style>
  nav { background: seagreen; padding: 10px; }
  .dlouhy { height: 1500px; }
</style>
<nav>Menu</nav>
<div class="dlouhy">Dlouhý obsah</div>
<a class="nahoru" href="#">Nahoru</a>
```
```reseni
<style>
  nav { background: seagreen; padding: 10px; position: sticky; top: 0; }
  .dlouhy { height: 1500px; }
  .nahoru { position: fixed; right: 20px; bottom: 20px; }
</style>
<nav>Menu</nav>
<div class="dlouhy">Dlouhý obsah</div>
<a class="nahoru" href="#">Nahoru</a>
```
```testy
// test: Menu zůstane nahoře i po posunutí
window.scrollTo(0, 400); await cekej(50); const t = $("nav").getBoundingClientRect().top; window.scrollTo(0, 0); assert(Math.abs(t) < 1, `Po posunutí je menu na ${Math.round(t)} px.`);
// test: Menu je `sticky`
eq(styl("nav", "position"), "sticky");
// test: Tlačítko drží v rohu
eq([styl(".nahoru", "position"), styl(".nahoru", "right"), styl(".nahoru", "bottom")], ["fixed", "20px", "20px"]);
```

?? Podle čeho se umístí prvek s `position: absolute`?
- Vždy podle okna
* Podle nejbližšího předka, který má jiné `position` než `static`
- Podle předchozího prvku
= Proto rodič dostává `position: relative`.

?? Která hodnota se přilepí až při posouvání?
- `fixed`
* `sticky`
- `relative`
= `fixed` drží na místě od začátku.

?? Kdy `z-index` nefunguje?
* U prvku s `position: static` mimo flexbox a grid
- U prvku s barvou pozadí
- Na mobilu
= Prvek musí být pozicovaný, nebo potomek flexboxu či gridu.
