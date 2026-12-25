@ Základy jazyka

=== php-01-úvod-do-php 10

PHP běží na **serveru**. Prohlížeč si vyžádá stránku, server spustí PHP a pošle zpátky hotové HTML. Návštěvník kód nikdy nevidí. Na PHP stojí WordPress a velká část webu.

```php
<?php
$jmeno = "Eva";
echo "Ahoj, $jmeno!\n";
echo 'Ahoj, $jmeno!', "\n";
echo "Součet: " . (2 + 3) . "\n";
```
```vystup
Ahoj, Eva!
Ahoj, $jmeno!
Součet: 5
```

- kód začíná `<?php`
- proměnná má před jménem vždy dolar
- příkaz končí středníkem
- `echo` vypisuje, texty spojuje **tečka**
- `\n` je nový řádek, v HTML by to byla značka `<br>`

V dvojitých uvozovkách se proměnná doplní, v jednoduchých ne.

## PHP uvnitř HTML

```php
<?php $kurzy = ["PHP", "SQL"]; ?>
<ul>
<?php foreach ($kurzy as $kurz): ?>
  <li><?= $kurz ?></li>
<?php endforeach ?>
</ul>
```
```vystup
<ul>
  <li>PHP</li>
  <li>SQL</li>
</ul>
```

`<?= … ?>` je zkratka za `<?php echo … ?>`. Co je mimo značky, projde beze změny. V souboru, kde je jen PHP, se koncová značka `?>` nepíše.

## Komentáře

```php nespoustet
// jeden řádek
# taky jeden řádek
/* více
   řádků */
```

## Spuštění

Nainstaluj PHP a v terminálu zadej `php soubor.php`. Webovou stránku vyzkoušíš vestavěným serverem: `php -S localhost:8000` a adresa `http://localhost:8000/soubor.php`.

>! Soubor PHP nejde otevřít dvojklikem v prohlížeči. Musí projít serverem.

!! Vizitka

Do proměnných ulož jméno `Jan`, město `Brno` a rok narození `2010`. Vypiš dva řádky: `Jan, Brno` a `V roce 2027 bude mít 17 let`. Věk spočítej.

? Výpočet dej do závorek a připoj tečkou.

```start
<?php
$jmeno = "Jan";
```
```reseni
<?php
$jmeno = "Jan";
$mesto = "Brno";
$narozen = 2010;
echo "$jmeno, $mesto\n";
echo "V roce 2027 bude mít " . (2027 - $narozen) . " let\n";
```
```vystup
Jan, Brno
V roce 2027 bude mít 17 let
```

!![fill] Vestavěný server

Napiš příkaz, který spustí vestavěný server PHP na adrese `localhost` a portu 8000.

? Přepínač `-S`.

```reseni
php -S localhost:8000
```

?? Kde běží PHP?
- V prohlížeči
* Na serveru
- V databázi
= Prohlížeč dostane jen výsledné HTML.

?? Čím se v PHP spojují texty?
- Znakem `+`
* Tečkou
- Čárkou v každém případě
= Plus sčítá čísla.

?? Co vypíše `echo '$x';`?
* Text `$x`
- Hodnotu proměnné
- Chybu
= V jednoduchých uvozovkách se proměnné nedoplňují.

=== php-02-datové-typy-a-operátory 12

```php
$cele = 42;
$desetinne = 3.5;
$text = "ahoj";
$pravda = true;
$nic = null;
var_dump($cele, $desetinne, $text, $pravda, $nic);
```
```vystup
int(42)
float(3.5)
string(4) "ahoj"
bool(true)
NULL
```

`var_dump` ukáže typ i hodnotu, nejlepší pomocník při hledání chyb. Číslo u textu je délka v **bajtech**: písmeno s diakritikou má dva. Na počet znaků použij `mb_strlen`.

```php
echo strlen("žába"), " ", mb_strlen("žába"), " ", mb_strtoupper("žába");
```
```vystup
6 4 ŽÁBA
```

## Operátory

```php
echo 7 / 2, " ", intdiv(7, 2), " ", 7 % 2, " ", 2 ** 10, "\n";
$x = 5;
$x += 3;
$x++;
echo $x, "\n";
$text = "PHP";
$text .= " 8";
echo $text;
```
```vystup
3.5 3 1 1024
9
PHP 8
```

## Dva způsoby porovnání

`==` porovná hodnoty a typy si předtím převede. `===` porovná hodnotu **i typ**.

```php
var_dump("5" == 5, "5" === 5, 0 == "", null == false);
var_dump("1e3" == "1000");
```
```vystup
bool(true)
bool(false)
bool(false)
bool(true)
bool(true)
```

>! Používej `===`. Převody u `==` umí překvapit, jak ukazuje poslední řádek.

## Chybějící hodnota

- `$a ?? "výchozí"` vrátí náhradu, když `$a` neexistuje nebo je `null`
- `$a ?: "výchozí"` když je `$a` prázdné, nulové nebo `false`

Převod: `(int) "42"`, `(string) 5`, `(float) "3.5"`.

## Typy v kódu

Na začátek souboru napiš `declare(strict_types=1);`. PHP pak nebude typy ve funkcích potichu převádět a ohlásí chybu.

!! Rozděl účet

Účet je 1 000 Kč, lidí 3. Vypiš tři řádky: celé koruny na osobu, kolik korun zbyde a přesnou částku na dvě místa s desetinnou čárkou (`333,33`).

? `intdiv`, `%` a `number_format($cislo, 2, ",", " ")`.

```start
$ucet = 1000;
$lidi = 3;
echo $ucet / $lidi;
```
```reseni
$ucet = 1000;
$lidi = 3;
echo intdiv($ucet, $lidi), "\n";
echo $ucet % $lidi, "\n";
echo number_format($ucet / $lidi, 2, ",", " "), "\n";
```
```vystup
333
1
333,33
```

!! Přísně, nebo volně

Pro `$a = "10"` a `$b = 10` vypiš přes `var_dump` výsledek volného porovnání, přísného porovnání a přísného porovnání po převodu `$a` na celé číslo.

? `(int) $a === $b`

```start
$a = "10";
$b = 10;
```
```reseni
$a = "10";
$b = 10;
var_dump($a == $b);
var_dump($a === $b);
var_dump((int) $a === $b);
```
```vystup
bool(true)
bool(false)
bool(true)
```

?? Kolik vrátí `strlen("žába")`?
- 4
* 6
- 8
= Písmena ž a á mají v UTF-8 po dvou bajtech.

?? Proč dávat přednost `===`?
- Je rychlejší na napsání
* Nepřevádí typy, takže nepřekvapí
- Umí porovnat jen čísla
= `"1e3" == "1000"` je pravda, protože se obojí převede na číslo.

?? Co vrátí `$jmeno ?? "host"`, když proměnná neexistuje?
* `"host"`
- Chybu
- `null`
= Operátor `??` se na neexistující proměnnou smí zeptat.

=== php-03-podmínky-a-smyčky 12

```php
$body = 76;
if ($body >= 90) {
    echo "výborně";
} elseif ($body >= 60) {
    echo "prošel";
} else {
    echo "neprošel";
}
```
```vystup
prošel
```

`&&` znamená a zároveň, `||` nebo, `!` opak. Krátká volba: `$x > 0 ? "kladné" : "ostatní"`.

## match

Modernější náhrada za `switch`. Vrací hodnotu, porovnává přes `===` a nepotřebuje `break`:

```php
$den = 6;
echo match (true) {
    $den >= 6 => "víkend",
    $den === 5 => "skoro víkend",
    default => "pracovní den",
}, "\n";

$kod = 404;
echo match ($kod) {
    200, 201 => "v pořádku",
    404 => "nenalezeno",
    default => "jiné",
};
```
```vystup
víkend
nenalezeno
```

`switch` uvidíš ve starším kódu. Na konci každé větve potřebuje `break`, jinak pokračuje do další.

## Smyčky

```php
for ($i = 1; $i <= 3; $i++) {
    echo "$i ";
}
$n = 100;
while ($n > 10) {
    $n = intdiv($n, 2);
}
echo "\n$n\n";

$ceny = ["rohlík" => 3, "mléko" => 25];
foreach ($ceny as $zbozi => $cena) {
    echo "$zbozi: $cena Kč\n";
}
```
```vystup
1 2 3 
6
rohlík: 3 Kč
mléko: 25 Kč
```

`foreach` projde celé pole, je to nejčastější smyčka. `break` smyčku ukončí, `continue` přejde na další kolo.

!! Známky slovy

Pro známky `[1, 3, 5, 7]` vypiš na řádek slovo: 1 `výborně`, 2 a 3 `dobře`, 4 a 5 `slabě`, ostatní `neplatná`.

? `match ($z) { 1 => …, 2, 3 => …, default => … }`

```start
$znamky = [1, 3, 5, 7];
foreach ($znamky as $z) {
    echo $z, "\n";
}
```
```reseni
$znamky = [1, 3, 5, 7];
foreach ($znamky as $z) {
    echo match ($z) {
        1 => "výborně",
        2, 3 => "dobře",
        4, 5 => "slabě",
        default => "neplatná",
    }, "\n";
}
```
```vystup
výborně
dobře
slabě
neplatná
```

!! Násobilka

Vypiš tabulku násobků 1 až 4 krát 1 až 4. Čísla na řádku odděl mezerou, na konci řádku mezera není.

? Vnitřní smyčka sbírá čísla do pole, `implode(" ", $radek)` je spojí.

```start
for ($r = 1; $r <= 4; $r++) {
    echo $r, "\n";
}
```
```reseni
for ($r = 1; $r <= 4; $r++) {
    $radek = [];
    for ($s = 1; $s <= 4; $s++) {
        $radek[] = $r * $s;
    }
    echo implode(" ", $radek), "\n";
}
```
```vystup
1 2 3 4
2 4 6 8
3 6 9 12
4 8 12 16
```

?? Čím se `match` liší od `switch`?
* Vrací hodnotu a porovnává přes `===`
- Umí jen čísla
- Potřebuje `break`
= Když nic nesedí a chybí `default`, vyhodí chybu.

?? Jak ve `foreach` získáš i klíč?
- `foreach ($pole => $klic)`
* `foreach ($pole as $klic => $hodnota)`
- `foreach ($pole, $klic)`
= Bez klíče stačí `foreach ($pole as $hodnota)`.

?? Co udělá `continue`?
- Ukončí smyčku
* Přeskočí zbytek kola a pokračuje dalším
- Zastaví program
= Smyčku ukončí `break`.

=== php-04-pole-a-funkce 14

Pole v PHP je seznam i slovník zároveň:

```php
$ovoce = ["jablko", "hruška"];
$ovoce[] = "švestka";
$osoba = ["jmeno" => "Eva", "vek" => 16];
$osoba["mesto"] = "Brno";
unset($osoba["vek"]);

echo $ovoce[2], " ", count($ovoce), "\n";
print_r($osoba);
```
```vystup
švestka 3
Array
(
    [jmeno] => Eva
    [mesto] => Brno
)
```

Existenci klíče ověříš přes `isset($osoba["email"])`, hodnotu v poli hledá `in_array("hruška", $ovoce)`.

## Vlastní funkce

```php
function cenaSDph(float $cena, int $sazba = 21): float
{
    return round($cena * (1 + $sazba / 100), 2);
}
echo cenaSDph(100), " ", cenaSDph(100, 12), " ", cenaSDph(sazba: 0, cena: 50);
```
```vystup
121 112 50
```

U parametrů i výsledku piš typy. `?string` znamená text nebo `null`. Argumenty jde předat i jménem, pak nezáleží na pořadí.

>! Funkce nevidí proměnné zvenku. Vše jí předej parametrem.

## Funkce pro pole

```php
$cisla = [5, 2, 8, 1];
$suda = array_filter($cisla, fn($n) => $n % 2 === 0);
$dvojnasobky = array_map(fn($n) => $n * 2, $cisla);
echo implode(",", $suda), " | ", implode(",", $dvojnasobky), " | ", array_sum($cisla), "\n";

$lide = [["j" => "Jan", "v" => 20], ["j" => "Eva", "v" => 16]];
usort($lide, fn($a, $b) => $a["v"] <=> $b["v"]);
echo implode(", ", array_column($lide, "j"));
```
```vystup
2,8 | 10,4,16,2 | 16
Eva, Jan
```

`fn` je krátká funkce a na rozdíl od běžné proměnné zvenku **vidí**. Operátor `<=>` vrátí -1, 0 nebo 1, přesně to řazení potřebuje.

- `sort`, `rsort` řadí hodnoty, `ksort` klíče, `asort` hodnoty a zachová klíče. Mění původní pole.
- `explode(",", $text)` text rozdělí, `implode` spojí
- `array_merge($a, $b)` nebo `[...$a, ...$b]` spojí pole

!! Statistika známek

Napiš funkci `statistika(array $znamky): array`, která vrátí pole s klíči `pocet`, `prumer` (na 2 místa) a `nejlepsi` (nejmenší známka). Vypiš ji pro `[1, 2, 2, 4]` přes `print_r`.

? `count`, `array_sum`, `round`, `min`.

```start
function statistika(array $znamky): array
{
    return [];
}
print_r(statistika([1, 2, 2, 4]));
```
```reseni
function statistika(array $znamky): array
{
    return [
        "pocet" => count($znamky),
        "prumer" => round(array_sum($znamky) / count($znamky), 2),
        "nejlepsi" => min($znamky),
    ];
}
print_r(statistika([1, 2, 2, 4]));
```
```vystup
Array
(
    [pocet] => 4
    [prumer] => 2.25
    [nejlepsi] => 1
)
```

!! Drahé zboží

Z pole produktů vyber ty nad 100 Kč, seřaď od nejdražšího a vypiš řádky `název: cena`.

? `array_filter`, pak `usort` s prohozeným `$b["cena"] <=> $a["cena"]`.

```start
$produkty = [
    ["nazev" => "pero", "cena" => 45],
    ["nazev" => "batoh", "cena" => 890],
    ["nazev" => "kniha", "cena" => 320],
];
```
```reseni
$produkty = [
    ["nazev" => "pero", "cena" => 45],
    ["nazev" => "batoh", "cena" => 890],
    ["nazev" => "kniha", "cena" => 320],
];
$drahe = array_filter($produkty, fn($p) => $p["cena"] > 100);
usort($drahe, fn($a, $b) => $b["cena"] <=> $a["cena"]);
foreach ($drahe as $p) {
    echo "{$p['nazev']}: {$p['cena']}\n";
}
```
```vystup
batoh: 890
kniha: 320
```

?? Jak přidáš prvek na konec pole?
* `$pole[] = $prvek;`
- `$pole->add($prvek);`
- `$pole + $prvek;`
= Totéž dělá `array_push`.

?? Co znamená typ `?string`?
- Nepovinný parametr
* Text nebo `null`
- Neznámý typ
= Parametr vynechat jde, až když má výchozí hodnotu.

?? Vidí běžná funkce proměnnou vytvořenou mimo ni?
- Ano
* Ne, musíš ji předat
- Jen číselnou
= Krátká funkce `fn` ji vidí.

@ Web a objekty

=== php-05-superglobální-proměnné 13

Data od návštěvníka najdeš v polích, která PHP naplní samo a která jsou dostupná všude:

- `$_GET` z adresy: `/hledat.php?q=php&strana=2`
- `$_POST` z formuláře odeslaného metodou POST
- `$_FILES` nahrané soubory
- `$_COOKIE`, `$_SESSION` data mezi stránkami
- `$_SERVER` informace o požadavku

```php
// takhle PHP naplní $_GET pro adresu ?q=php&strana=2
parse_str("q=php&strana=2", $_GET);

$hledat = $_GET["q"] ?? "";
$strana = (int) ($_GET["strana"] ?? 1);
$razeni = $_GET["razeni"] ?? "nejnovejsi";
echo "$hledat, strana $strana, $razeni";
```
```vystup
php, strana 2, nejnovejsi
```

Všechno přichází jako **text** a může chybět. Proto `??` a převod na číslo.

## Formulář

```html
<form method="post" action="/registrace.php">
  <label>E-mail <input name="email" type="email" required></label>
  <label>Věk <input name="vek" type="number"></label>
  <button>Odeslat</button>
</form>
```

Klíče v `$_POST` jsou atributy `name`.

```php
$_SERVER["REQUEST_METHOD"] = "POST";
$_POST = ["email" => " eva@example.com ", "vek" => "abc"];

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $chyby = [];
    $email = trim($_POST["email"] ?? "");
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $chyby[] = "Neplatný e-mail";
    }
    $vek = filter_var($_POST["vek"] ?? "", FILTER_VALIDATE_INT);
    if ($vek === false) {
        $chyby[] = "Věk musí být číslo";
    }
    echo $chyby ? implode(", ", $chyby) : "Uloženo";
}
```
```vystup
Věk musí být číslo
```

>! Nikdy nevěř tomu, co přijde. Atribut `required` obejde kdokoli. Kontrola na serveru je povinná.

## GET, nebo POST

GET na čtení, adresa jde uložit a poslat. POST na vše, co něco mění. Po úspěšném POST přesměruj (`header("Location: /dekujeme.php"); exit;`), jinak obnovení stránky odešle formulář znovu.

> V `$_SERVER` najdeš třeba `REQUEST_URI`, `REMOTE_ADDR` a `HTTP_USER_AGENT`. Hodnoty začínající `HTTP_` posílá prohlížeč, a jdou proto podvrhnout.

!! Bezpečné stránkování

Napiš funkci `strana(array $get): int`, která z klíče `strana` vrátí číslo. Když chybí, není celé číslo nebo je menší než 1, vrátí 1.

? `filter_var($x, FILTER_VALIDATE_INT)` vrátí číslo, nebo `false`.

```start
function strana(array $get): int
{
    return $get["strana"];
}
foreach ([["strana" => "3"], [], ["strana" => "abc"], ["strana" => "-5"]] as $get) {
    echo strana($get), "\n";
}
```
```reseni
function strana(array $get): int
{
    $cislo = filter_var($get["strana"] ?? "1", FILTER_VALIDATE_INT);
    return $cislo === false ? 1 : max(1, $cislo);
}
foreach ([["strana" => "3"], [], ["strana" => "abc"], ["strana" => "-5"]] as $get) {
    echo strana($get), "\n";
}
```
```vystup
3
1
1
1
```

!! Kontrola registrace

Napiš funkci `zkontroluj(array $post): array`, která vrátí seznam chyb: `Chybí jméno` (prázdné po oříznutí mezer), `Neplatný e-mail`, `Krátké heslo` (méně než 8 znaků).

? Chyby sbírej přes `$chyby[] = …`. Délka: `mb_strlen`.

```start
function zkontroluj(array $post): array
{
    return [];
}
print_r(zkontroluj(["jmeno" => "  ", "email" => "eva@", "heslo" => "abc"]));
echo count(zkontroluj(["jmeno" => "Eva", "email" => "eva@example.com", "heslo" => "dlouhéheslo"]));
```
```reseni
function zkontroluj(array $post): array
{
    $chyby = [];
    if (trim($post["jmeno"] ?? "") === "") {
        $chyby[] = "Chybí jméno";
    }
    if (!filter_var($post["email"] ?? "", FILTER_VALIDATE_EMAIL)) {
        $chyby[] = "Neplatný e-mail";
    }
    if (mb_strlen($post["heslo"] ?? "") < 8) {
        $chyby[] = "Krátké heslo";
    }
    return $chyby;
}
print_r(zkontroluj(["jmeno" => "  ", "email" => "eva@", "heslo" => "abc"]));
echo count(zkontroluj(["jmeno" => "Eva", "email" => "eva@example.com", "heslo" => "dlouhéheslo"]));
```
```vystup
Array
(
    [0] => Chybí jméno
    [1] => Neplatný e-mail
    [2] => Krátké heslo
)
0
```

?? Jaký typ mají hodnoty v `$_GET`?
- Podle obsahu
* Text (nebo pole)
- Vždy číslo
= Na číslo je musíš převést sám.

?? Stačí kontrola formuláře v HTML?
- Ano
* Ne, server musí data zkontrolovat znovu
- Jen u hesel
= Požadavek jde poslat i úplně bez prohlížeče.

?? Proč po úspěšném POST přesměrovat?
* Obnovení stránky pak formulář neodešle znovu
- Je to rychlejší
- PHP to vyžaduje
= Říká se tomu vzor Post/Redirect/Get.

=== php-06-oop-základy 14

Třída je plán, objekt konkrétní věc podle něj.

```php
class Ucet
{
    private int $zustatek = 0;

    public function __construct(public readonly string $majitel)
    {
    }

    public function vloz(int $kc): void
    {
        if ($kc <= 0) {
            throw new InvalidArgumentException("Vklad musí být kladný");
        }
        $this->zustatek += $kc;
    }

    public function zustatek(): int
    {
        return $this->zustatek;
    }
}

$ucet = new Ucet("Eva");
$ucet->vloz(500);
$ucet->vloz(250);
echo "{$ucet->majitel}: {$ucet->zustatek()} Kč";
```
```vystup
Eva: 750 Kč
```

- k vlastnostem a metodám se dostaneš šipkou `->`
- `$this` je objekt, na kterém metodu voláš
- `__construct` se spustí při `new`
- `public` je dostupné všude, `private` jen uvnitř třídy, `protected` i v potomcích
- `public readonly string $majitel` přímo v konstruktoru vytvoří vlastnost, naplní ji a zakáže měnit

## Proč private

Zůstatek nejde změnit zvenku, jen přes `vloz`. Pravidlo „vklad je kladný“ tak nikdo neobejde.

## Statické členy a konstanty

Patří třídě, ne objektu. Volají se přes `::`

```php
class Teplota
{
    const NULA_K = -273.15;

    public static function naFahrenheita(float $c): float
    {
        return $c * 9 / 5 + 32;
    }
}
echo Teplota::naFahrenheita(100), " ", Teplota::NULA_K;
```
```vystup
212 -273.15
```

## Enum

```php
enum Stav: string
{
    case Novy = "novy";
    case Hotovo = "hotovo";

    public function popis(): string
    {
        return match ($this) {
            self::Novy => "Čeká",
            self::Hotovo => "Dokončeno",
        };
    }
}
echo Stav::from("hotovo")->popis(), " ", Stav::Novy->value;
```
```vystup
Dokončeno novy
```

>! Objekty se předávají odkazem. `$b = $a` nevytvoří kopii, obě proměnné ukazují na tentýž objekt. Kopii udělá `clone $a`.

!! Košík

Napiš třídu `Kosik` s metodami `pridej(string $nazev, int $cena, int $kusu = 1)`, `celkem(): int` a `pocet(): int` (součet kusů). Položky drž v soukromém poli.

? Do `$this->polozky[]` ulož pole s cenou a kusy a při součtu je projdi.

```start
class Kosik
{
}
$k = new Kosik();
$k->pridej("pero", 45, 2);
$k->pridej("sešit", 30);
echo $k->pocet(), " ks, ", $k->celkem(), " Kč";
```
```reseni
class Kosik
{
    private array $polozky = [];

    public function pridej(string $nazev, int $cena, int $kusu = 1): void
    {
        $this->polozky[] = ["nazev" => $nazev, "cena" => $cena, "kusu" => $kusu];
    }

    public function celkem(): int
    {
        $soucet = 0;
        foreach ($this->polozky as $p) {
            $soucet += $p["cena"] * $p["kusu"];
        }
        return $soucet;
    }

    public function pocet(): int
    {
        return array_sum(array_column($this->polozky, "kusu"));
    }
}
$k = new Kosik();
$k->pridej("pero", 45, 2);
$k->pridej("sešit", 30);
echo $k->pocet(), " ks, ", $k->celkem(), " Kč";
```
```vystup
3 ks, 120 Kč
```

!! Počítadlo objektů

Třída `Navstevnik` má statické počítadlo, které konstruktor zvýší, a každý objekt dostane pořadové `cislo`. Statická metoda `celkem()` vrátí počet.

? Statická vlastnost: `private static int $pocet = 0;`, přístup `self::$pocet`.

```start
class Navstevnik
{
    public int $cislo = 0;
}
$a = new Navstevnik();
$b = new Navstevnik();
echo $a->cislo, " ", $b->cislo, "\n";
```
```reseni
class Navstevnik
{
    private static int $pocet = 0;
    public readonly int $cislo;

    public function __construct()
    {
        self::$pocet++;
        $this->cislo = self::$pocet;
    }

    public static function celkem(): int
    {
        return self::$pocet;
    }
}
$a = new Navstevnik();
$b = new Navstevnik();
echo $a->cislo, " ", $b->cislo, "\n";
echo Navstevnik::celkem();
```
```vystup
1 2
2
```

?? Jak zavoláš metodu objektu?
- `$ucet.vloz(5)`
* `$ucet->vloz(5)`
- `$ucet::vloz(5)`
= Dvě dvojtečky patří statickým členům, tečka spojuje texty.

?? Kdo smí číst `private` vlastnost?
* Jen metody téže třídy
- Třída a potomci
- Kdokoli
= Pro potomky slouží `protected`.

?? Co udělá `$b = $a`, když je `$a` objekt?
- Vytvoří kopii
* Obě proměnné ukazují na stejný objekt
- Skončí chybou
= Kopii vytvoří `clone`.

=== php-07-oop-pokročilé 14

## Dědičnost a abstraktní třída

```php
abstract class Zvire
{
    public function __construct(protected string $jmeno)
    {
    }

    abstract public function zvuk(): string;

    public function predstav(): string
    {
        return "$this->jmeno dělá {$this->zvuk()}";
    }
}

class Pes extends Zvire
{
    public function zvuk(): string
    {
        return "haf";
    }
}
echo (new Pes("Rek"))->predstav();
```
```vystup
Rek dělá haf
```

Metodu rodiče zavoláš přes `parent::metoda()`. Třídu označenou `final` nikdo nerozšíří.

## Interface

Slibuje metody, ale neříká, jak fungují. Třída jich může splnit víc:

```php
interface Odesilatel
{
    public function posli(string $komu, string $text): string;
}

class Email implements Odesilatel
{
    public function posli(string $komu, string $text): string
    {
        return "E-mail pro $komu: $text";
    }
}

class Sms implements Odesilatel
{
    public function posli(string $komu, string $text): string
    {
        return "SMS pro $komu: " . mb_substr($text, 0, 10);
    }
}

function upozorni(Odesilatel $o): void
{
    echo $o->posli("Eva", "Objednávka odeslána"), "\n";
}
upozorni(new Email());
upozorni(new Sms());
```
```vystup
E-mail pro Eva: Objednávka odeslána
SMS pro Eva: Objednávka
```

Funkce `upozorni` neví, co dostane, a nevadí jí to. Nový způsob odeslání přidáš bez její změny.

## Trait

Kus kódu, který vložíš do více tříd, i když spolu nesouvisejí:

```php
trait Zaznamnik
{
    private array $zaznamy = [];

    public function zapis(string $co): void
    {
        $this->zaznamy[] = $co;
    }

    public function zaznamy(): string
    {
        return implode(", ", $this->zaznamy);
    }
}
class Objednavka
{
    use Zaznamnik;
}
$o = new Objednavka();
$o->zapis("vytvořena");
$o->zapis("zaplacena");
echo $o->zaznamy();
```
```vystup
vytvořena, zaplacena
```

## Namespace

Jmenný prostor zabrání střetu názvů a obvykle odpovídá složkám:

```php nespoustet
// src/Model/Clanek.php
namespace App\Model;

class Clanek
{
}

// jinde
use App\Model\Clanek;

$c = new Clanek();
```

Soubory tříd nemusíš ručně připojovat. Nástroj **Composer** je podle názvu najde sám (pravidlo PSR-4) a zároveň instaluje knihovny.

!! Tvary

Vytvoř interface `Tvar` s metodou `obsah(): float` a třídy `Ctverec` a `Kruh`. Funkce `nejvetsi(Tvar ...$tvary): float` vrátí největší obsah.

? `max(array_map(fn(Tvar $t) => $t->obsah(), $tvary))`

```start
interface Tvar
{
}
echo round(nejvetsi(new Ctverec(3), new Kruh(2)), 2);
```
```reseni
interface Tvar
{
    public function obsah(): float;
}

class Ctverec implements Tvar
{
    public function __construct(private float $strana)
    {
    }

    public function obsah(): float
    {
        return $this->strana ** 2;
    }
}

class Kruh implements Tvar
{
    public function __construct(private float $polomer)
    {
    }

    public function obsah(): float
    {
        return M_PI * $this->polomer ** 2;
    }
}

function nejvetsi(Tvar ...$tvary): float
{
    return max(array_map(fn(Tvar $t) => $t->obsah(), $tvary));
}
echo round(nejvetsi(new Ctverec(3), new Kruh(2)), 2);
```
```vystup
12.57
```

!! Zaměstnanci

Od třídy `Zamestnanec` odvoď `Vedouci`. Jeho `plat()` je plat zaměstnance plus 2000 za každého podřízeného. Použij `parent::`.

? Konstruktor potomka zavolá `parent::__construct($zaklad)`.

```start
class Zamestnanec
{
    public function __construct(protected int $zaklad)
    {
    }

    public function plat(): int
    {
        return $this->zaklad;
    }
}
echo (new Vedouci(40000, 3))->plat();
```
```reseni
class Zamestnanec
{
    public function __construct(protected int $zaklad)
    {
    }

    public function plat(): int
    {
        return $this->zaklad;
    }
}

class Vedouci extends Zamestnanec
{
    public function __construct(int $zaklad, private int $podrizenych)
    {
        parent::__construct($zaklad);
    }

    public function plat(): int
    {
        return parent::plat() + 2000 * $this->podrizenych;
    }
}
echo (new Vedouci(40000, 3))->plat();
```
```vystup
46000
```

?? Kolik rozhraní může třída splnit?
- Jen jedno
* Libovolně mnoho
- Nejvýš tři
= Rodičovskou třídu má ale jen jednu.

?? K čemu je trait?
* Ke sdílení kódu mezi třídami, které spolu nesouvisejí
- K vytvoření objektu
- K připojení databáze
= Vkládá se uvnitř třídy slovem `use`.

?? Co dělá Composer?
- Kreslí tabulky
* Instaluje knihovny a načítá třídy
- Spouští server
= Seznam knihoven je v souboru `composer.json`.

@ Databáze a přihlášení

=== php-08-práce-s-databází-pdo 14

**PDO** je jednotné rozhraní k databázím. Mění se jen řetězec s připojením, kód zůstává:

```php nespoustet
$pdo = new PDO("mysql:host=localhost;dbname=blog;charset=utf8mb4", $uzivatel, $heslo);
$pdo = new PDO("pgsql:host=localhost;dbname=blog", $uzivatel, $heslo);
```

Ukázky používají SQLite v paměti, nic neinstaluješ.

```php
$pdo = new PDO("sqlite::memory:");
$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
$pdo->exec("CREATE TABLE clanky (id INTEGER PRIMARY KEY, nadpis TEXT, zobrazeni INTEGER)");

$vloz = $pdo->prepare("INSERT INTO clanky (nadpis, zobrazeni) VALUES (:nadpis, :zobrazeni)");
$vloz->execute(["nadpis" => "První", "zobrazeni" => 120]);
$vloz->execute(["nadpis" => "Druhý", "zobrazeni" => 80]);
echo "Poslední id: ", $pdo->lastInsertId(), "\n";

$dotaz = $pdo->prepare("SELECT * FROM clanky WHERE zobrazeni > ?");
$dotaz->execute([100]);
print_r($dotaz->fetchAll());
```
```vystup
Poslední id: 2
Array
(
    [0] => Array
        (
            [id] => 1
            [nadpis] => První
            [zobrazeni] => 120
        )

)
```

- `prepare` připraví dotaz s otazníky nebo jmény `:nadpis`
- `execute` dosadí hodnoty
- `fetch()` jeden řádek, nebo `false`
- `fetchAll()` všechny
- `fetchColumn()` jediná hodnota, třeba výsledek `COUNT(*)`

## Proč ne skládat text

>! Nikdy nevkládej proměnnou přímo do SQL. Zadá-li někdo místo jména `' OR 1=1 --`, dostane všechna data. Říká se tomu **SQL injection**. Připravený dotaz posílá hodnoty odděleně, a ty se nikdy nestanou příkazem.

```php
$pdo = new PDO("sqlite::memory:");
$pdo->exec("CREATE TABLE u (jmeno TEXT); INSERT INTO u VALUES ('eva'), ('jan')");
$utok = "' OR 1=1 --";
echo count($pdo->query("SELECT * FROM u WHERE jmeno = '$utok'")->fetchAll()), " řádky špatně\n";
$d = $pdo->prepare("SELECT * FROM u WHERE jmeno = ?");
$d->execute([$utok]);
echo count($d->fetchAll()), " řádků správně";
```
```vystup
2 řádky špatně
0 řádků správně
```

Názvy tabulek a sloupců takhle dosadit nejdou. Vyber je z pevného seznamu povolených.

!! Hledání produktu

Doplň funkci `najdi(PDO $pdo, string $cast): array`, která připraveným dotazem vrátí názvy produktů obsahující text, podle abecedy.

? `WHERE nazev LIKE ?` a hodnota `"%$cast%"`. `fetchAll(PDO::FETCH_COLUMN)` vrátí jen názvy.

```start
$pdo = new PDO("sqlite::memory:");
$pdo->exec("CREATE TABLE produkty (nazev TEXT)");
$pdo->exec("INSERT INTO produkty VALUES ('modré pero'), ('sešit'), ('bílé pero')");

function najdi(PDO $pdo, string $cast): array
{
    return [];
}
print_r(najdi($pdo, "pero"));
echo count(najdi($pdo, "' OR 1=1 --"));
```
```reseni
$pdo = new PDO("sqlite::memory:");
$pdo->exec("CREATE TABLE produkty (nazev TEXT)");
$pdo->exec("INSERT INTO produkty VALUES ('modré pero'), ('sešit'), ('bílé pero')");

function najdi(PDO $pdo, string $cast): array
{
    $dotaz = $pdo->prepare("SELECT nazev FROM produkty WHERE nazev LIKE ? ORDER BY nazev");
    $dotaz->execute(["%$cast%"]);
    return $dotaz->fetchAll(PDO::FETCH_COLUMN);
}
print_r(najdi($pdo, "pero"));
echo count(najdi($pdo, "' OR 1=1 --"));
```
```vystup
Array
(
    [0] => bílé pero
    [1] => modré pero
)
0
```

!! Úprava a mazání

V tabulce `ukoly` označ úkol 2 jako hotový, smaž úkol 1 a vypiš počet změněných řádků u obou příkazů (`rowCount()`), každý na řádek. Potom vypiš zbylý úkol jako `text (hotovo)`.

? `UPDATE ukoly SET hotovo = 1 WHERE id = ?`

```start
$pdo = new PDO("sqlite::memory:");
$pdo->exec("CREATE TABLE ukoly (id INTEGER PRIMARY KEY, text TEXT, hotovo INTEGER DEFAULT 0)");
$pdo->exec("INSERT INTO ukoly (text) VALUES ('nákup'), ('úklid')");
```
```reseni
$pdo = new PDO("sqlite::memory:");
$pdo->exec("CREATE TABLE ukoly (id INTEGER PRIMARY KEY, text TEXT, hotovo INTEGER DEFAULT 0)");
$pdo->exec("INSERT INTO ukoly (text) VALUES ('nákup'), ('úklid')");
$uprav = $pdo->prepare("UPDATE ukoly SET hotovo = 1 WHERE id = ?");
$uprav->execute([2]);
echo $uprav->rowCount(), "\n";
$smaz = $pdo->prepare("DELETE FROM ukoly WHERE id = ?");
$smaz->execute([1]);
echo $smaz->rowCount(), "\n";
$u = $pdo->query("SELECT * FROM ukoly")->fetch(PDO::FETCH_ASSOC);
echo $u["text"], $u["hotovo"] ? " (hotovo)" : "", "\n";
```
```vystup
1
1
úklid (hotovo)
```

?? Jak bezpečně vložíš hodnotu od uživatele do dotazu?
- `"WHERE id = $id"`
* `prepare` s otazníkem a `execute([$id])`
- Přidáním uvozovek
= Hodnota se tak nikdy nestane součástí příkazu.

?? Co vrátí `fetch()`, když nic nenajde?
- Prázdné pole
* `false`
- Chybu
= `fetchAll()` naopak vrátí prázdné pole.

?? Jde otazníkem dosadit název sloupce?
- Ano
* Ne, vyber ho z pevného seznamu
- Jen v MySQL
= Otazník zastupuje pouze hodnotu.

=== php-09-relace-a-dotazy 14

```php
$pdo = new PDO("sqlite::memory:");
$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
$pdo->exec("
    CREATE TABLE autori (id INTEGER PRIMARY KEY, jmeno TEXT);
    CREATE TABLE clanky (id INTEGER PRIMARY KEY, autor_id INTEGER, nadpis TEXT);
    INSERT INTO autori VALUES (1, 'Eva'), (2, 'Jan'), (3, 'Iva');
    INSERT INTO clanky (autor_id, nadpis) VALUES (1, 'PHP'), (1, 'SQL'), (2, 'CSS');
");

$sql = "SELECT a.jmeno, COUNT(c.id) AS pocet
        FROM autori a
        LEFT JOIN clanky c ON c.autor_id = a.id
        GROUP BY a.id
        ORDER BY pocet DESC, a.jmeno";
foreach ($pdo->query($sql) as $r) {
    echo "{$r['jmeno']}: {$r['pocet']}\n";
}
```
```vystup
Eva: 2
Jan: 1
Iva: 0
```

`LEFT JOIN` ponechá i autorku bez článků. `JOIN` by ji vynechal.

>! Častá chyba je dotaz uvnitř smyčky: načteš 100 článků a ke každému zvlášť autora. To je 101 dotazů místo jednoho s `JOIN`. Problém se jmenuje **N+1**.

## Transakce

Víc změn, které patří k sobě. Buď se provedou všechny, nebo žádná:

```php
$pdo = new PDO("sqlite::memory:");
$pdo->exec("CREATE TABLE ucty (jmeno TEXT, kc INTEGER CHECK (kc >= 0));
            INSERT INTO ucty VALUES ('Eva', 100), ('Jan', 0)");

function prevod(PDO $pdo, string $z, string $na, int $kc): void
{
    $pdo->beginTransaction();
    try {
        $pdo->prepare("UPDATE ucty SET kc = kc + ? WHERE jmeno = ?")->execute([$kc, $na]);
        $pdo->prepare("UPDATE ucty SET kc = kc - ? WHERE jmeno = ?")->execute([$kc, $z]);
        $pdo->commit();
        echo "Převedeno $kc\n";
    } catch (PDOException) {
        $pdo->rollBack();
        echo "Zrušeno, nic se nezměnilo\n";
    }
}
prevod($pdo, "Eva", "Jan", 60);
prevod($pdo, "Eva", "Jan", 60);
echo json_encode($pdo->query("SELECT jmeno, kc FROM ucty")->fetchAll(PDO::FETCH_KEY_PAIR));
```
```vystup
Převedeno 60
Zrušeno, nic se nezměnilo
{"Eva":40,"Jan":60}
```

Druhý převod by dostal Evu do mínusu. Databáze ho odmítla a `rollBack` vrátil i peníze, které už Jan dostal.

!! Články s autorem

Doplň funkci `clanky(PDO $pdo, string $autor): array`. Jedním dotazem vrátí nadpisy článků daného autora podle abecedy.

? `JOIN autori a ON a.id = c.autor_id WHERE a.jmeno = ?`

```start
$pdo = new PDO("sqlite::memory:");
$pdo->exec("CREATE TABLE autori (id INTEGER PRIMARY KEY, jmeno TEXT);
    CREATE TABLE clanky (autor_id INTEGER, nadpis TEXT);
    INSERT INTO autori VALUES (1, 'Eva'), (2, 'Jan');
    INSERT INTO clanky VALUES (1, 'SQL'), (2, 'CSS'), (1, 'PHP')");

function clanky(PDO $pdo, string $autor): array
{
    return [];
}
echo implode(", ", clanky($pdo, "Eva"));
```
```reseni
$pdo = new PDO("sqlite::memory:");
$pdo->exec("CREATE TABLE autori (id INTEGER PRIMARY KEY, jmeno TEXT);
    CREATE TABLE clanky (autor_id INTEGER, nadpis TEXT);
    INSERT INTO autori VALUES (1, 'Eva'), (2, 'Jan');
    INSERT INTO clanky VALUES (1, 'SQL'), (2, 'CSS'), (1, 'PHP')");

function clanky(PDO $pdo, string $autor): array
{
    $dotaz = $pdo->prepare("SELECT c.nadpis FROM clanky c
        JOIN autori a ON a.id = c.autor_id
        WHERE a.jmeno = ? ORDER BY c.nadpis");
    $dotaz->execute([$autor]);
    return $dotaz->fetchAll(PDO::FETCH_COLUMN);
}
echo implode(", ", clanky($pdo, "Eva"));
```
```vystup
PHP, SQL
```

!! Objednávka v transakci

Funkce `objednej` má v transakci snížit sklad a zapsat objednávku. Když zboží nestačí, vše vrátí a vrátí `false`. Doplň ji.

? Sklad má `CHECK (kusu >= 0)`, příliš velká objednávka vyhodí `PDOException`.

```start
$pdo = new PDO("sqlite::memory:");
$pdo->exec("CREATE TABLE sklad (zbozi TEXT, kusu INTEGER CHECK (kusu >= 0));
    CREATE TABLE objednavky (zbozi TEXT, kusu INTEGER);
    INSERT INTO sklad VALUES ('pero', 5)");

function objednej(PDO $pdo, string $zbozi, int $kusu): bool
{
    $pdo->prepare("INSERT INTO objednavky VALUES (?, ?)")->execute([$zbozi, $kusu]);
    return true;
}
var_dump(objednej($pdo, "pero", 3), objednej($pdo, "pero", 3));
echo $pdo->query("SELECT kusu FROM sklad")->fetchColumn(), " ", $pdo->query("SELECT COUNT(*) FROM objednavky")->fetchColumn();
```
```reseni
$pdo = new PDO("sqlite::memory:");
$pdo->exec("CREATE TABLE sklad (zbozi TEXT, kusu INTEGER CHECK (kusu >= 0));
    CREATE TABLE objednavky (zbozi TEXT, kusu INTEGER);
    INSERT INTO sklad VALUES ('pero', 5)");

function objednej(PDO $pdo, string $zbozi, int $kusu): bool
{
    $pdo->beginTransaction();
    try {
        $pdo->prepare("INSERT INTO objednavky VALUES (?, ?)")->execute([$zbozi, $kusu]);
        $pdo->prepare("UPDATE sklad SET kusu = kusu - ? WHERE zbozi = ?")->execute([$kusu, $zbozi]);
        $pdo->commit();
        return true;
    } catch (PDOException) {
        $pdo->rollBack();
        return false;
    }
}
var_dump(objednej($pdo, "pero", 3), objednej($pdo, "pero", 3));
echo $pdo->query("SELECT kusu FROM sklad")->fetchColumn(), " ", $pdo->query("SELECT COUNT(*) FROM objednavky")->fetchColumn();
```
```vystup
bool(true)
bool(false)
2 1
```

?? Co zaručí transakce?
- Rychlejší dotazy
* Provedou se všechny změny, nebo žádná
- Zálohu databáze
= Potvrzuje ji `commit`, ruší `rollBack`.

?? Co je problém N+1?
* Zbytečný dotaz pro každý řádek předchozího výsledku
- Chyba v číslování
- Příliš mnoho tabulek
= Řešením je `JOIN` nebo jeden dotaz s `IN`.

?? Který JOIN ponechá autory bez článků?
- `JOIN`
* `LEFT JOIN`
- `CROSS JOIN`
= Chybějící hodnoty budou `NULL`.

=== php-10-sessions-a-cookies 13

Každý požadavek je pro server nový, nic si nepamatuje. Spojí je **cookie**: malý text, který si prohlížeč uloží a posílá s každým dalším požadavkem.

```php nespoustet
setcookie("tema", "tmave", [
    "expires" => time() + 86400 * 30,
    "path" => "/",
    "secure" => true,
    "httponly" => true,
    "samesite" => "Lax",
]);
$tema = $_COOKIE["tema"] ?? "svetle";
```

- `httponly` cookie nepřečte JavaScript, ochrana před krádeží
- `secure` posílá se jen přes HTTPS
- `samesite` neposílá se s požadavky z cizích webů

>! Uživatel může cookie libovolně přepsat. Nikdy do ní nedávej `admin=1` ani cenu.

## Session

Data zůstanou na serveru a v cookie je jen náhodný klíč k nim.

```php nespoustet
session_start();
$_SESSION["pocet"] = ($_SESSION["pocet"] ?? 0) + 1;
echo "Návštěva č. {$_SESSION['pocet']}";
```

`session_start()` i `setcookie()` musí být **před** jakýmkoli výstupem. Posílají se v hlavičkách, a ty jdou první. Jinak uvidíš `headers already sent`.

## Přihlášení a odhlášení

```php nespoustet
// po ověření hesla
session_regenerate_id(true);
$_SESSION["uzivatel_id"] = $uzivatel["id"];

// odhlášení
$_SESSION = [];
session_destroy();
```

`session_regenerate_id` vymění klíč. Kdyby ho útočník znal z doby před přihlášením, už mu nebude k ničemu.

## Zpráva na jedno zobrazení

Po přesměrování chceš ukázat „Uloženo“, ale jen jednou:

```php
$_SESSION = []; // v ukázce jen obyčejné pole

function zprava(?string $text = null): ?string
{
    if ($text !== null) {
        $_SESSION["zprava"] = $text;
        return null;
    }
    $z = $_SESSION["zprava"] ?? null;
    unset($_SESSION["zprava"]);
    return $z;
}
zprava("Uloženo");
var_dump(zprava(), zprava());
```
```vystup
string(8) "Uloženo"
NULL
```

!! Košík v session

Napiš funkce `doKosiku(int $id)` (zvýší počet kusů) a `zKosiku(int $id)` (sníží, při nule položku odebere), které pracují s `$_SESSION["kosik"]`.

? `$_SESSION["kosik"][$id] = ($_SESSION["kosik"][$id] ?? 0) + 1;`

```start
$_SESSION = [];

function doKosiku(int $id): void
{
}
function zKosiku(int $id): void
{
}
doKosiku(7);
doKosiku(7);
doKosiku(9);
zKosiku(7);
zKosiku(9);
zKosiku(100);
print_r($_SESSION["kosik"]);
```
```reseni
$_SESSION = [];

function doKosiku(int $id): void
{
    $_SESSION["kosik"][$id] = ($_SESSION["kosik"][$id] ?? 0) + 1;
}
function zKosiku(int $id): void
{
    if (!isset($_SESSION["kosik"][$id])) {
        return;
    }
    $_SESSION["kosik"][$id]--;
    if ($_SESSION["kosik"][$id] === 0) {
        unset($_SESSION["kosik"][$id]);
    }
}
doKosiku(7);
doKosiku(7);
doKosiku(9);
zKosiku(7);
zKosiku(9);
zKosiku(100);
print_r($_SESSION["kosik"]);
```
```vystup
Array
(
    [7] => 1
)
```

!![fill:php] Nový klíč

Napiš příkaz, který po přihlášení vymění identifikátor session a starý smaže.

? Funkce začíná `session_regenerate`, argument je `true`.

```reseni
session_regenerate_id(true);
```
```prijmi
/session_regenerate_id\((delete_old_session: ?)?true\);?/
```

?? Kde jsou data session uložená?
- V prohlížeči
* Na serveru, v cookie je jen klíč
- V adrese
= Proto se do nich dá uložit třeba id přihlášeného.

?? Co znamená chyba `headers already sent`?
* Před `session_start` nebo `setcookie` už se něco vypsalo
- Špatné heslo
- Server neodpovídá
= Stačí i prázdný řádek před `<?php`.

?? Před čím chrání `httponly`?
- Před odposlechem sítě
* Před přečtením cookie JavaScriptem
- Před smazáním
= Před odposlechem chrání HTTPS a `secure`.

@ API a aplikace

=== php-11-rest-api-základy 13

API vrací data místo stránek, obvykle ve formátu **JSON**. Používá ho JavaScript na webu nebo mobilní aplikace.

```php
$data = ["id" => 1, "nazev" => "Kůň", "cena" => 99.9, "stitky" => []];
echo json_encode($data), "\n";
echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), "\n";

$zpet = json_decode('{"nazev":"Pero","kusu":2}', true, flags: JSON_THROW_ON_ERROR);
echo $zpet["nazev"], " ", $zpet["kusu"];
```
```vystup
{"id":1,"nazev":"K\u016f\u0148","cena":99.9,"stitky":[]}
{
    "id": 1,
    "nazev": "Kůň",
    "cena": 99.9,
    "stitky": []
}
Pero 2
```

Druhý argument `true` vrátí pole místo objektu. `JSON_THROW_ON_ERROR` při neplatném textu vyhodí výjimku, jinak bys dostal potichu `null`.

## Metody a kódy

Adresa říká **co**, metoda **co s tím**:

- `GET /ukoly` seznam, `GET /ukoly/5` jeden
- `POST /ukoly` vytvořit
- `PUT` nebo `PATCH /ukoly/5` upravit
- `DELETE /ukoly/5` smazat

Kód odpovědi:

- `200` v pořádku, `201` vytvořeno, `204` hotovo bez obsahu
- `400` špatný požadavek, `401` nepřihlášen, `403` zakázáno, `404` nenalezeno, `422` neplatná data
- `500` chyba serveru

## Celý endpoint

```php
function odpoved(int $kod, mixed $data): void
{
    http_response_code($kod);
    header("Content-Type: application/json; charset=utf-8");
    echo json_encode($data, JSON_UNESCAPED_UNICODE), "\n";
}

function vytvorUkol(string $telo): void
{
    $vstup = json_decode($telo, true);
    $text = trim($vstup["text"] ?? "");
    if ($text === "") {
        odpoved(422, ["chyba" => "Pole text je povinné"]);
        return;
    }
    odpoved(201, ["id" => 1, "text" => $text]);
}
vytvorUkol('{"text": "Nákup"}');
vytvorUkol('{}');
```
```vystup
{"id":1,"text":"Nákup"}
{"chyba":"Pole text je povinné"}
```

Tělo požadavku s JSON **není** v `$_POST`. Přečteš ho přes `file_get_contents("php://input")`.

>! Chybové hlášení nemá prozradit vnitřnosti. Uživatel dostane „Chyba serveru“, podrobnosti patří do logu.

!! Seznam produktů

Napiš funkci `seznam(array $produkty, array $get): string`, která vrátí JSON `{"pocet":…,"data":[…]}`. Parametr `max` omezí cenu. Diakritika zůstane čitelná.

? Po `array_filter` použij `array_values`, jinak z pole s dírami vznikne objekt.

```start
$produkty = [["n" => "Hůl", "cena" => 300], ["n" => "Míč", "cena" => 150], ["n" => "Síť", "cena" => 90]];

function seznam(array $produkty, array $get): string
{
    return json_encode($produkty);
}
echo seznam($produkty, []), "\n", seznam($produkty, ["max" => "200"]);
```
```reseni
$produkty = [["n" => "Hůl", "cena" => 300], ["n" => "Míč", "cena" => 150], ["n" => "Síť", "cena" => 90]];

function seznam(array $produkty, array $get): string
{
    if (isset($get["max"])) {
        $max = (int) $get["max"];
        $produkty = array_values(array_filter($produkty, fn($p) => $p["cena"] <= $max));
    }
    return json_encode(["pocet" => count($produkty), "data" => $produkty], JSON_UNESCAPED_UNICODE);
}
echo seznam($produkty, []), "\n", seznam($produkty, ["max" => "200"]);
```
```vystup
{"pocet":3,"data":[{"n":"Hůl","cena":300},{"n":"Míč","cena":150},{"n":"Síť","cena":90}]}
{"pocet":2,"data":[{"n":"Míč","cena":150},{"n":"Síť","cena":90}]}
```

!! Bezpečné čtení JSON

Napiš funkci `precti(string $telo): array`, která vrátí `[kód, data]`: pro neplatný JSON `[400, "Neplatný JSON"]`, jinak `[200, pole]`.

? `try { json_decode(…, flags: JSON_THROW_ON_ERROR) } catch (JsonException) { … }`

```start
function precti(string $telo): array
{
    return [200, json_decode($telo, true)];
}
echo json_encode(precti('{"a":1}')), "\n", json_encode(precti('{a:1'), JSON_UNESCAPED_UNICODE);
```
```reseni
function precti(string $telo): array
{
    try {
        return [200, json_decode($telo, true, flags: JSON_THROW_ON_ERROR)];
    } catch (JsonException) {
        return [400, "Neplatný JSON"];
    }
}
echo json_encode(precti('{"a":1}')), "\n", json_encode(precti('{a:1'), JSON_UNESCAPED_UNICODE);
```
```vystup
[200,{"a":1}]
[400,"Neplatný JSON"]
```

?? Který kód patří k úspěšně vytvořenému záznamu?
- 200
* 201
- 404
= 201 znamená Created.

?? Odkud přečteš JSON poslaný v těle požadavku?
- `$_POST`
* `php://input`
- `$_GET`
= `$_POST` se plní jen z formulářů.

?? Která metoda slouží ke smazání?
* `DELETE`
- `GET`
- `REMOVE`
= GET nesmí nic měnit, volají ho i vyhledávače.

=== php-12-router-a-mvc 14

Místo souboru pro každou stránku posílá server vše do jediného `index.php` (front controller) a ten podle adresy rozhodne, co spustit. Tomu se říká **router**.

```php
class Router
{
    private array $cesty = [];

    public function pridej(string $metoda, string $vzor, callable $akce): void
    {
        $regex = "#^" . preg_replace("#\{(\w+)\}#", "(?<$1>[^/]+)", $vzor) . "$#";
        $this->cesty[] = [$metoda, $regex, $akce];
    }

    public function spust(string $metoda, string $cesta): string
    {
        foreach ($this->cesty as [$m, $regex, $akce]) {
            if ($m === $metoda && preg_match($regex, $cesta, $shoda)) {
                $parametry = array_filter($shoda, is_string(...), ARRAY_FILTER_USE_KEY);
                return $akce(...$parametry);
            }
        }
        return "404 Nenalezeno";
    }
}

$router = new Router();
$router->pridej("GET", "/", fn() => "Úvod");
$router->pridej("GET", "/clanky/{id}", fn(string $id) => "Článek č. $id");

echo $router->spust("GET", "/"), "\n";
echo $router->spust("GET", "/clanky/42"), "\n";
echo $router->spust("GET", "/nic");
```
```vystup
Úvod
Článek č. 42
404 Nenalezeno
```

`{id}` se změní na regulární výraz a zachycená hodnota přijde do funkce jako argument.

## MVC

Rozdělí aplikaci na tři části:

- **Model** data a pravidla, mluví s databází
- **View** (pohled) šablona s HTML
- **Controller** přijme požadavek, zeptá se modelu a předá data pohledu

```php
<?php
class ClanekModel
{
    public function vsechny(): array
    {
        return [["id" => 1, "nadpis" => "PHP <3"], ["id" => 2, "nadpis" => "MVC"]];
    }
}

function sablona(array $clanky): string
{
    ob_start(); ?>
<ul>
<?php foreach ($clanky as $c): ?>
  <li><a href="/clanky/<?= $c["id"] ?>"><?= htmlspecialchars($c["nadpis"]) ?></a></li>
<?php endforeach ?>
</ul>
<?php return ob_get_clean();
}

class ClanekController
{
    public function __construct(private ClanekModel $model)
    {
    }

    public function seznam(): string
    {
        return sablona($this->model->vsechny());
    }
}
echo (new ClanekController(new ClanekModel()))->seznam();
```
```vystup
<ul>
  <li><a href="/clanky/1">PHP &lt;3</a></li>
  <li><a href="/clanky/2">MVC</a></li>
</ul>
```

`ob_start` a `ob_get_clean` zachytí výstup do textu. Vzhled změníš v šabloně a databáze o tom neví.

> V praxi použiješ framework, nejčastěji **Laravel** nebo **Symfony**, v Česku i **Nette**. Router, šablony i databázi mají hotové. Principy jsou stejné.

!! Rozšiř router

Router vrací 404 i tehdy, když cesta existuje, ale s jinou metodou. Uprav `spust`, aby v tom případě vrátil `405 Metoda není povolená`.

? Zapamatuj si, že cesta seděla, a rozhodni až po smyčce.

```start
class Router
{
    private array $cesty = [];

    public function pridej(string $metoda, string $cesta, callable $akce): void
    {
        $this->cesty[] = [$metoda, $cesta, $akce];
    }

    public function spust(string $metoda, string $cesta): string
    {
        foreach ($this->cesty as [$m, $c, $akce]) {
            if ($m === $metoda && $c === $cesta) {
                return $akce();
            }
        }
        return "404 Nenalezeno";
    }
}
$r = new Router();
$r->pridej("GET", "/ukoly", fn() => "seznam");
$r->pridej("POST", "/ukoly", fn() => "vytvořeno");
echo $r->spust("POST", "/ukoly"), "\n", $r->spust("DELETE", "/ukoly"), "\n", $r->spust("GET", "/x");
```
```reseni
class Router
{
    private array $cesty = [];

    public function pridej(string $metoda, string $cesta, callable $akce): void
    {
        $this->cesty[] = [$metoda, $cesta, $akce];
    }

    public function spust(string $metoda, string $cesta): string
    {
        $cestaExistuje = false;
        foreach ($this->cesty as [$m, $c, $akce]) {
            if ($c !== $cesta) {
                continue;
            }
            if ($m === $metoda) {
                return $akce();
            }
            $cestaExistuje = true;
        }
        return $cestaExistuje ? "405 Metoda není povolená" : "404 Nenalezeno";
    }
}
$r = new Router();
$r->pridej("GET", "/ukoly", fn() => "seznam");
$r->pridej("POST", "/ukoly", fn() => "vytvořeno");
echo $r->spust("POST", "/ukoly"), "\n", $r->spust("DELETE", "/ukoly"), "\n", $r->spust("GET", "/x");
```
```vystup
vytvořeno
405 Metoda není povolená
404 Nenalezeno
```

!! Controller s modelem

Napiš `UkolController`, který v konstruktoru dostane model. Metoda `detail(int $id)` vrátí `Úkol: TEXT`, nebo `404 Úkol neexistuje`.

? `$ukol = $this->model->najdi($id);` a kontrola na `null`.

```start
class UkolModel
{
    private array $data = [1 => "Nákup", 2 => "Úklid"];

    public function najdi(int $id): ?string
    {
        return $this->data[$id] ?? null;
    }
}

class UkolController
{
}
$c = new UkolController(new UkolModel());
echo $c->detail(2), "\n", $c->detail(9);
```
```reseni
class UkolModel
{
    private array $data = [1 => "Nákup", 2 => "Úklid"];

    public function najdi(int $id): ?string
    {
        return $this->data[$id] ?? null;
    }
}

class UkolController
{
    public function __construct(private UkolModel $model)
    {
    }

    public function detail(int $id): string
    {
        $text = $this->model->najdi($id);
        return $text === null ? "404 Úkol neexistuje" : "Úkol: $text";
    }
}
$c = new UkolController(new UkolModel());
echo $c->detail(2), "\n", $c->detail(9);
```
```vystup
Úkol: Úklid
404 Úkol neexistuje
```

?? Co dělá router?
- Připojuje k databázi
* Podle adresy a metody vybere kód, který se spustí
- Kreslí stránku
= Bez něj by každá stránka potřebovala vlastní soubor.

?? Kam v MVC patří dotaz do databáze?
* Do modelu
- Do pohledu
- Do routeru
= Pohled jen zobrazuje, co dostane.

?? Který z nich je framework pro PHP?
- Django
* Laravel
- Spring
= Django je pro Python, Spring pro Javu.

=== php-13-autentizace 15

**Autentizace** ověřuje, kdo jsi. **Autorizace**, co smíš.

## Hesla

Heslo se nikdy neukládá čitelně. Uloží se jeho **hash**, ze kterého původní heslo nezískáš:

```php
$hash = password_hash("tajneHeslo", PASSWORD_DEFAULT);
var_dump(password_verify("tajneHeslo", $hash));
var_dump(password_verify("jine", $hash));
var_dump(password_hash("tajneHeslo", PASSWORD_DEFAULT) === $hash);
```
```vystup
bool(true)
bool(false)
bool(false)
```

Poslední řádek je `false`: ke každému heslu se přidává náhodná **sůl**, takže stejná hesla mají jiný hash. Proto se porovnává jen přes `password_verify`.

>! `md5` a `sha1` na hesla nepatří. Jsou příliš rychlé, útočník jich vyzkouší miliardy za sekundu.

## Přihlášení

```php
$uzivatele = ["eva@example.com" => password_hash("kocka123", PASSWORD_DEFAULT)];

function prihlas(array $uzivatele, string $email, string $heslo): string
{
    $hash = $uzivatele[$email] ?? null;
    if ($hash === null || !password_verify($heslo, $hash)) {
        return "Nesprávný e-mail nebo heslo";
    }
    return "Vítej";
}
echo prihlas($uzivatele, "eva@example.com", "kocka123"), "\n";
echo prihlas($uzivatele, "eva@example.com", "pes"), "\n";
echo prihlas($uzivatele, "nikdo@example.com", "pes");
```
```vystup
Vítej
Nesprávný e-mail nebo heslo
Nesprávný e-mail nebo heslo
```

Hlášení je stejné pro špatný e-mail i heslo. Jinak by útočník zjistil, kdo u tebe má účet. Počet pokusů omez.

## JWT

Na běžném webu stačí session. API pro mobilní aplikaci často používá **token**: tři části oddělené tečkou, hlavička, data a podpis. Server ověří podpis a nic si nemusí pamatovat.

```php
function b64(string $s): string
{
    return rtrim(strtr(base64_encode($s), "+/", "-_"), "=");
}
function vytvorToken(array $data, string $klic): string
{
    $zaklad = b64('{"alg":"HS256","typ":"JWT"}') . "." . b64(json_encode($data));
    return $zaklad . "." . b64(hash_hmac("sha256", $zaklad, $klic, true));
}
function overToken(string $token, string $klic, int $ted): ?array
{
    $casti = explode(".", $token);
    if (count($casti) !== 3) {
        return null;
    }
    $podpis = b64(hash_hmac("sha256", "$casti[0].$casti[1]", $klic, true));
    if (!hash_equals($podpis, $casti[2])) {
        return null;
    }
    $data = json_decode(base64_decode(strtr($casti[1], "-_", "+/")), true);
    return ($data["exp"] ?? 0) > $ted ? $data : null;
}
$token = vytvorToken(["id" => 7, "exp" => 2000], "tajny-klic");
echo json_encode(overToken($token, "tajny-klic", 1000)), "\n";
var_dump(overToken($token, "jiny-klic", 1000), overToken($token, "tajny-klic", 3000));
```
```vystup
{"id":7,"exp":2000}
NULL
NULL
```

>! Data v tokenu nejsou šifrovaná, přečte je kdokoli. Podpis jen zaručí, že je nikdo nezměnil. V projektu použij hotovou knihovnu, například `firebase/php-jwt`.

## Middleware

Kontrola, která proběhne **před** controllerem. Napíšeš ji jednou a obalíš jí všechny chráněné stránky.

!! Middleware

Napiš funkci `jenPrihlaseny(callable $akce): callable`. Vrátí novou funkci, která bez `uzivatel_id` v předané session vrátí `401 Přihlas se`, jinak zavolá akci.

? `return fn(array $session) => isset($session["uzivatel_id"]) ? $akce($session) : "…";`

```start
function jenPrihlaseny(callable $akce): callable
{
    return $akce;
}
$profil = jenPrihlaseny(fn(array $s) => "Profil uživatele {$s['uzivatel_id']}");
echo $profil([]), "\n", $profil(["uzivatel_id" => 7]);
```
```reseni
function jenPrihlaseny(callable $akce): callable
{
    return fn(array $session) => isset($session["uzivatel_id"]) ? $akce($session) : "401 Přihlas se";
}
$profil = jenPrihlaseny(fn(array $s) => "Profil uživatele {$s['uzivatel_id']}");
echo $profil([]), "\n", $profil(["uzivatel_id" => 7]);
```
```vystup
401 Přihlas se
Profil uživatele 7
```

!! Změna hesla

Napiš funkci `zmenHeslo(string $hash, string $stare, string $nove): string`. Vrátí nový hash. Při špatném starém hesle vyhodí `RuntimeException("Špatné heslo")`, při novém kratším než 8 znaků `RuntimeException("Krátké heslo")`.

? Nejdřív `password_verify`, potom délka, nakonec `password_hash`.

```start
function zmenHeslo(string $hash, string $stare, string $nove): string
{
    return $hash;
}
$hash = password_hash("puvodni1", PASSWORD_DEFAULT);
foreach ([["spatne", "noveheslo"], ["puvodni1", "abc"], ["puvodni1", "noveheslo"]] as [$s, $n]) {
    try {
        var_dump(password_verify($n, zmenHeslo($hash, $s, $n)));
    } catch (RuntimeException $e) {
        echo $e->getMessage(), "\n";
    }
}
```
```reseni
function zmenHeslo(string $hash, string $stare, string $nove): string
{
    if (!password_verify($stare, $hash)) {
        throw new RuntimeException("Špatné heslo");
    }
    if (mb_strlen($nove) < 8) {
        throw new RuntimeException("Krátké heslo");
    }
    return password_hash($nove, PASSWORD_DEFAULT);
}
$hash = password_hash("puvodni1", PASSWORD_DEFAULT);
foreach ([["spatne", "noveheslo"], ["puvodni1", "abc"], ["puvodni1", "noveheslo"]] as [$s, $n]) {
    try {
        var_dump(password_verify($n, zmenHeslo($hash, $s, $n)));
    } catch (RuntimeException $e) {
        echo $e->getMessage(), "\n";
    }
}
```
```vystup
Špatné heslo
Krátké heslo
bool(true)
```

?? Jak ověříš heslo proti uloženému hashi?
- `password_hash($heslo) === $hash`
* `password_verify($heslo, $hash)`
- `md5($heslo) === $hash`
= Každý hash má jinou sůl, přímé porovnání nikdy nevyjde.

?? Jsou data v JWT tajná?
- Ano, jsou šifrovaná
* Ne, jen podepsaná
- Jen heslo
= Token rozbalí kdokoli, nedávej do něj nic citlivého.

?? Proč hlásit „Nesprávný e-mail nebo heslo“ dohromady?
* Útočník nezjistí, který e-mail je registrovaný
- Kvůli délce textu
- PHP to nerozliší
= Stejně opatrný buď u obnovy hesla.

=== php-14-bezpečnost 14

Pravidlo číslo jedna: **vstup kontroluj, výstup ošetři.**

## XSS: cizí JavaScript na tvé stránce

Někdo do komentáře napíše `<script>…</script>`. Vypíšeš-li ho tak, jak je, spustí se ostatním.

```php
$komentar = '<script>alert("ukradeno")</script>';
echo htmlspecialchars($komentar);
```
```vystup
&lt;script&gt;alert(&quot;ukradeno&quot;)&lt;/script&gt;
```

Znaky se změní na neškodné zápisy a prohlížeč je jen zobrazí. Ošetřuj **při výpisu**, ne při ukládání. Šablony v Laravelu a Nette to dělají samy.

## SQL injection

Připravené dotazy, vždy. Podrobně v lekci o PDO.

## CSRF: požadavek cizím jménem

Jsi přihlášený v bance a otevřeš podvodnou stránku. Ta potají odešle formulář do banky a prohlížeč přiloží tvou cookie. Obrana je náhodný token ve formuláři, který cizí web nezná:

```php
$_SESSION = [];

function csrfToken(): string
{
    return $_SESSION["csrf"] ??= bin2hex(random_bytes(32));
}
function csrfPlatny(?string $token): bool
{
    return is_string($token) && isset($_SESSION["csrf"]) && hash_equals($_SESSION["csrf"], $token);
}
$token = csrfToken();
echo strlen($token), "\n";
var_dump(csrfPlatny($token), csrfPlatny("podvrh"), csrfPlatny(null));
```
```vystup
64
bool(true)
bool(false)
bool(false)
```

Do formuláře patří `<input type="hidden" name="csrf" value="<?= csrfToken() ?>">` a při zpracování kontrola. `hash_equals` porovnává stejně dlouho při každém výsledku, takže z času nejde nic odhadnout.

## Nahrávání souborů

- typ ověř podle obsahu (`finfo_file`), ne podle přípony nebo toho, co tvrdí prohlížeč
- vygeneruj vlastní název
- omez velikost
- ukládej mimo složku, ze které server spouští PHP

## Další

- `display_errors` v produkci vypni
- tajné údaje drž mimo kód a git
- `composer audit` najde knihovny se známou chybou
- u každé akce ověř, že záznam patří přihlášenému uživateli

>! Na poslední bod se zapomíná nejčastěji. Změní-li někdo v adrese `faktura.php?id=5` na `6`, nesmí uvidět cizí fakturu.

!! Bezpečný komentář

Napiš funkci `komentar(string $jmeno, string $text): string`, která vrátí `<p><b>JMÉNO</b>: TEXT</p>` odolné proti XSS a s konci řádků převedenými na `<br>`.

? Nejdřív `htmlspecialchars`, až potom `nl2br` (přidá `<br />`), jinak bys ošetřil i vlastní značky.

```start
function komentar(string $jmeno, string $text): string
{
    return "<p><b>$jmeno</b>: $text</p>";
}
echo komentar("<i>Eva</i>", "Ahoj\n<script>x</script>");
```
```reseni
function komentar(string $jmeno, string $text): string
{
    return "<p><b>" . htmlspecialchars($jmeno) . "</b>: " . nl2br(htmlspecialchars($text)) . "</p>";
}
echo komentar("<i>Eva</i>", "Ahoj\n<script>x</script>");
```
```vystup
<p><b>&lt;i&gt;Eva&lt;/i&gt;</b>: Ahoj<br />
&lt;script&gt;x&lt;/script&gt;</p>
```

!! Cizí faktura

Funkce `faktura` vrátí jakoukoli fakturu. Uprav ji tak, aby cizí nebo neexistující fakturu hlásila stejně: `404 Nenalezeno`.

? Porovnej `uzivatel` u faktury s přihlášeným.

```start
$faktury = [5 => ["uzivatel" => 1, "kc" => 990], 6 => ["uzivatel" => 2, "kc" => 50]];

function faktura(array $faktury, int $id, int $prihlaseny): string
{
    return "Faktura $id: {$faktury[$id]['kc']} Kč";
}
echo faktura($faktury, 5, 1), "\n", faktura($faktury, 6, 1), "\n", faktura($faktury, 99, 1);
```
```reseni
$faktury = [5 => ["uzivatel" => 1, "kc" => 990], 6 => ["uzivatel" => 2, "kc" => 50]];

function faktura(array $faktury, int $id, int $prihlaseny): string
{
    $f = $faktury[$id] ?? null;
    if ($f === null || $f["uzivatel"] !== $prihlaseny) {
        return "404 Nenalezeno";
    }
    return "Faktura $id: {$f['kc']} Kč";
}
echo faktura($faktury, 5, 1), "\n", faktura($faktury, 6, 1), "\n", faktura($faktury, 99, 1);
```
```vystup
Faktura 5: 990 Kč
404 Nenalezeno
404 Nenalezeno
```

?? Čím se bráníš proti XSS?
- Připraveným dotazem
* `htmlspecialchars` při výpisu
- Silným heslem
= Připravené dotazy chrání databázi.

?? Jak funguje útok CSRF?
* Cizí stránka odešle požadavek s tvou cookie
- Útočník uhodne heslo
- Někdo odposlouchává síť
= Brání mu token ve formuláři a cookie se `SameSite`.

?? Jak poznáš, že nahraný soubor je opravdu obrázek?
- Podle přípony
* Podle obsahu souboru
- Podle velikosti
= Příponu i ohlášený typ jde snadno podvrhnout.

=== php-15-error-handling 13

```php
function vydel(int $a, int $b): float
{
    if ($b === 0) {
        throw new InvalidArgumentException("Nulou nejde dělit");
    }
    return $a / $b;
}

try {
    echo vydel(10, 4), "\n";
    echo vydel(1, 0), "\n";
    echo "sem se nedostane";
} catch (InvalidArgumentException $e) {
    echo "Chyba: ", $e->getMessage(), "\n";
} finally {
    echo "hotovo";
}
```
```vystup
2.5
Chyba: Nulou nejde dělit
hotovo
```

`finally` proběhne vždy. Zachytávej **konkrétní** typ výjimky, kterou umíš vyřešit. Ostatní nech projít.

PHP má dvě rodiny: `Exception` (problém, se kterým se počítá) a `Error` (chyba v kódu, například `TypeError`). Obě zachytí `Throwable`.

## Vlastní výjimka

```php
class NedostatekNaUctu extends RuntimeException
{
    public function __construct(public readonly int $chybi)
    {
        parent::__construct("Chybí $chybi Kč");
    }
}

function zaplat(int $zustatek, int $cena): int
{
    if ($cena > $zustatek) {
        throw new NedostatekNaUctu($cena - $zustatek);
    }
    return $zustatek - $cena;
}
try {
    zaplat(100, 250);
} catch (NedostatekNaUctu $e) {
    echo $e->getMessage(), " / ", $e->chybi;
}
```
```vystup
Chybí 150 Kč / 150
```

## Záchrana na konci

Nezachycená výjimka ukončí skript. V `index.php` proto nastav poslední záchranu:

```php
set_exception_handler(function (Throwable $e): void {
    error_log($e);           // podrobnosti pro tebe
    http_response_code(500);
    echo "Něco se pokazilo, zkus to později."; // pro návštěvníka
});
ini_set("error_log", "/dev/null");

throw new LogicException("Spojení s databází db1:3306 selhalo");
```
```vystup
Něco se pokazilo, zkus to později.
```

## Vývoj a produkce

```ini
; php.ini na serveru
display_errors = Off
log_errors = On
error_log = /var/log/php.log
```

>! Prázdný `catch {}` je past. Chyba zmizí beze stopy a budeš ji hledat hodiny. Aspoň ji zapiš do logu.

Na záznamy se běžně používá knihovna **Monolog**, která rozlišuje úrovně (info, warning, error).

!! Načti nastavení

Napiš funkci `nacti(string $soubor): array`. Chybějící soubor: `RuntimeException("Soubor nenalezen")`. Neplatný JSON: `RuntimeException("Neplatné nastavení")`, původní výjimka jako předchůdce.

? `throw new RuntimeException("…", previous: $e);`

```start
function nacti(string $soubor): array
{
    return json_decode(file_get_contents($soubor), true);
}
file_put_contents("ok.json", '{"port":80}');
file_put_contents("spatne.json", '{port');
foreach (["ok.json", "spatne.json", "neni.json"] as $s) {
    try {
        echo json_encode(nacti($s)), "\n";
    } catch (RuntimeException $e) {
        echo $e->getMessage(), $e->getPrevious() ? " (" . $e->getPrevious()::class . ")" : "", "\n";
    }
}
```
```reseni
function nacti(string $soubor): array
{
    if (!is_file($soubor)) {
        throw new RuntimeException("Soubor nenalezen");
    }
    try {
        return json_decode(file_get_contents($soubor), true, flags: JSON_THROW_ON_ERROR);
    } catch (JsonException $e) {
        throw new RuntimeException("Neplatné nastavení", previous: $e);
    }
}
file_put_contents("ok.json", '{"port":80}');
file_put_contents("spatne.json", '{port');
foreach (["ok.json", "spatne.json", "neni.json"] as $s) {
    try {
        echo json_encode(nacti($s)), "\n";
    } catch (RuntimeException $e) {
        echo $e->getMessage(), $e->getPrevious() ? " (" . $e->getPrevious()::class . ")" : "", "\n";
    }
}
```
```vystup
{"port":80}
Neplatné nastavení (JsonException)
Soubor nenalezen
```

!! Opakované pokusy

Napiš funkci `opakuj(int $pokusu, callable $akce)`, která akci zkusí nejvýš `$pokusu`krát. Vrátí výsledek prvního úspěchu, po posledním neúspěchu výjimku pustí dál.

? Ve smyčce `try { return $akce(); } catch (Exception $e) { if ($i === $pokusu) throw $e; }`

```start
function opakuj(int $pokusu, callable $akce): mixed
{
    return $akce();
}
$n = 0;
try {
    echo opakuj(3, function () use (&$n) {
        $n++;
        return $n < 3 ? throw new RuntimeException("výpadek") : "úspěch na $n. pokus";
    }), "\n";
    opakuj(2, fn() => throw new RuntimeException("trvalý výpadek"));
} catch (RuntimeException $e) {
    echo $e->getMessage();
}
```
```reseni
function opakuj(int $pokusu, callable $akce): mixed
{
    for ($i = 1; $i <= $pokusu; $i++) {
        try {
            return $akce();
        } catch (Exception $e) {
            if ($i === $pokusu) {
                throw $e;
            }
        }
    }
    return null;
}
$n = 0;
try {
    echo opakuj(3, function () use (&$n) {
        $n++;
        return $n < 3 ? throw new RuntimeException("výpadek") : "úspěch na $n. pokus";
    }), "\n";
    opakuj(2, fn() => throw new RuntimeException("trvalý výpadek"));
} catch (RuntimeException $e) {
    echo $e->getMessage();
}
```
```vystup
úspěch na 3. pokus
trvalý výpadek
```

?? Kdy proběhne blok `finally`?
- Jen po chybě
* Vždy
- Jen bez chyby
= Hodí se na úklid, například zavření souboru.

?? Co zachytí `catch (Throwable $e)`?
* Výjimky i chyby v kódu
- Jen výjimky
- Jen varování
= `Exception` nezahrnuje například `TypeError`.

?? Co má návštěvník vidět při chybě serveru?
- Celý výpis chyby
* Obecnou omluvu, podrobnosti patří do logu
- Prázdnou stránku
= Výpis může prozradit cesty, dotazy i hesla.

@ Závěrečný projekt

=== php-16-malý-projekt 60

Postavíš jádro blogového systému: články v databázi, veřejný výpis a správu pro přihlášené.

## Složky

```text
blog/
├── public/index.php      jediný vstup, router
├── src/
│   ├── ClanekModel.php
│   ├── ClanekController.php
│   └── Router.php
├── sablony/              seznam.php, detail.php, formular.php
└── composer.json
```

Server ukazuje jen do `public/`. K ostatním souborům se z internetu nikdo nedostane.

## Tabulka

```sql nespoustet
CREATE TABLE clanky (
  id INTEGER PRIMARY KEY,
  nadpis TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  obsah TEXT NOT NULL,
  vydano TEXT
);
```

`slug` je název v adrese: `/clanky/muj-prvni-clanek`. `vydano` je u rozepsaného článku `NULL`.

## Slug z nadpisu

```php
function slug(string $text): string
{
    $mapa = ["á" => "a", "č" => "c", "ď" => "d", "é" => "e", "ě" => "e", "í" => "i", "ň" => "n", "ó" => "o",
        "ř" => "r", "š" => "s", "ť" => "t", "ú" => "u", "ů" => "u", "ý" => "y", "ž" => "z"];
    $text = strtr(mb_strtolower($text), $mapa);
    return trim(preg_replace("/[^a-z0-9]+/", "-", $text), "-");
}
echo slug("Můj první článek: Žluťoučký kůň!");
```
```vystup
muj-prvni-clanek-zlutoucky-kun
```

## Postup

1. Model s metodami `uloz`, `vydane`, `najdi`.
2. Router a veřejný výpis.
3. Přihlášení přes session a middleware pro správu.
4. Formulář s CSRF tokenem a kontrolou dat.
5. Mazání jen metodou POST.

>! Každý výpis v šabloně projde `htmlspecialchars`, každý dotaz `prepare`.

Až bude hotovo: stránkování, štítky, nahrávání obrázků. Pak si totéž zkus v Laravelu a uvidíš, co ti framework ušetří.

!! 1. Model článků

Doplň `ClanekModel`. `uloz(nadpis, obsah, vydat)` uloží článek a vrátí slug, `vydane()` vrátí nadpisy vydaných od nejnovějšího id, `najdi(slug)` článek nebo `null`.

? `fetch()` při neúspěchu vrací `false`, převeď ho: `?: null`.

```start
function slug(string $t): string
{
    return trim(preg_replace("/[^a-z0-9]+/", "-", strtolower($t)), "-");
}

class ClanekModel
{
    public function __construct(private PDO $pdo)
    {
        $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        $pdo->exec("CREATE TABLE clanky (id INTEGER PRIMARY KEY, nadpis TEXT, slug TEXT UNIQUE, obsah TEXT, vydano TEXT)");
    }
}
$m = new ClanekModel(new PDO("sqlite::memory:"));
echo $m->uloz("Prvni clanek", "A", true), "\n";
$m->uloz("Koncept", "B", false);
$m->uloz("Dalsi clanek", "C", true);
echo implode(", ", $m->vydane()), "\n";
echo $m->najdi("koncept")["obsah"], " ";
var_dump($m->najdi("nic"));
```
```reseni
function slug(string $t): string
{
    return trim(preg_replace("/[^a-z0-9]+/", "-", strtolower($t)), "-");
}

class ClanekModel
{
    public function __construct(private PDO $pdo)
    {
        $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        $pdo->exec("CREATE TABLE clanky (id INTEGER PRIMARY KEY, nadpis TEXT, slug TEXT UNIQUE, obsah TEXT, vydano TEXT)");
    }

    public function uloz(string $nadpis, string $obsah, bool $vydat): string
    {
        $slug = slug($nadpis);
        $this->pdo->prepare("INSERT INTO clanky (nadpis, slug, obsah, vydano) VALUES (?, ?, ?, ?)")
            ->execute([$nadpis, $slug, $obsah, $vydat ? date("c") : null]);
        return $slug;
    }

    public function vydane(): array
    {
        return $this->pdo->query("SELECT nadpis FROM clanky WHERE vydano IS NOT NULL ORDER BY id DESC")
            ->fetchAll(PDO::FETCH_COLUMN);
    }

    public function najdi(string $slug): ?array
    {
        $d = $this->pdo->prepare("SELECT * FROM clanky WHERE slug = ?");
        $d->execute([$slug]);
        return $d->fetch() ?: null;
    }
}
$m = new ClanekModel(new PDO("sqlite::memory:"));
echo $m->uloz("Prvni clanek", "A", true), "\n";
$m->uloz("Koncept", "B", false);
$m->uloz("Dalsi clanek", "C", true);
echo implode(", ", $m->vydane()), "\n";
echo $m->najdi("koncept")["obsah"], " ";
var_dump($m->najdi("nic"));
```
```vystup
prvni-clanek
Dalsi clanek, Prvni clanek
B NULL
```

!! 2. Zpracování formuláře

Napiš funkci `zpracuj(array $session, array $post): array`, která vrátí `[kód, zpráva]`: nepřihlášený (`uzivatel_id` chybí) `[401, "Přihlas se"]`, špatný token `[403, "Neplatný token"]`, prázdný nadpis `[422, "Chybí nadpis"]`, jinak `[303, "/clanky"]`.

? Token porovnej přes `hash_equals($session["csrf"], $post["csrf"] ?? "")`.

```start
function zpracuj(array $session, array $post): array
{
    return [303, "/clanky"];
}
$s = ["uzivatel_id" => 1, "csrf" => "abc"];
foreach ([[[], []], [$s, ["csrf" => "x"]], [$s, ["csrf" => "abc", "nadpis" => " "]], [$s, ["csrf" => "abc", "nadpis" => "Ahoj"]]] as [$ses, $post]) {
    echo implode(" ", zpracuj($ses, $post)), "\n";
}
```
```reseni
function zpracuj(array $session, array $post): array
{
    if (!isset($session["uzivatel_id"])) {
        return [401, "Přihlas se"];
    }
    if (!hash_equals($session["csrf"], $post["csrf"] ?? "")) {
        return [403, "Neplatný token"];
    }
    if (trim($post["nadpis"] ?? "") === "") {
        return [422, "Chybí nadpis"];
    }
    return [303, "/clanky"];
}
$s = ["uzivatel_id" => 1, "csrf" => "abc"];
foreach ([[[], []], [$s, ["csrf" => "x"]], [$s, ["csrf" => "abc", "nadpis" => " "]], [$s, ["csrf" => "abc", "nadpis" => "Ahoj"]]] as [$ses, $post]) {
    echo implode(" ", zpracuj($ses, $post)), "\n";
}
```
```vystup
401 Přihlas se
403 Neplatný token
422 Chybí nadpis
303 /clanky
```

?? Proč server ukazuje jen do složky `public/`?
* Ostatní soubory pak z internetu nejdou otevřít
- Kvůli rychlosti
- PHP jinde neběží
= Mimo ni jsou nastavení, šablony i databáze.

?? Proč nemazat článek odkazem přes GET?
- GET neumí parametry
* Odkaz může otevřít robot nebo předběžné načítání
- Je to pomalé
= Změny patří pod POST a s CSRF tokenem.

?? K čemu je slug?
- K šifrování
* K čitelné adrese článku
- K řazení
= Musí být jedinečný, hlídá to databáze.
