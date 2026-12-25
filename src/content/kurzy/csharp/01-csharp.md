@ Základy jazyka

=== csharp-01-úvod-do-c 10

C# (čti „sí šárp“) je jazyk od Microsoftu. Píšou se v něm weby, programy pro Windows, mobilní aplikace i hry v Unity. Běží na platformě **.NET**, která funguje na Windows, Macu i Linuxu.

```csharp
Console.WriteLine("Ahoj, světe!");
```
```vystup
Ahoj, světe!
```

To je celý program. `Console.WriteLine` vypíše text a přejde na nový řádek, `Console.Write` nepřejde. Příkaz končí středníkem.

## Projekt

Nainstaluj **.NET SDK** z dotnet.microsoft.com a v terminálu zadej:

```bash nespoustet
dotnet new console -o Pozdrav
cd Pozdrav
dotnet run
```

Vzniknou dva soubory: `Program.cs` s kódem a `Pozdrav.csproj` s nastavením. Od .NET 10 spustíš i samotný soubor: `dotnet run Program.cs`. Píše se nejlépe ve Visual Studiu nebo ve VS Code s rozšířením C# Dev Kit.

## Starší podoba

V mnoha návodech uvidíš obal navíc. Dělá totéž:

```csharp
using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Ahoj ze třídy Program");
    }
}
```
```vystup
Ahoj ze třídy Program
```

Moderní C# ho za tebe doplní. `using` zpřístupní knihovnu, ty nejběžnější jsou dostupné rovnou.

## Komentáře a vkládání hodnot

```csharp
// jeden řádek
/* víc
   řádků */
int rok = 2027;
Console.WriteLine($"Rok {rok}, příští bude {rok + 1}");
```
```vystup
Rok 2027, příští bude 2028
```

Dolar před uvozovkami dovolí vložit do textu výraz ve složených závorkách.

!! První program

Vypiš tři řádky: `Učím se C#`, `6 * 7 = 42` (výsledek spočítej) a `Hotovo`.

? `Console.WriteLine($"6 * 7 = {6 * 7}");`

```start
Console.WriteLine("Učím se C#");
```
```reseni
Console.WriteLine("Učím se C#");
Console.WriteLine($"6 * 7 = {6 * 7}");
Console.WriteLine("Hotovo");
```
```vystup
Učím se C#
6 * 7 = 42
Hotovo
```

!![fill:bash] Nový projekt

Napiš příkaz, který vytvoří konzolový projekt ve složce `Hra`.

? `dotnet new typ -o složka`

```reseni
dotnet new console -o Hra
```
```prijmi
/dotnet new console (-o|--output|-n|--name) Hra/
```

?? Co je .NET?
* Platforma, na které programy v C# běží
- Editor
- Webová stránka
= SDK k ní přidává překladač a nástroje.

?? K čemu je dolar před uvozovkami?
- K zápisu ceny
* Dovolí vložit do textu hodnoty ve složených závorkách
- Označí proměnnou
= Říká se tomu interpolace.

?? Co udělá `dotnet run`?
- Vytvoří projekt
* Přeloží a spustí program
- Nainstaluje .NET
= Projekt vytvoří `dotnet new`.

=== csharp-02-proměnné-a-typy 12

```csharp
int vek = 16;
string jmeno = "Eva";
bool aktivni = true;
char znamka = 'A';
decimal cena = 50m;
var mesto = "Brno";
Console.WriteLine($"{jmeno} {vek} {aktivni} {znamka} {cena} {mesto}");
```
```vystup
Eva 16 True A 50 Brno
```

- `int` celé číslo, `long` větší
- `double` desetinné, `decimal` **přesné** desetinné na peníze, na konci `m`
- `string` text ve dvojitých, `char` znak v jednoduchých uvozovkách
- `bool` je `true` nebo `false`
- `var` typ odvodí z hodnoty, později se už nezmění
- `const` hodnotu zafixuje

```csharp
Console.WriteLine(0.1 + 0.2 == 0.3);
Console.WriteLine(0.1m + 0.2m == 0.3m);
```
```vystup
False
True
```

`double` počítá ve dvojkové soustavě a drobně se plete. Peníze proto patří do `decimal`.

> Desetinná čísla se vypisují podle nastavení počítače, u nás tedy s čárkou.

## Převody

```csharp
int cislo = int.Parse("42");
bool jde = int.TryParse("abc", out int vysledek);
Console.WriteLine($"{cislo + 1} {jde} {vysledek} {(int)9.99} {42.ToString().Length}");
```
```vystup
43 False 0 9 2
```

`Parse` při neplatném textu skončí chybou, `TryParse` vrátí `false`. Převod `(int)` desetinnou část uřízne.

## Nullable

Běžná proměnná nesmí být prázdná. Otazník to povolí:

```csharp
int? body = null;
string? prezdivka = null;
Console.WriteLine(body ?? 0);
Console.WriteLine(prezdivka?.Length ?? -1);
prezdivka ??= "host";
Console.WriteLine(prezdivka);
```
```vystup
0
-1
host
```

- `a ?? b` když je `a` null, použij `b`
- `a?.Length` když je `a` null, vrať null a nespadni
- `a ??= b` doplň hodnotu, jen když chybí

>! Volání na `null` skončí chybou `NullReferenceException`. Překladač tě na nebezpečná místa upozorní, varování neignoruj.

!! Účtenka

Doplň proměnné: název `Káva`, cena 45 (`decimal`), kusů 3. Vypiš `Káva: 3 ks za 135 Kč`.

? Výsledek spočítej uvnitř textu: `{cena * kusu}`.

```start
string nazev = "Káva";
```
```reseni
string nazev = "Káva";
decimal cena = 45m;
int kusu = 3;
Console.WriteLine($"{nazev}: {kusu} ks za {cena * kusu} Kč");
```
```vystup
Káva: 3 ks za 135 Kč
```

!! Bezpečné čtení

Pro texty `"15"` a `"abc"` vypiš dvojnásobek čísla, nebo `není číslo`.

? `if (int.TryParse(text, out int n))`

```start
foreach (string text in new[] { "15", "abc" })
{
    Console.WriteLine(int.Parse(text) * 2);
}
```
```reseni
foreach (string text in new[] { "15", "abc" })
{
    if (int.TryParse(text, out int n))
    {
        Console.WriteLine(n * 2);
    }
    else
    {
        Console.WriteLine("není číslo");
    }
}
```
```vystup
30
není číslo
```

?? Který typ se hodí na peníze?
- `double`
* `decimal`
- `float`
= Počítá přesně v desítkové soustavě.

?? Co vrátí `jmeno?.Length`, když je `jmeno` null?
* `null`
- 0
- Skončí chybou
= Otazník další volání přeskočí.

?? Čím se liší `Parse` a `TryParse`?
- Ničím
* `TryParse` při neplatném textu nespadne, vrátí `false`
- `Parse` je jen pro texty
= Na vstup od uživatele používej `TryParse`.

=== csharp-03-operátory-a-podmínky 12

```csharp
Console.WriteLine($"{7 / 2} {7 % 2} {7 / 2.0 > 3} {Math.Pow(2, 10)} {Math.Max(3, 8)}");
int x = 5;
x += 3;
x++;
Console.WriteLine(x);
```
```vystup
3 1 True 1024 8
9
```

>! Dělení dvou celých čísel je celé: `7 / 2` je 3. Pro přesný výsledek musí být jedno desetinné.

## if

```csharp
int body = 76;
if (body >= 90)
{
    Console.WriteLine("výborně");
}
else if (body >= 60)
{
    Console.WriteLine("prošel");
}
else
{
    Console.WriteLine("neprošel");
}
Console.WriteLine(body % 2 == 0 ? "sudé" : "liché");
```
```vystup
prošel
sudé
```

`&&` a zároveň, `||` nebo, `!` opak. Texty se na rozdíl od Javy porovnávají normálně přes `==`.

## switch jako výraz

```csharp
int vek = 70;
string cena = vek switch
{
    < 6 => "zdarma",
    < 18 => "80 Kč",
    >= 65 => "60 Kč",
    _ => "120 Kč",
};
Console.WriteLine(cena);

string den = "sobota";
Console.WriteLine(den switch
{
    "sobota" or "neděle" => "víkend",
    _ => "pracovní den",
});
```
```vystup
60 Kč
víkend
```

Vzory se zkoušejí shora, podtržítko znamená „cokoli jiného“.

## Klasický switch

```csharp
switch (3)
{
    case 1:
        Console.WriteLine("jedna");
        break;
    case 2:
    case 3:
        Console.WriteLine("dva nebo tři");
        break;
    default:
        Console.WriteLine("jiné");
        break;
}
```
```vystup
dva nebo tři
```

`break` je tu povinný.

## Vzory v podmínce

```csharp
object vec = "ahoj";
if (vec is string s && s.Length > 3)
{
    Console.WriteLine($"text dlouhý {s.Length}");
}
int teplota = 22;
Console.WriteLine(teplota is > 18 and < 26);
```
```vystup
text dlouhý 4
True
```

!! Známka z bodů

Pro body 95, 80, 61 a 30 vypiš známku pomocí výrazu `switch`: od 90 `1`, od 75 `2`, od 60 `3`, jinak `5`.

? `body switch { >= 90 => 1, >= 75 => 2, … }`

```start
foreach (int body in new[] { 95, 80, 61, 30 })
{
    Console.WriteLine(body);
}
```
```reseni
foreach (int body in new[] { 95, 80, 61, 30 })
{
    int znamka = body switch
    {
        >= 90 => 1,
        >= 75 => 2,
        >= 60 => 3,
        _ => 5,
    };
    Console.WriteLine(znamka);
}
```
```vystup
1
2
3
5
```

!! Přestupný rok

Pro roky 2024, 2027, 1900 a 2000 vypiš `rok: ano` nebo `rok: ne`. Přestupný je dělitelný 4, ale ne 100, ledaže je dělitelný 400.

? `rok % 4 == 0 && rok % 100 != 0 || rok % 400 == 0`

```start
foreach (int rok in new[] { 2024, 2027, 1900, 2000 })
{
    Console.WriteLine($"{rok}: ne");
}
```
```reseni
foreach (int rok in new[] { 2024, 2027, 1900, 2000 })
{
    bool prestupny = rok % 4 == 0 && rok % 100 != 0 || rok % 400 == 0;
    Console.WriteLine($"{rok}: {(prestupny ? "ano" : "ne")}");
}
```
```vystup
2024: ano
2027: ne
1900: ne
2000: ano
```

?? Kolik je `9 / 2`?
- 4,5
* 4
- 5
= Obě čísla jsou celá.

?? Co znamená `_` ve výrazu `switch`?
* Všechny ostatní případy
- Prázdný text
- Chybu
= Bez něj by neošetřená hodnota skončila výjimkou.

?? Co dělá `vec is string s`?
- Převede cokoli na text
* Ověří typ a uloží hodnotu do `s`
- Porovná dva texty
= Proměnná `s` je použitelná tam, kde test uspěl.

=== csharp-04-smyčky 11

```csharp
for (int i = 1; i <= 3; i++)
{
    Console.Write($"{i} ");
}
Console.WriteLine();

int n = 100;
while (n > 10)
{
    n /= 2;
}
Console.WriteLine(n);

int pokus = 0;
do
{
    pokus++;
} while (pokus < 3);
Console.WriteLine(pokus);

foreach (string jmeno in new[] { "Eva", "Jan" })
{
    Console.Write(jmeno + " ");
}
```
```vystup
1 2 3 
6
3
Eva Jan
```

- `for` když znáš počet opakování
- `while` dokud platí podmínka
- `do … while` aspoň jednou
- `foreach` pro každý prvek kolekce

## break a continue

```csharp
for (int i = 1; i <= 10; i++)
{
    if (i % 2 == 0) continue;
    if (i > 7) break;
    Console.Write($"{i} ");
}
```
```vystup
1 3 5 7
```

`continue` přejde na další kolo, `break` smyčku ukončí (jen tu nejbližší).

## Čtení ve smyčce

`Console.ReadLine()` vrátí řádek od uživatele, nebo `null` na konci vstupu:

```csharp vstup=5|x|7|konec
int soucet = 0;
while (Console.ReadLine() is string radek && radek != "konec")
{
    if (int.TryParse(radek, out int cislo))
    {
        soucet += cislo;
    }
    else
    {
        Console.WriteLine($"přeskakuji {radek}");
    }
}
Console.WriteLine(soucet);
```
```vystup
přeskakuji x
12
```

>! Uvnitř `foreach` nesmíš kolekci měnit. Prvky odebírej přes `RemoveAll`, nebo jdi odzadu běžným `for`.

!! Prvočísla

Vypiš na jeden řádek všechna prvočísla do 30, oddělená mezerou.

? Pro každé číslo zkus dělitele od 2, dokud `d * d <= n`. Najdeš-li ho, `break`.

```start
var prvocisla = new List<int>();
for (int n = 2; n <= 30; n++)
{
}
Console.WriteLine(string.Join(" ", prvocisla));
```
```reseni
var prvocisla = new List<int>();
for (int n = 2; n <= 30; n++)
{
    bool prvocislo = true;
    for (int d = 2; d * d <= n; d++)
    {
        if (n % d == 0)
        {
            prvocislo = false;
            break;
        }
    }
    if (prvocislo) prvocisla.Add(n);
}
Console.WriteLine(string.Join(" ", prvocisla));
```
```vystup
2 3 5 7 11 13 17 19 23 29
```

!! Spoření

Máš 1000 Kč a každý rok přibude 10 % (celé koruny, zbytek se uřízne). Zjisti, za kolik let budeš mít aspoň 2000, a vypiš `N let, X Kč`.

? `while (kc < 2000) { kc += kc / 10; roky++; }`

```start
int kc = 1000;
int roky = 0;
Console.WriteLine($"{roky} let, {kc} Kč");
```
```reseni
int kc = 1000;
int roky = 0;
while (kc < 2000)
{
    kc += kc / 10;
    roky++;
}
Console.WriteLine($"{roky} let, {kc} Kč");
```
```vystup
8 let, 2142 Kč
```

?? Která smyčka projde kolekci bez počítání indexu?
- `for`
* `foreach`
- `do`
= Prvek máš rovnou v proměnné.

?? Co udělá `break` ve vnitřní smyčce?
* Ukončí jen ji
- Ukončí obě
- Ukončí program
= Vnější pokračuje.

?? Co vrátí `Console.ReadLine()` na konci vstupu?
- Prázdný text
* `null`
- Chybu
= Proto má typ `string?`.

=== csharp-05-pole-a-kolekce 13

```csharp
int[] znamky = { 2, 1, 3 };
znamky[0] = 1;
Console.WriteLine($"{znamky.Length} {znamky[0]} {znamky[^1]}");
Array.Sort(znamky);
Console.WriteLine(string.Join(", ", znamky));
Console.WriteLine(string.Join(", ", znamky[1..]));
```
```vystup
3 1 3
1, 1, 3
1, 3
```

Pole má pevnou délku a čísluje se od nuly. `[^1]` je poslední prvek, `[1..]` vše od druhého.

## List

Seznam, který roste:

```csharp
List<string> ukoly = ["nákup", "úklid"];
ukoly.Add("běh");
ukoly.Insert(0, "snídaně");
ukoly.Remove("nákup");
Console.WriteLine($"{ukoly.Count}: {string.Join(", ", ukoly)}");
Console.WriteLine($"{ukoly.Contains("běh")} {ukoly.IndexOf("úklid")}");
```
```vystup
3: snídaně, úklid, běh
True 1
```

Pole má `Length`, kolekce mají `Count`.

>! `Console.WriteLine(ukoly)` vypíše jen název typu. Prvky spoj přes `string.Join`.

## Dictionary

Slovník: ke klíči najde hodnotu.

```csharp
var sklad = new Dictionary<string, int>
{
    ["pero"] = 10,
    ["sešit"] = 4,
};
sklad["pero"] += 2;
sklad["guma"] = 1;
Console.WriteLine(sklad["pero"]);
Console.WriteLine(sklad.TryGetValue("křída", out int kusu) ? kusu : "není");
foreach (var (nazev, pocet) in sklad)
{
    Console.Write($"{nazev}={pocet} ");
}
```
```vystup
12
není
pero=12 sešit=4 guma=1
```

Čtení chybějícího klíče přes `[]` skončí `KeyNotFoundException`. Použij `TryGetValue` nebo `GetValueOrDefault`.

## HashSet a první LINQ

`HashSet<T>` drží každou hodnotu jen jednou. **LINQ** přidá všem kolekcím užitečné metody:

```csharp
int[] cisla = [5, 2, 8, 2];
Console.WriteLine($"{cisla.Sum()} {cisla.Max()} {cisla.Distinct().Count()}");
Console.WriteLine(string.Join(" ", cisla.Where(c => c > 2)));
Console.WriteLine(new HashSet<int>(cisla).Count);
```
```vystup
17 8 3
5 8
3
```

!! Počet slov

Spočítej výskyty slov ve větě a vypiš je podle abecedy jako `slovo: počet`.

? `pocty[slovo] = pocty.GetValueOrDefault(slovo) + 1;` a procházej `pocty.OrderBy(p => p.Key)`.

```start
string veta = "pes a kocka a pes";
var pocty = new Dictionary<string, int>();
```
```reseni
string veta = "pes a kocka a pes";
var pocty = new Dictionary<string, int>();
foreach (string slovo in veta.Split(' '))
{
    pocty[slovo] = pocty.GetValueOrDefault(slovo) + 1;
}
foreach (var p in pocty.OrderBy(p => p.Key))
{
    Console.WriteLine($"{p.Key}: {p.Value}");
}
```
```vystup
a: 2
kocka: 1
pes: 2
```

!! Úprava seznamu

Ze seznamu odeber všechna záporná čísla, na konec přidej 100, seřaď ho sestupně a vypiš oddělený čárkou a mezerou.

? `RemoveAll(c => c < 0)`, `Add`, `Sort`, `Reverse`.

```start
List<int> cisla = [5, -3, 12, -8, 7];
Console.WriteLine(string.Join(", ", cisla));
```
```reseni
List<int> cisla = [5, -3, 12, -8, 7];
cisla.RemoveAll(c => c < 0);
cisla.Add(100);
cisla.Sort();
cisla.Reverse();
Console.WriteLine(string.Join(", ", cisla));
```
```vystup
100, 12, 7, 5
```

?? Co je `pole[^1]`?
- První prvek
* Poslední prvek
- Chyba
= Stříška počítá od konce.

?? Jak bezpečně přečteš hodnotu ze slovníku?
- `slovnik[klic]`
* `slovnik.TryGetValue(klic, out var h)`
- `slovnik.Read(klic)`
= Hranaté závorky u chybějícího klíče vyhodí výjimku.

?? Jak zjistíš počet prvků v `List`?
- `Length`
* `Count`
- `Size`
= `Length` mají pole a texty.

=== csharp-06-metody-a-scope 13

```csharp
int Secti(int a, int b)
{
    return a + b;
}
int NaDruhou(int x) => x * x;
void Pozdrav(string jmeno, string osloveni = "Ahoj")
{
    Console.WriteLine($"{osloveni}, {jmeno}!");
}

Console.WriteLine(Secti(2, 3) + NaDruhou(4));
Pozdrav("Evo");
Pozdrav(osloveni: "Dobrý den", jmeno: "Jane");
```
```vystup
21
Ahoj, Evo!
Dobrý den, Jane!
```

- před jménem je typ výsledku, `void` znamená žádný
- krátkou metodu zapíšeš šipkou `=>`
- parametr může mít výchozí hodnotu
- argumenty jde předat jménem

Názvy metod začínají v C# velkým písmenem.

## Přetěžování

Stejné jméno, jiné parametry. Funguje uvnitř třídy:

```csharp
Console.WriteLine(Popis.Vytvor(5));
Console.WriteLine(Popis.Vytvor("pes"));
Console.WriteLine(Popis.Vytvor(2, 3));

static class Popis
{
    public static string Vytvor(int x) => $"číslo {x}";
    public static string Vytvor(string s) => $"text {s}";
    public static string Vytvor(int a, int b) => $"dvojice {a} a {b}";
}
```
```vystup
číslo 5
text pes
dvojice 2 a 3
```

Třídy se v souboru píšou až **za** hlavní program.

## Platnost proměnných

Proměnná existuje jen ve složených závorkách, kde vznikla. Proměnná z `for` proto za smyčkou neplatí.

## ref a out

Čísla se předávají jako kopie, změna uvnitř metody se ven nedostane. `ref` předá samotnou proměnnou, `out` slouží k vrácení další hodnoty:

```csharp
void Zdvojnasob(int x) => x *= 2;
void ZdvojnasobRef(ref int x) => x *= 2;
bool Vydel(int a, int b, out int vysledek)
{
    vysledek = b == 0 ? 0 : a / b;
    return b != 0;
}

int n = 5;
Zdvojnasob(n);
Console.Write(n + " ");
ZdvojnasobRef(ref n);
Console.WriteLine(n);
Console.WriteLine($"{Vydel(10, 3, out int v)} {v}");
```
```vystup
5 10
True 3
```

## Víc hodnot najednou

Přehlednější než `out` bývá **tuple**:

```csharp
(int min, int max) Rozsah(int[] c) => (c.Min(), c.Max());
var (min, max) = Rozsah([4, 9, 1]);
Console.WriteLine($"{min} až {max}");
```
```vystup
1 až 9
```

!! Statistika

Napiš metodu `Statistika(int[] cisla)`, která vrátí trojici `(int soucet, int nejvetsi, int sudych)`. Vypiš hodnoty oddělené mezerou.

? `return (cisla.Sum(), cisla.Max(), cisla.Count(c => c % 2 == 0));`

```start
var (soucet, nejvetsi, sudych) = Statistika([4, 7, 10, 3]);
Console.WriteLine($"{soucet} {nejvetsi} {sudych}");
```
```reseni
(int soucet, int nejvetsi, int sudych) Statistika(int[] cisla)
{
    return (cisla.Sum(), cisla.Max(), cisla.Count(c => c % 2 == 0));
}

var (soucet, nejvetsi, sudych) = Statistika([4, 7, 10, 3]);
Console.WriteLine($"{soucet} {nejvetsi} {sudych}");
```
```vystup
24 10 2
```

!! Prohození

Napiš metodu `Prohod`, která pomocí `ref` vymění obsah dvou proměnných.

? Uvnitř stačí `(a, b) = (b, a);`

```start
int x = 1, y = 2;
Console.WriteLine($"{x} {y}");
```
```reseni
void Prohod(ref int a, ref int b)
{
    (a, b) = (b, a);
}

int x = 1, y = 2;
Prohod(ref x, ref y);
Console.WriteLine($"{x} {y}");
```
```vystup
2 1
```

?? Změní metoda `void M(int x) => x = 5;` proměnnou volajícího?
- Ano
* Ne, dostane kopii
- Jen v cyklu
= Musela by mít parametr `ref int x`.

?? Co je přetěžování?
* Víc metod stejného jména s různými parametry
- Příliš dlouhá metoda
- Volání metody ve smyčce
= Překladač vybere podle argumentů.

?? Co znamená `void`?
- Metoda vrací null
* Metoda nic nevrací
- Metoda je prázdná
= Výsledek takové metody nejde uložit.

@ Objekty

=== csharp-07-třídy-a-objekty 14

```csharp
var ucet = new Ucet("Eva", 100);
ucet.Vloz(50);
Console.WriteLine($"{ucet.Majitel}: {ucet.Zustatek} Kč");

class Ucet
{
    public string Majitel { get; }
    public int Zustatek { get; private set; }

    public Ucet(string majitel, int pocatek)
    {
        Majitel = majitel;
        Zustatek = pocatek;
    }

    public void Vloz(int kc)
    {
        if (kc <= 0)
        {
            throw new ArgumentException("Vklad musí být kladný");
        }
        Zustatek += kc;
    }
}
```
```vystup
Eva: 150 Kč
```

## Vlastnosti

`{ get; set; }` je **vlastnost** (property): zvenku vypadá jako proměnná, ale určíš, kdo ji smí číst a měnit.

- `{ get; }` nastaví ji jen konstruktor
- `{ get; private set; }` číst smí každý, měnit jen třída
- `{ get; init; }` nastaví se jen při vytvoření

Vlastnost může mít i pravidlo nebo se počítat:

```csharp
var o = new Obdelnik { Sirka = 3, Vyska = 4 };
Console.WriteLine($"{o.Obsah} {o.JeCtverec}");
o.Sirka = -5;
Console.WriteLine(o.Sirka);

class Obdelnik
{
    private int _sirka;

    public int Sirka
    {
        get => _sirka;
        set => _sirka = Math.Max(0, value);
    }
    public int Vyska { get; set; }
    public int Obsah => Sirka * Vyska;
    public bool JeCtverec => Sirka == Vyska;
}
```
```vystup
12 False
0
```

Soukromá proměnná `_sirka` je **pole** (field). `value` je nová hodnota.

## Krátký konstruktor

Parametry jde zapsat rovnou za jméno třídy. A co patří třídě, ne objektu, je `static`:

```csharp
Console.WriteLine(new Hrac("Eva").Predstav());
Console.WriteLine(new Hrac("Jan").Predstav());
Console.WriteLine(Hrac.Pocet);

class Hrac(string jmeno)
{
    public static int Pocet { get; private set; }
    private readonly int _cislo = ++Pocet;

    public string Predstav() => $"#{_cislo} {jmeno}";
}
```
```vystup
#1 Eva
#2 Jan
2
```

## record

Třída na data. Porovnává se podle obsahu a umí vytvořit upravenou kopii:

```csharp
var a = new Bod(1, 2);
var b = a with { Y = 5 };
Console.WriteLine($"{a} {b} {a == new Bod(1, 2)}");

record Bod(int X, int Y);
```
```vystup
Bod { X = 1, Y = 2 } Bod { X = 1, Y = 5 } True
```

!! Teploměr

Napiš třídu `Teplomer` s vlastností `Misto` (jen pro čtení), metodou `Zapis(int c)` a počítanou vlastností `Maximum` (`int?`, bez měření `null`).

? `public int? Maximum => _mereni.Count > 0 ? _mereni.Max() : null;`

```start
var t = new Teplomer("Brno");
Console.WriteLine(t.Maximum is null);
t.Zapis(-5);
t.Zapis(3);
Console.WriteLine($"{t.Misto}: {t.Maximum}");

class Teplomer
{
}
```
```reseni
var t = new Teplomer("Brno");
Console.WriteLine(t.Maximum is null);
t.Zapis(-5);
t.Zapis(3);
Console.WriteLine($"{t.Misto}: {t.Maximum}");

class Teplomer
{
    private readonly List<int> _mereni = [];

    public string Misto { get; }
    public int? Maximum => _mereni.Count > 0 ? _mereni.Max() : null;

    public Teplomer(string misto)
    {
        Misto = misto;
    }

    public void Zapis(int c) => _mereni.Add(c);
}
```
```vystup
True
Brno: 3
```

!! Produkt se slevou

Vytvoř `record Produkt(string Nazev, int Cena)` s metodou `SeSlevou(int procent)`, která vrátí **nový** produkt s nižší cenou.

? `return this with { Cena = … };`

```start
var p = new Produkt("Batoh", 800);
Console.WriteLine(p.SeSlevou(25));
Console.WriteLine(p);
```
```reseni
var p = new Produkt("Batoh", 800);
Console.WriteLine(p.SeSlevou(25));
Console.WriteLine(p);

record Produkt(string Nazev, int Cena)
{
    public Produkt SeSlevou(int procent) => this with { Cena = Cena * (100 - procent) / 100 };
}
```
```vystup
Produkt { Nazev = Batoh, Cena = 600 }
Produkt { Nazev = Batoh, Cena = 800 }
```

?? Co dovolí `{ get; private set; }`?
* Číst každému, měnit jen třídě
- Číst jen třídě
- Měnit každému
= Zvenku se hodnota změní jen přes metody třídy.

?? Čím se `record` liší od běžné třídy?
- Neumí metody
* Porovnává se podle obsahu
- Je rychlejší
= Dvě běžné třídy se stejnými daty jsou různé objekty.

?? Co je `public int Obsah => Sirka * Vyska;`?
- Pole
* Vlastnost, která se pokaždé spočítá
- Konstruktor
= Nic se neukládá, proto je vždy aktuální.

=== csharp-08-oop-dědičnost 12

```csharp
Zvire[] zvirata = [new Pes("Rek"), new Kocka("Mína"), new Zvire("Něco")];
foreach (Zvire z in zvirata)
{
    Console.WriteLine(z.Predstav());
}

class Zvire(string jmeno)
{
    protected string Jmeno { get; } = jmeno;

    public virtual string Zvuk() => "...";

    public string Predstav() => $"{Jmeno} dělá {Zvuk()}";
}

class Pes(string jmeno) : Zvire(jmeno)
{
    public override string Zvuk() => "haf";
}

class Kocka(string jmeno) : Zvire(jmeno)
{
    public override string Zvuk() => "mňau";
}
```
```vystup
Rek dělá haf
Mína dělá mňau
Něco dělá ...
```

- dvojtečka znamená „dědí z“
- `virtual` dovolí metodu přepsat, `override` ji přepíše
- `protected` je dostupné i potomkům

Smyčka netuší, o jaké zvíře jde. Každé si zavolá svou verzi, tomu se říká **polymorfismus**.

>! Bez `virtual` a `override` se metoda nepřepíše, jen zakryje, a volání přes typ rodiče spustí tu původní.

## base

Zavolá verzi rodiče, metodu i konstruktor:

```csharp
Console.WriteLine(new Vedouci("Eva", 40000, 5000).Plat());

class Zamestnanec
{
    protected readonly string Jmeno;
    private readonly int _zaklad;

    public Zamestnanec(string jmeno, int zaklad)
    {
        Jmeno = jmeno;
        _zaklad = zaklad;
    }

    public virtual int Plat() => _zaklad;
}

class Vedouci : Zamestnanec
{
    private readonly int _premie;

    public Vedouci(string jmeno, int zaklad, int premie) : base(jmeno, zaklad)
    {
        _premie = premie;
    }

    public override int Plat() => base.Plat() + _premie;
}
```
```vystup
45000
```

## abstract a sealed

- `abstract class` je nedokončený základ, nejde z ní vytvořit objekt. Její `abstract` metody musí potomek doplnit.
- `sealed class` zakáže další dědění.

Všechny třídy dědí z `object`, odtud mají `ToString()`. Přepsat ho můžeš taky.

> Dědičnost znamená „je druhem“. Když věc jinou jen **má**, ulož ji do vlastnosti.

!! Účty

Od `Ucet` odvoď `SporiciUcet` s úrokem v procentech. Metoda `Popis()` vrátí text rodiče doplněný o `, úrok 3 %`.

? `public override string Popis() => base.Popis() + $", úrok {_urok} %";`

```start
Ucet[] ucty = [new Ucet("Jan"), new SporiciUcet("Eva", 3)];
foreach (Ucet u in ucty) Console.WriteLine(u.Popis());

class Ucet(string majitel)
{
    public string Popis() => $"Účet: {majitel}";
}
```
```reseni
Ucet[] ucty = [new Ucet("Jan"), new SporiciUcet("Eva", 3)];
foreach (Ucet u in ucty) Console.WriteLine(u.Popis());

class Ucet(string majitel)
{
    public virtual string Popis() => $"Účet: {majitel}";
}

class SporiciUcet(string majitel, int urok) : Ucet(majitel)
{
    public override string Popis() => base.Popis() + $", úrok {urok} %";
}
```
```vystup
Účet: Jan
Účet: Eva, úrok 3 %
```

!! Doprava

Vytvoř abstraktní `Doprava` s vlastností `Nazev`, abstraktní metodou `int Cena(int kg)` a hotovou `Nabidka(int kg)` (`Pošta: 110 Kč`). Potomci: `Posta` 60 + 10 za kg, `Kuryr` (`Kurýr`) vždy 150.

? `abstract class Doprava(string nazev)` a `class Posta() : Doprava("Pošta")`.

```start
foreach (Doprava d in new Doprava[] { new Posta(), new Kuryr() })
{
    Console.WriteLine(d.Nabidka(5));
}
```
```reseni
foreach (Doprava d in new Doprava[] { new Posta(), new Kuryr() })
{
    Console.WriteLine(d.Nabidka(5));
}

abstract class Doprava(string nazev)
{
    public string Nazev { get; } = nazev;

    public abstract int Cena(int kg);

    public string Nabidka(int kg) => $"{Nazev}: {Cena(kg)} Kč";
}

class Posta() : Doprava("Pošta")
{
    public override int Cena(int kg) => 60 + 10 * kg;
}

class Kuryr() : Doprava("Kurýr")
{
    public override int Cena(int kg) => 150;
}
```
```vystup
Pošta: 110 Kč
Kurýr: 150 Kč
```

?? Co musí mít metoda rodiče, aby šla přepsat?
* `virtual` nebo `abstract`
- `static`
- `sealed`
= Potomek pak použije `override`.

?? Co udělá `base.Plat()`?
- Zavolá metodu potomka
* Zavolá verzi rodiče
- Vytvoří rodiče
= Na konstruktor rodiče slouží `: base(…)`.

?? Co zakáže `sealed`?
- Vytvořit objekt
* Dědit z třídy
- Číst vlastnosti
= Vytvořit objekt nejde z třídy `abstract`.

=== csharp-09-oop-interface 13

Interface je slib: „tohle umím“. Neříká jak.

```csharp
IOdesilatel[] kanaly = [new Email(), new Sms()];
foreach (var k in kanaly)
{
    Console.WriteLine(k.Posli("Objednávka odeslána"));
}

interface IOdesilatel
{
    string Posli(string text);
}

class Email : IOdesilatel
{
    public string Posli(string text) => $"E-mail: {text}";
}

class Sms : IOdesilatel
{
    public string Posli(string text) => $"SMS: {text[..10]}";
}
```
```vystup
E-mail: Objednávka odeslána
SMS: Objednávka
```

Názvy rozhraní začínají písmenem `I`. Třída jich může splnit víc: `class A : Rodic, IPrvni, IDruhy`.

## IEnumerable: jde projít přes foreach

Umí ho pole, seznamy i slovníky. Metoda ho může vracet sama a prvky vydávat postupně přes `yield return`:

```csharp
foreach (int n in Fibonacci().Take(8))
{
    Console.Write($"{n} ");
}

IEnumerable<int> Fibonacci()
{
    int a = 0, b = 1;
    while (true)
    {
        yield return a;
        (a, b) = (b, a + b);
    }
}
```
```vystup
0 1 1 2 3 5 8 13
```

Smyčka je nekonečná, a přesto program skončí. Další číslo se počítá, až když ho někdo chce.

## IDisposable: umí po sobě uklidit

Soubory a spojení se musí zavřít. `using` zavolá `Dispose` na konci bloku, i po chybě:

```csharp
Prace();
Console.WriteLine("po práci");

void Prace()
{
    using var s = new Soubor("data.txt");
    Console.WriteLine("pracuju");
}

class Soubor : IDisposable
{
    private readonly string _nazev;

    public Soubor(string nazev)
    {
        _nazev = nazev;
        Console.WriteLine($"otevírám {_nazev}");
    }

    public void Dispose() => Console.WriteLine($"zavírám {_nazev}");
}
```
```vystup
otevírám data.txt
pracuju
zavírám data.txt
po práci
```

## IComparable

Kdo ho splní, toho umí `Sort()` seřadit. Na jednorázové řazení stačí `OrderBy`.

> Piš parametry jako rozhraní (`IEnumerable<int>`), ne jako konkrétní `List<int>`. Metoda pak přijme cokoli, co jde projít.

!! Sudá čísla

Napiš metodu `Suda(IEnumerable<int> cisla)`, která přes `yield return` vydává jen sudá čísla. Zavolej ji na pole i na seznam.

? `foreach (int c in cisla) if (c % 2 == 0) yield return c;`

```start
Console.WriteLine(string.Join(" ", Suda(new[] { 1, 2, 3, 4 })));
Console.WriteLine(string.Join(" ", Suda(new List<int> { 10, 15, 20 })));
```
```reseni
Console.WriteLine(string.Join(" ", Suda(new[] { 1, 2, 3, 4 })));
Console.WriteLine(string.Join(" ", Suda(new List<int> { 10, 15, 20 })));

IEnumerable<int> Suda(IEnumerable<int> cisla)
{
    foreach (int c in cisla)
    {
        if (c % 2 == 0) yield return c;
    }
}
```
```vystup
2 4
10 20
```

!! Tvary

Vytvoř rozhraní `ITvar` s `int Obsah { get; }` a záznamy `Ctverec(int A)` a `Obdelnik(int A, int B)`, které ho splňují. Vypiš součet obsahů.

? `record Ctverec(int A) : ITvar { public int Obsah => A * A; }`

```start
ITvar[] tvary = [new Ctverec(3), new Obdelnik(2, 5)];
Console.WriteLine(tvary.Sum(t => t.Obsah));
```
```reseni
ITvar[] tvary = [new Ctverec(3), new Obdelnik(2, 5)];
Console.WriteLine(tvary.Sum(t => t.Obsah));

interface ITvar
{
    int Obsah { get; }
}

record Ctverec(int A) : ITvar
{
    public int Obsah => A * A;
}

record Obdelnik(int A, int B) : ITvar
{
    public int Obsah => A * B;
}
```
```vystup
19
```

?? K čemu je `using var s = …;`?
* Na konci bloku objekt sám uklidí
- Importuje knihovnu
- Vytvoří kopii
= Import vypadá jinak: `using System.Text;` na začátku souboru.

?? Co dělá `yield return`?
- Ukončí metodu
* Vydá jeden prvek a počká na další požadavek
- Vrátí celý seznam
= Proto smí být i nekonečné řady.

?? Kolik rozhraní může třída splnit?
- Jedno
* Libovolně mnoho
- Žádné, když má rodiče
= Rodičovská třída může být jen jedna.

@ Moderní C#

=== csharp-10-linq 15

**LINQ** jsou metody, které fungují na každé kolekci. Místo smyčky popíšeš, co chceš.

```csharp
int[] cisla = [5, 2, 8, 1, 9, 4];
var vysledek = cisla
    .Where(c => c % 2 == 0)
    .Select(c => c * 10)
    .OrderBy(c => c);
Console.WriteLine(string.Join(", ", vysledek));
```
```vystup
20, 40, 80
```

- `Where` vybere, `Select` změní
- `OrderBy`, `OrderByDescending`, `ThenBy` seřadí
- `Take(3)`, `Skip(3)`, `Distinct()`
- `Sum`, `Count`, `Max`, `Average` spočítají
- `Any(podm)` aspoň jeden, `All(podm)` všechny

Zápisu `c => c * 10` se říká **lambda**: vezmi `c` a vrať `c * 10`.

## Nad objekty

```csharp
List<Produkt> sklad =
[
    new("pero", "psaní", 45), new("tužka", "psaní", 15), new("batoh", "tašky", 890),
];
Console.WriteLine(sklad.First(p => p.Cena > 40).Nazev);
Console.WriteLine(sklad.FirstOrDefault(p => p.Cena > 5000)?.Nazev ?? "nic");
Console.WriteLine(sklad.MaxBy(p => p.Cena)!.Nazev);
Console.WriteLine($"{sklad.Any(p => p.Druh == "tašky")} {sklad.All(p => p.Cena > 20)}");

foreach (var skupina in sklad.GroupBy(p => p.Druh))
{
    Console.WriteLine($"{skupina.Key}: {skupina.Count()} ks, {skupina.Sum(p => p.Cena)} Kč");
}

record Produkt(string Nazev, string Druh, int Cena);
```
```vystup
pero
nic
batoh
True False
psaní: 2 ks, 60 Kč
tašky: 1 ks, 890 Kč
```

`First` u prázdného výsledku vyhodí výjimku, `FirstOrDefault` vrátí `null`.

## Vyhodnotí se až na konci

>! Dotaz se neprovede hned, ale při každém procházení znovu. Když výsledek potřebuješ víckrát, ulož ho přes `ToList()`.

```csharp
List<int> c = [1, 2, 3];
var velka = c.Where(x => x > 1);
var ulozena = velka.ToList();
c.Add(10);
Console.WriteLine($"{velka.Count()} {ulozena.Count}");
```
```vystup
3 2
```

## Druhý zápis

Vypadá skoro jako SQL a znamená totéž:

```csharp
int[] c = [5, 2, 8];
var q = from x in c
        where x > 3
        orderby x descending
        select x;
Console.WriteLine(string.Join(" ", q));
```
```vystup
8 5
```

Stejné metody používá Entity Framework a překládá je na SQL pro databázi.

!! Nejlepší žáci

Vypiš jména žáků s průměrem bodů aspoň 80, od nejlepšího, každé na řádek.

? `Where(z => z.Body.Average() >= 80)` a `OrderByDescending`.

```start
List<Zak> zaci =
[
    new("Eva", [90, 95]), new("Jan", [50, 70]), new("Iva", [80, 84]),
];

record Zak(string Jmeno, int[] Body);
```
```reseni
List<Zak> zaci =
[
    new("Eva", [90, 95]), new("Jan", [50, 70]), new("Iva", [80, 84]),
];
var nejlepsi = zaci
    .Where(z => z.Body.Average() >= 80)
    .OrderByDescending(z => z.Body.Average())
    .Select(z => z.Jmeno);
foreach (string jmeno in nejlepsi)
{
    Console.WriteLine(jmeno);
}

record Zak(string Jmeno, int[] Body);
```
```vystup
Eva
Iva
```

!! Útrata podle druhu

Seskup nákupy podle druhu a vypiš `druh: součet` od největší útraty.

? `GroupBy(n => n.Druh)`, `Select(g => new { g.Key, Soucet = g.Sum(n => n.Cena) })`

```start
Nakup[] nakupy = [new("jídlo", 120), new("kino", 200), new("jídlo", 95), new("doprava", 40)];

record Nakup(string Druh, int Cena);
```
```reseni
Nakup[] nakupy = [new("jídlo", 120), new("kino", 200), new("jídlo", 95), new("doprava", 40)];
var soucty = nakupy
    .GroupBy(n => n.Druh)
    .Select(g => new { g.Key, Soucet = g.Sum(n => n.Cena) })
    .OrderByDescending(s => s.Soucet);
foreach (var s in soucty)
{
    Console.WriteLine($"{s.Key}: {s.Soucet}");
}

record Nakup(string Druh, int Cena);
```
```vystup
jídlo: 215
kino: 200
doprava: 40
```

?? Co dělá `Select`?
- Vybere prvky podle podmínky
* Každý prvek změní na něco jiného
- Seřadí prvky
= Vybírá `Where`.

?? Kdy se provede `cisla.Where(…)`?
- Hned
* Až když výsledek někdo projde
- Při ukončení programu
= Hned ho provede `ToList()`.

?? Co vrátí `Any(p => p > 5)`?
* `true`, když podmínku splní aspoň jeden prvek
- První takový prvek
- Počet prvků
= Pro všechny prvky slouží `All`.

=== csharp-11-výjimky 12

```csharp
try
{
    int cislo = int.Parse("12a");
    Console.WriteLine(cislo);
}
catch (FormatException)
{
    Console.WriteLine("Tohle není číslo");
}
finally
{
    Console.WriteLine("proběhne vždy");
}
```
```vystup
Tohle není číslo
proběhne vždy
```

Bloků `catch` může být víc, od konkrétního k obecnému. Podmínku přidá `when`: `catch (HttpRequestException e) when (e.StatusCode == HttpStatusCode.NotFound)`.

Často potkáš `ArgumentException` (špatný parametr), `InvalidOperationException` (teď to nejde), `NullReferenceException` a `IndexOutOfRangeException`. Poslední dvě nezachytávej, oprav chybu.

## Vlastní výjimka

```csharp
try
{
    Zaplat(100, 250);
}
catch (NedostatekException e)
{
    Console.WriteLine($"{e.Message} / {e.Chybi}");
}

int Zaplat(int zustatek, int cena) =>
    cena <= zustatek ? zustatek - cena : throw new NedostatekException(cena - zustatek);

class NedostatekException(int chybi) : Exception($"Chybí {chybi} Kč")
{
    public int Chybi { get; } = chybi;
}
```
```vystup
Chybí 150 Kč / 150
```

## Kontrola parametrů

```csharp
try
{
    Pozdrav("");
}
catch (ArgumentException e)
{
    Console.WriteLine(e.ParamName);
}

void Pozdrav(string jmeno)
{
    ArgumentException.ThrowIfNullOrWhiteSpace(jmeno);
    Console.WriteLine($"Ahoj, {jmeno}");
}
```
```vystup
jmeno
```

## Předání dál

>! V bloku `catch` piš `throw;`, ne `throw e;`. Druhá podoba zahodí informaci, kde chyba vznikla.

Když výjimku balíš do vlastní, předej původní: `throw new NacteniException("…", e);`. Najdeš ji pak v `InnerException`.

Výjimky jsou na nečekané situace. Že uživatel napíše písmeno místo čísla, čekat máš, a tam patří `TryParse`.

!! Kontrola objednávky

Metoda `Objednej(int kusu, int skladem)` pro kusy menší než 1 vyhodí `ArgumentException("Neplatný počet")`, pro příliš mnoho `InvalidOperationException("Nedostatek zboží")`, jinak vrátí zbytek na skladě. Vypiš výsledek nebo zprávu pro počty 3, 0 a 50 při 10 kusech.

? `catch (Exception e) when (e is ArgumentException or InvalidOperationException)`

```start
foreach (int kusu in new[] { 3, 0, 50 })
{
    Console.WriteLine(Objednej(kusu, 10));
}

int Objednej(int kusu, int skladem) => skladem - kusu;
```
```reseni
foreach (int kusu in new[] { 3, 0, 50 })
{
    try
    {
        Console.WriteLine(Objednej(kusu, 10));
    }
    catch (Exception e) when (e is ArgumentException or InvalidOperationException)
    {
        Console.WriteLine(e.Message);
    }
}

int Objednej(int kusu, int skladem)
{
    if (kusu < 1) throw new ArgumentException("Neplatný počet");
    if (kusu > skladem) throw new InvalidOperationException("Nedostatek zboží");
    return skladem - kusu;
}
```
```vystup
7
Neplatný počet
Nedostatek zboží
```

!! Opakované pokusy

Napiš metodu `Opakuj(int pokusu, Func<int> akce)`. Akci zkusí nejvýš `pokusu`krát, po posledním neúspěchu výjimku pustí dál.

? `catch when (i < pokusu)` zachytí chybu jen tehdy, když ještě zbývá pokus.

```start
int volani = 0;
Console.WriteLine(Opakuj(3, () => ++volani < 3 ? throw new Exception("výpadek") : volani));
try
{
    Opakuj(2, () => throw new Exception("trvalý výpadek"));
}
catch (Exception e)
{
    Console.WriteLine(e.Message);
}

int Opakuj(int pokusu, Func<int> akce) => 0;
```
```reseni
int volani = 0;
Console.WriteLine(Opakuj(3, () => ++volani < 3 ? throw new Exception("výpadek") : volani));
try
{
    Opakuj(2, () => throw new Exception("trvalý výpadek"));
}
catch (Exception e)
{
    Console.WriteLine(e.Message);
}

int Opakuj(int pokusu, Func<int> akce)
{
    for (int i = 1; ; i++)
    {
        try
        {
            return akce();
        }
        catch when (i < pokusu)
        {
            Console.WriteLine($"pokus {i} selhal");
        }
    }
}
```
```vystup
pokus 1 selhal
pokus 2 selhal
3
pokus 1 selhal
trvalý výpadek
```

?? Jak v `catch` správně pošleš výjimku dál?
- `throw e;`
* `throw;`
- `return e;`
= Zachová se místo, kde chyba vznikla.

?? Kdy proběhne `finally`?
* Vždy
- Jen po chybě
- Jen bez chyby
= Na úklid objektů je pohodlnější `using`.

?? Co s neplatným číslem od uživatele?
- Zachytit `FormatException`
* Použít `int.TryParse`
- Nechat program spadnout
= Překlep není výjimečná situace.

=== csharp-12-asyncawait 14

Čekání na síť nebo soubor trvá. Bez `async` by program mezitím stál a okno by zamrzlo.

```csharp
Console.WriteLine("začátek");
string data = await StahniAsync("kurzy");
Console.WriteLine(data);

async Task<string> StahniAsync(string co)
{
    await Task.Delay(50); // tady by byl požadavek na server
    return $"staženo: {co}";
}
```
```vystup
začátek
staženo: kurzy
```

- `async` označí metodu, která umí čekat
- `await` počká na výsledek a vlákno mezitím uvolní jiné práci
- `Task<string>` je příslib textu, `Task` příslib bez hodnoty

Názvy takových metod končí na `Async`.

## Zároveň

```csharp
var hodiny = System.Diagnostics.Stopwatch.StartNew();
int[] v = await Task.WhenAll(PocitejAsync(1), PocitejAsync(2), PocitejAsync(3));
Console.WriteLine(string.Join(" ", v));
Console.WriteLine(hodiny.ElapsedMilliseconds < 550 ? "běželo zároveň" : "běželo po sobě");

async Task<int> PocitejAsync(int n)
{
    await Task.Delay(200);
    return n * n;
}
```
```vystup
1 4 9
běželo zároveň
```

Tři čekání po 200 ms trvala dohromady jen asi 200 ms. Tři `await` pod sebou by trvala 600.

>! Nepoužívej `.Result` ani `.Wait()`. Umí program zaseknout. A `async void` patří jen k obsluze událostí, výjimku z něj nezachytíš.

## Zrušení

Uživatel zavřel okno, už nemá smysl pokračovat. `CancellationToken` tu zprávu předá:

```csharp
using var zdroj = new CancellationTokenSource(TimeSpan.FromMilliseconds(100));
try
{
    await DlouhaPraceAsync(zdroj.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("zrušeno po časovém limitu");
}

async Task DlouhaPraceAsync(CancellationToken token)
{
    for (int i = 0; i < 100; i++)
    {
        await Task.Delay(50, token);
    }
    Console.WriteLine("dokončeno");
}
```
```vystup
zrušeno po časovém limitu
```

## Skutečné stahování

```csharp nespoustet
using var klient = new HttpClient();
string html = await klient.GetStringAsync("https://example.com");
string text = await File.ReadAllTextAsync("data.txt");
```

`HttpClient` vytvoř jednou a používej opakovaně.

!! Souběžné načtení

Metoda `CenaAsync` vrací cenu zboží po krátkém čekání. Načti ceny všech tří věcí **zároveň** a vypiš jejich součet.

? `await Task.WhenAll(zbozi.Select(CenaAsync))` vrátí pole cen.

```start
string[] zbozi = ["pero", "sešit", "batoh"];
int celkem = 0;
Console.WriteLine(celkem);

async Task<int> CenaAsync(string nazev)
{
    await Task.Delay(50);
    return nazev.Length * 10;
}
```
```reseni
string[] zbozi = ["pero", "sešit", "batoh"];
int[] ceny = await Task.WhenAll(zbozi.Select(CenaAsync));
Console.WriteLine(ceny.Sum());

async Task<int> CenaAsync(string nazev)
{
    await Task.Delay(50);
    return nazev.Length * 10;
}
```
```vystup
140
```

!! Časový limit

Napiš `SLimitemAsync(Task<string> prace, int ms)`: když práce nestihne skončit včas, vrátí `vypršel čas`, jinak její výsledek.

? `await Task.WhenAny(prace, Task.Delay(ms))` vrátí tu úlohu, která skončila první.

```start
Console.WriteLine(await SLimitemAsync(PraceAsync(10), 500));
Console.WriteLine(await SLimitemAsync(PraceAsync(2000), 100));

async Task<string> PraceAsync(int ms)
{
    await Task.Delay(ms);
    return "hotovo";
}

async Task<string> SLimitemAsync(Task<string> prace, int ms)
{
    return await prace;
}
```
```reseni
Console.WriteLine(await SLimitemAsync(PraceAsync(10), 500));
Console.WriteLine(await SLimitemAsync(PraceAsync(2000), 100));

async Task<string> PraceAsync(int ms)
{
    await Task.Delay(ms);
    return "hotovo";
}

async Task<string> SLimitemAsync(Task<string> prace, int ms)
{
    Task prvni = await Task.WhenAny(prace, Task.Delay(ms));
    return prvni == prace ? await prace : "vypršel čas";
}
```
```vystup
hotovo
vypršel čas
```

?? Co dělá `await`?
- Zastaví celý program
* Počká na výsledek a vlákno zatím uvolní
- Spustí nové vlákno
= Proto okno aplikace během stahování nezamrzne.

?? Jak spustíš tři úlohy zároveň?
- Třemi `await` pod sebou
* `await Task.WhenAll(a, b, c)`
- `Task.Run` ve smyčce s `Wait`
= Tři `await` pod sebou běží po sobě, pokud se úlohy předtím nespustily.

?? K čemu je `CancellationToken`?
* Předá zprávu, že práce už není potřeba
- Šifruje data
- Měří čas
= Metoda ho musí přijmout a předávat dál.

@ Web

=== csharp-13-aspnet-core-základy 15

**ASP.NET Core** je framework pro weby a API. Nový projekt: `dotnet new web -o Api`.

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Logging.ClearProviders();
var app = builder.Build();
app.Urls.Add("http://127.0.0.1:5101");

app.MapGet("/", () => "Ahoj z API");
app.MapGet("/kurzy/{id:int}", (int id) => new { Id = id, Nazev = "C#" });
app.MapGet("/hledat", (string? q) => $"hledám {q ?? "vše"}");

await app.StartAsync(); // v běžném projektu: app.Run();

var klient = new HttpClient { BaseAddress = new Uri("http://127.0.0.1:5101") };
Console.WriteLine(await klient.GetStringAsync("/"));
Console.WriteLine(await klient.GetStringAsync("/kurzy/7"));
Console.WriteLine(await klient.GetStringAsync("/hledat?q=linq"));
```
```vystup
Ahoj z API
{"id":7,"nazev":"C#"}
hledám linq
```

Ukázka si sama posílá požadavky, abys viděl odpovědi. Hodnoty z adresy i z otazníkové části přijdou jako parametry a objekty se převedou na JSON.

## Controllery

Ve větších projektech se adresy seskupují do tříd:

```csharp nespoustet
[ApiController]
[Route("api/[controller]")]
public class KurzyController(IKurzyService kurzy) : ControllerBase
{
    [HttpGet]
    public IEnumerable<Kurz> Vsechny() => kurzy.Vsechny();

    [HttpGet("{id:int}")]
    public ActionResult<Kurz> Jeden(int id) =>
        kurzy.Najdi(id) is { } k ? k : NotFound();

    [HttpPost]
    public ActionResult<Kurz> Vytvor(NovyKurz vstup)
    {
        Kurz k = kurzy.Vytvor(vstup);
        return CreatedAtAction(nameof(Jeden), new { id = k.Id }, k);
    }
}
```

`[controller]` se nahradí jménem třídy bez přípony, tedy `/api/kurzy`. V `Program.cs` je zapneš přes `builder.Services.AddControllers()` a `app.MapControllers()`.

## Dependency injection

Controller si službu nevytváří, jen ji žádá v konstruktoru. Framework ji dodá. V testech pak podstrčíš jinou.

```csharp
var sluzby = new ServiceCollection();
sluzby.AddSingleton<IHodiny, PevneHodiny>();
sluzby.AddTransient<Pozdrav>();

using var kontejner = sluzby.BuildServiceProvider();
Console.WriteLine(kontejner.GetRequiredService<Pozdrav>().Text());

interface IHodiny { int Hodina { get; } }
class PevneHodiny : IHodiny { public int Hodina => 8; }
class Pozdrav(IHodiny hodiny)
{
    public string Text() => hodiny.Hodina < 12 ? "Dobré ráno" : "Dobrý den";
}
// WebApplication tenhle kontejner nabízí jako builder.Services
```
```vystup
Dobré ráno
```

- `AddSingleton` jeden objekt pro celou aplikaci
- `AddScoped` jeden na každý požadavek, například databáze
- `AddTransient` pokaždé nový

>! Do singletonu nevkládej službu typu scoped. Přežila by svůj požadavek a míchala by data uživatelů.

!![fill:csharp] Adresa s číslem

Napiš řádek, který na `GET /ukoly/{id}` s celočíselným `id` odpoví textem `Úkol 5` (podle čísla v adrese). Aplikace je v proměnné `app`.

? `app.MapGet("/ukoly/{id:int}", (int id) => $"…");`

```reseni
app.MapGet("/ukoly/{id:int}", (int id) => $"Úkol {id}");
```
```prijmi
/app\.MapGet\("\/?ukoly\/\{id(:int)?\}", ?\(int id\) ?=> ?(\$"Úkol \{id\}"|"Úkol " \+ id)\);/
```

!! Služba za rozhraním

Třída `Kosik` má v konstruktoru dostat `ICenik` a metodou `Celkem(params string[] zbozi)` sečíst ceny. Vytvoř i `TestovaciCenik`, kde vše stojí 10.

? `class Kosik(ICenik cenik)` a `zbozi.Sum(cenik.Cena)`.

```start
var kosik = new Kosik(new TestovaciCenik());
Console.WriteLine(kosik.Celkem("pero", "sešit", "guma"));

interface ICenik
{
    int Cena(string zbozi);
}
```
```reseni
var kosik = new Kosik(new TestovaciCenik());
Console.WriteLine(kosik.Celkem("pero", "sešit", "guma"));

interface ICenik
{
    int Cena(string zbozi);
}

class TestovaciCenik : ICenik
{
    public int Cena(string zbozi) => 10;
}

class Kosik(ICenik cenik)
{
    public int Celkem(params string[] zbozi) => zbozi.Sum(cenik.Cena);
}
```
```vystup
30
```

?? Co je dependency injection?
* Třída dostane, co potřebuje, zvenku
- Vkládání SQL do adresy
- Kopírování kódu
= Závislosti pak jdou snadno vyměnit, třeba v testech.

?? Jak dlouho žije služba přidaná přes `AddScoped`?
- Po celou dobu běhu
* Po dobu jednoho požadavku
- Jednu minutu
= Celou dobu žije singleton.

?? Co znamená `{id:int}` v adrese?
- Výchozí hodnotu
* Část adresy, která musí být celé číslo
- Port
= Adresa `/kurzy/abc` pak skončí kódem 404.

=== csharp-14-malý-projekt 60

Postavíš API pro správu úkolů: vypsat, přidat, dokončit, smazat.

## Návrh

- `GET /ukoly` seznam, `?hotove=true` filtr
- `GET /ukoly/5` jeden, nebo 404
- `POST /ukoly` vytvoří, vrátí 201 a adresu nového
- `PUT /ukoly/5/hotovo` označí
- `DELETE /ukoly/5` smaže, vrátí 204

## Celá kostra

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Logging.ClearProviders();
builder.Services.AddSingleton<UkolyService>();
var app = builder.Build();
app.Urls.Add("http://127.0.0.1:5102");

var ukoly = app.MapGroup("/ukoly");
ukoly.MapGet("/", (UkolyService s) => s.Vsechny());
ukoly.MapGet("/{id:int}", (int id, UkolyService s) =>
    s.Najdi(id) is { } u ? Results.Ok(u) : Results.NotFound());
ukoly.MapPost("/", (NovyUkol vstup, UkolyService s) =>
{
    if (string.IsNullOrWhiteSpace(vstup.Text))
    {
        return Results.BadRequest(new { Chyba = "Text je povinný" });
    }
    Ukol u = s.Pridej(vstup.Text);
    return Results.Created($"/ukoly/{u.Id}", u);
});
await app.StartAsync();

var k = new HttpClient { BaseAddress = new Uri("http://127.0.0.1:5102") };
foreach (string text in new[] { "Nákup", " " })
{
    var o = await k.PostAsJsonAsync("/ukoly", new { text });
    Console.WriteLine($"{(int)o.StatusCode} {o.Headers.Location}");
}
Console.WriteLine((await k.GetFromJsonAsync<Ukol[]>("/ukoly"))!.Length);
Console.WriteLine((int)(await k.GetAsync("/ukoly/99")).StatusCode);

record Ukol(int Id, string Text, bool Hotovo);
record NovyUkol(string Text);

class UkolyService
{
    private readonly List<Ukol> _ukoly = [];

    public IEnumerable<Ukol> Vsechny() => _ukoly;
    public Ukol? Najdi(int id) => _ukoly.Find(u => u.Id == id);
    public Ukol Pridej(string text)
    {
        var u = new Ukol(_ukoly.Count + 1, text, false);
        _ukoly.Add(u);
        return u;
    }
}
```
```vystup
201 /ukoly/1
400 
1
404
```

Vstup má vlastní typ `NovyUkol`. Klient tak nemůže poslat `Id` ani `Hotovo`.

>! Singleton používá víc požadavků zároveň a `List` na to není stavěný. Ve skutečném projektu patří data do databáze.

## Další kroky

1. Pravidla ve službě (první cvičení) a filtrování (druhé).
2. Databáze přes Entity Framework Core a SQLite.
3. Dokumentace: `builder.Services.AddOpenApi()` a `app.MapOpenApi()`.
4. Přihlášení.
5. Testy s `WebApplicationFactory`.

!! 1. Služba úkolů

Doplň `UkolyService`: `Pridej(text)` (id od 1, nikdy se neopakuje), `Dokonci(id)` a `Smaz(id)` vrátí `bool` podle toho, jestli úkol existoval. `Vsechny` vrátí seznam.

? Záznam nejde měnit: `_ukoly[i] = _ukoly[i] with { Hotovo = true };`. Id drž ve vlastním počítadle.

```start
var s = new UkolyService();
s.Pridej("Nákup");
s.Pridej("Úklid");
Console.WriteLine($"{s.Dokonci(1)} {s.Dokonci(9)} {s.Smaz(2)} {s.Smaz(2)}");
Console.WriteLine(s.Pridej("Běh").Id);
foreach (Ukol u in s.Vsechny) Console.WriteLine($"{u.Id} {u.Text} {u.Hotovo}");

record Ukol(int Id, string Text, bool Hotovo);

class UkolyService
{
}
```
```reseni
var s = new UkolyService();
s.Pridej("Nákup");
s.Pridej("Úklid");
Console.WriteLine($"{s.Dokonci(1)} {s.Dokonci(9)} {s.Smaz(2)} {s.Smaz(2)}");
Console.WriteLine(s.Pridej("Běh").Id);
foreach (Ukol u in s.Vsechny) Console.WriteLine($"{u.Id} {u.Text} {u.Hotovo}");

record Ukol(int Id, string Text, bool Hotovo);

class UkolyService
{
    private readonly List<Ukol> _ukoly = [];
    private int _posledniId;

    public IReadOnlyList<Ukol> Vsechny => _ukoly;

    public Ukol Pridej(string text)
    {
        var u = new Ukol(++_posledniId, text, false);
        _ukoly.Add(u);
        return u;
    }

    public bool Dokonci(int id)
    {
        int i = _ukoly.FindIndex(u => u.Id == id);
        if (i < 0) return false;
        _ukoly[i] = _ukoly[i] with { Hotovo = true };
        return true;
    }

    public bool Smaz(int id) => _ukoly.RemoveAll(u => u.Id == id) > 0;
}
```
```vystup
True False True False
3
1 Nákup True
3 Běh False
```

!! 2. Filtr a stránkování

Napiš `Filtruj(IEnumerable<Ukol> ukoly, bool? hotove, int strana)`. Když je `hotove` null, vrátí všechny. Na stránce jsou 2 úkoly, stránky se číslují od 1.

? `Where(u => hotove is null || u.Hotovo == hotove)`, potom `Skip((strana - 1) * 2).Take(2)`.

```start
Ukol[] ukoly = [new("A", true), new("B", false), new("C", true), new("D", true)];
Vypis(Filtruj(ukoly, null, 2));
Vypis(Filtruj(ukoly, true, 1));
Vypis(Filtruj(ukoly, false, 1));

void Vypis(IEnumerable<Ukol> u) => Console.WriteLine(string.Join(" ", u.Select(x => x.Text)));

IEnumerable<Ukol> Filtruj(IEnumerable<Ukol> ukoly, bool? hotove, int strana) => ukoly;

record Ukol(string Text, bool Hotovo);
```
```reseni
Ukol[] ukoly = [new("A", true), new("B", false), new("C", true), new("D", true)];
Vypis(Filtruj(ukoly, null, 2));
Vypis(Filtruj(ukoly, true, 1));
Vypis(Filtruj(ukoly, false, 1));

void Vypis(IEnumerable<Ukol> u) => Console.WriteLine(string.Join(" ", u.Select(x => x.Text)));

IEnumerable<Ukol> Filtruj(IEnumerable<Ukol> ukoly, bool? hotove, int strana) => ukoly
    .Where(u => hotove is null || u.Hotovo == hotove)
    .Skip((strana - 1) * 2)
    .Take(2);

record Ukol(string Text, bool Hotovo);
```
```vystup
C D
A C
B
```

?? Proč má vstup vlastní typ `NovyUkol`?
* Klient nemůže nastavit to, co nemá, třeba `Id`
- JSON to vyžaduje
- Kvůli rychlosti
= Přijímej jen to, co opravdu chceš.

?? Který kód odpovídá úspěšnému vytvoření?
- 200
* 201
- 404
= V hlavičce `Location` je adresa nového záznamu.

?? Proč nebrat id z `_ukoly.Count + 1`?
- Je to pomalé
* Po smazání úkolu by se id opakovalo
- `Count` začíná od nuly
= Proto má služba vlastní počítadlo.
