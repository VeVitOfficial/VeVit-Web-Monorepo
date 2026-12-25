@ Základy

=== ruby-01-úvod-do-ruby 10

Ruby vymyslel Jukihiro Macumoto s jediným cílem: aby programátora těšilo psát. Kód se čte skoro jako věta. Nejznámější je díky frameworku Rails, na kterém vznikl GitHub i Shopify.

```ruby
puts "Ahoj, světe!"
jmeno = "Eva"
puts "Jmenuji se #{jmeno} a 6 × 7 = #{6 * 7}"
3.times { print "Ruby " }
```
```vystup
Ahoj, světe!
Jmenuji se Eva a 6 × 7 = 42
Ruby Ruby Ruby
```

- `puts` vypíše řádek, `print` nepřejde na nový
- `#{ }` vloží hodnotu do textu ve **dvojitých** uvozovkách
- středníky ani typy se nepíšou
- závorky u volání jsou nepovinné

## Spuštění

Na Macu a Linuxu nainstaluj Ruby přes `mise` nebo `rbenv`, na Windows přes rubyinstaller.org.

```bash nespoustet
ruby pozdrav.rb
irb
```

**irb** je zkušební konzole. Napíšeš výraz a hned vidíš výsledek. Skvělá na zkoušení čehokoli z tohoto kurzu.

## Vše je objekt

I číslo má metody:

```ruby
puts 5.even?
puts -7.abs
puts "ruby".upcase.reverse
puts 10.between?(1, 20)
puts nil.to_a.inspect
```
```vystup
false
7
YBUR
true
[]
```

Metody s otazníkem vracejí ano nebo ne. Metody s vykřičníkem jsou „nebezpečné“, obvykle mění původní objekt.

## Výpis při ladění

```ruby
puts [1, "a", nil].inspect
p "text", 5
```
```vystup
[1, "a", nil]
"text"
5
```

`p` ukáže hodnotu tak, jak vypadá v kódu, i s uvozovkami.

!! První program

Vypiš tři řádky: `Učím se Ruby`, `12 * 12 = 144` (výsledek spočítej uvnitř textu) a `Hotovo`.

? `puts "12 * 12 = #{12 * 12}"`

```start
puts "Učím se Ruby"
```
```reseni
puts "Učím se Ruby"
puts "12 * 12 = #{12 * 12}"
puts "Hotovo"
```
```vystup
Učím se Ruby
12 * 12 = 144
Hotovo
```

!! Odpočet

Vypiš čísla 5 až 1 na jeden řádek oddělená mezerou a na druhý `Start!`.

? `5.downto(1) { |i| print i, " " }`

```start
puts "Start!"
```
```reseni
5.downto(1) { |i| print i, " " }
puts
puts "Start!"
```
```vystup
5 4 3 2 1 
Start!
```

?? Kde funguje `#{…}`?
- V jednoduchých uvozovkách
* Ve dvojitých uvozovkách
- Všude
= Jednoduché vypíšou znaky doslova.

?? Co je `irb`?
* Konzole, kde výraz hned vyhodnotíš
- Knihovna pro web
- Překladač
= Hodí se na rychlé pokusy.

?? Co naznačuje otazník v `empty?`?
- Metoda je nejistá
* Vrací ano nebo ne
- Může chybět
= Je to součást jména metody.

=== ruby-02-proměnné-a-typy 12

```ruby
vek = 16
cena = 99.5
aktivni = true
nic = nil
puts vek.class, cena.class, aktivni.class, nic.class
vek = "šestnáct"
puts vek.class
```
```vystup
Integer
Float
TrueClass
NilClass
String
```

Typ patří hodnotě, ne proměnné. Prázdná hodnota je `nil`.

## Čísla a převody

```ruby
puts 7 / 2, 7 / 2.0, 7 % 2, 2**10
puts "42".to_i + 1, "abc".to_i, "3.7".to_f, 5.to_s + "!"
puts 1_000_000, 3.14159.round(2), 9.99.to_i
puts Integer("42", exception: false).inspect, Integer("abc", exception: false).inspect
```
```vystup
3
3.5
1
1024
43
0
3.7
5!
1000000
3.14
9
42
nil
```

`to_i` z nesmyslu udělá potichu nulu. Když na tom záleží, použij `Integer(…)`, který chybu ohlásí.

>! Ruby text a číslo samo nespojí, `"věk " + 5` skončí chybou `TypeError`. Použij `#{ }` nebo `to_s`.

## Kde proměnná platí

První znak jména říká, odkud je vidět:

- `jmeno` lokální, jen v metodě nebo bloku
- `@jmeno` proměnná objektu
- `@@pocet` proměnná třídy, společná všem objektům
- `$ladeni` globální, vidí ji celý program. Vyhni se jí.
- `DPH` konstanta, začíná velkým písmenem

```ruby
DPH = 21
class Hrac
  @@pocet = 0
  def initialize(jmeno)
    @jmeno = jmeno
    @@pocet += 1
  end
  def info = "#{@jmeno}, hráčů: #{@@pocet}, DPH #{DPH}"
end
Hrac.new("Eva")
puts Hrac.new("Jan").info
```
```vystup
Jan, hráčů: 2, DPH 21
```

## Symboly

Symbol `:nazev` je neměnné jméno. Stejný symbol je v paměti vždy jen jednou, proto se používá pro klíče a názvy:

```ruby
puts :stav.equal?(:stav)
puts "stav".dup.equal?("stav".dup)
osoba = { jmeno: "Eva", vek: 16 }
puts osoba[:jmeno]
```
```vystup
true
false
Eva
```

## Co je nepravda

Nepravdivé jsou **jen** `false` a `nil`. Nula i prázdný text jsou pravda:

```ruby
puts "nula platí" if 0
puts "prázdný text platí" if ""
prezdivka = nil
puts prezdivka || "žádná"
prezdivka ||= "Evka"
puts prezdivka
puts nil&.length.inspect
```
```vystup
nula platí
prázdný text platí
žádná
Evka
nil
```

`||=` doplní hodnotu, když chybí. `&.` volání na `nil` bezpečně přeskočí.

!! Účtenka

Proměnné: název `Káva`, cena 45.5, kusů 3. Vypiš `Káva: 136.50 Kč`.

? `format("%.2f", cena * kusu)`

```start
nazev = "Káva"
puts nazev
```
```reseni
nazev = "Káva"
cena = 45.5
kusu = 3
puts "#{nazev}: #{format("%.2f", cena * kusu)} Kč"
```
```vystup
Káva: 136.50 Kč
```

!! Bezpečný převod

Pro texty `"15"`, `"abc"` a `"0"` vypiš dvojnásobek, nebo `není číslo`.

? `n = Integer(t, exception: false)`, nula je v podmínce pravda, takže stačí `if n`.

```start
["15", "abc", "0"].each do |t|
  puts t.to_i * 2
end
```
```reseni
["15", "abc", "0"].each do |t|
  n = Integer(t, exception: false)
  puts n ? n * 2 : "není číslo"
end
```
```vystup
30
není číslo
0
```

?? Které hodnoty jsou v podmínce nepravda?
* Jen `false` a `nil`
- `false`, `nil` a 0
- `false` a prázdný text
= Nula i `""` platí jako pravda.

?? Co je `@jmeno`?
- Globální proměnná
* Proměnná objektu
- Symbol
= Každý objekt má svou.

?? K čemu se hodí symboly?
- K psaní emoji
* Na klíče a názvy, které se nemění
- K výpočtům
= Například `osoba[:jmeno]`.

=== ruby-03-metody-a-bloky 14

```ruby
def secti(a, b)
  a + b
end

def pozdrav(jmeno, osloveni: "Ahoj")
  "#{osloveni}, #{jmeno}!"
end

def soucet(*cisla) = cisla.sum

puts secti(2, 3)
puts pozdrav("Evo"), pozdrav("Jane", osloveni: "Dobrý den")
puts soucet(1, 2, 3)
```
```vystup
5
Ahoj, Evo!
Dobrý den, Jane!
6
```

- vrací se **poslední výraz**, `return` je jen na předčasný odchod
- `osloveni:` je pojmenovaný parametr
- `*cisla` nasbírá libovolný počet
- jednořádkovou metodu zapíšeš přes `=`

## Podmínky a smyčky

```ruby
body = 76
puts "prošel" if body >= 60
puts "neprošel" unless body >= 60

znamka = case body
         when 90.. then 1
         when 75...90 then 2
         else 3
         end
puts znamka

n = 100
n /= 2 while n > 10
puts n
```
```vystup
prošel
2
6
```

`unless` je opak `if`. Rozsah `75...90` konec nezahrnuje, `75..90` ano.

## Bloky

Blok je kus kódu předaný metodě. Krátký ve složených závorkách, delší mezi `do` a `end`. Vlastní metoda ho spustí přes `yield`:

```ruby
def s_oznamenim(co)
  puts "začínám #{co}"
  vysledek = yield 10
  puts "končím"
  vysledek
end

puts s_oznamenim("výpočet") { |x| x * 5 }

def mozna
  block_given? ? yield : "bez bloku"
end
puts mozna, mozna { "s blokem" }
```
```vystup
začínám výpočet
končím
50
bez bloku
s blokem
```

Takhle fungují `each`, `times` i `File.open`, které po bloku soubor samo zavře.

## Proc a lambda

Blok uložený do proměnné:

```ruby
dvakrat = ->(x) { x * 2 }
pricti = proc { |x, y| x + (y || 0) }
puts dvakrat.call(5), dvakrat.(6), pricti.call(1)
puts [1, 2].map(&dvakrat).inspect, %w[a b].map(&:upcase).inspect

begin
  dvakrat.call
rescue ArgumentError => e
  puts e.message
end
```
```vystup
10
12
1
[2, 4]
["A", "B"]
wrong number of arguments (given 0, expected 1)
```

- lambda hlídá počet argumentů, proc ne
- `return` v lambdě ukončí jen ji, v procu celou okolní metodu
- `&:upcase` je zkratka za `{ |x| x.upcase }`

Dej přednost lambdám, chovají se předvídatelně.

!! Vlastní filtr

Napiš metodu `vyber(pole)`, která přes `yield` vybere prvky vyhovující bloku. Nepoužívej `select`.

? `pole.each { |x| vysledek << x if yield(x) }`

```start
def vyber(pole)
  pole
end

p vyber([3, 8, 12, 5]) { |x| x > 4 }
```
```reseni
def vyber(pole)
  vysledek = []
  pole.each { |x| vysledek << x if yield(x) }
  vysledek
end

p vyber([3, 8, 12, 5]) { |x| x > 4 }
```
```vystup
[8, 12, 5]
```

!! Skládání

Napiš metodu `sloz(f, g)`, která vrátí lambdu volající nejdřív `f`, pak `g`.

? `->(x) { g.call(f.call(x)) }`

```start
pricti = ->(x) { x + 1 }
krat = ->(x) { x * 10 }
puts pricti.call(4)
```
```reseni
def sloz(f, g)
  ->(x) { g.call(f.call(x)) }
end

pricti = ->(x) { x + 1 }
krat = ->(x) { x * 10 }
puts sloz(pricti, krat).call(4)
puts sloz(krat, pricti).call(4)
```
```vystup
50
41
```

?? Co vrátí metoda bez `return`?
- `nil`
* Hodnotu posledního výrazu
- `true`
= `return` potřebuješ jen na odchod uprostřed.

?? Co udělá `yield`?
* Spustí blok předaný metodě
- Ukončí metodu
- Vytvoří vlákno
= Bez bloku skončí chybou, ověř ho přes `block_given?`.

?? Čím se liší lambda a proc?
- Ničím
* Lambda hlídá počet argumentů a `return` ukončí jen ji
- Proc je rychlejší
= Lambda se chová jako běžná metoda.

=== ruby-04-řetězce-a-regex 13

```ruby
s = "Učím se Ruby"
puts s.length, s[0], s[0, 4], s[-4..]
puts s.include?("Ruby"), s.sub("Ruby", "Rails"), s.split.inspect
puts "  text ".strip + "|", "ab" * 3, "ruby".capitalize, "a-b-c".tr("-", "_")
puts "žába".reverse, "ahoj".chars.first(2).inspect
```
```vystup
12
U
Učím
Ruby
true
Učím se Rails
["Učím", "se", "Ruby"]
text|
ababab
Ruby
a_b_c
abáž
["a", "h"]
```

`length` počítá znaky, i diakritika je jeden.

Texty jdou měnit na místě:

```ruby
a = +"ahoj"
b = a
b << " světe"
puts a
c = "Ruby".upcase
puts c, "x".frozen?
```
```vystup
ahoj světe
RUBY
false
```

>! `b = a` text nekopíruje, obě proměnné ukazují na tentýž. Kopii vytvoří `a.dup`. Text přímo v kódu ber jako neměnný, `+"…"` si řekne o měnitelný.

## Víc řádků

```ruby
jmeno = "Eva"
dopis = <<~TEXT
  Ahoj #{jmeno},
    zítra v 8.
TEXT
puts dopis
puts format("%-6s|%5.1f|%03d", "pero", 45.55, 7)
```
```vystup
Ahoj Eva,
  zítra v 8.
pero  | 45.6|007
```

`<<~` (heredoc) odstraní společné odsazení.

## Regulární výrazy

```ruby
text = "Objednávka 2027-01-20, tel. 777 123 456"
puts text.match?(/\d{4}/)
puts text[/\d{4}-\d{2}-\d{2}/]
puts text.scan(/\d+/).inspect
puts text.gsub(/\d/, "#")

if (m = text.match(/(?<rok>\d{4})-(?<mesic>\d{2})/))
  puts m[:rok], m[:mesic]
end
```
```vystup
true
2027-01-20
["2027", "01", "20", "777", "123", "456"]
Objednávka ####-##-##, tel. ### ### ###
2027
01
```

- `match?` jen ano nebo ne
- `[/vzor/]` první shoda, `scan` všechny
- `gsub` nahradí všechny, `sub` první
- `(?<rok>…)` pojmenuje část

>! Začátek a konec **celého textu** jsou `\A` a `\z`. Znaky `^` a `$` znamenají začátek a konec řádku. Při kontrole vstupu by jimi prošel text s druhým, škodlivým řádkem.

## Pattern matching

`case … in` porovná celý tvar dat a rovnou z něj vytáhne hodnoty:

```ruby
[{ typ: "karta", konec: "4242" }, { typ: "hotově" }, [1, 2, 3], 7].each do |data|
  popis = case data
          in { typ: "karta", konec: } then "karta *#{konec}"
          in { typ: } then typ
          in [prvni, *zbytek] then "seznam od #{prvni}, dál #{zbytek.size}"
          in Integer | Float => n then "číslo #{n}"
          end
  puts popis
end
```
```vystup
karta *4242
hotově
seznam od 1, dál 2
číslo 7
```

!! Adresa do odkazu

Napiš `odkaz(nadpis)`, která z `"Ruby: první kroky!"` udělá `"ruby-prvni-kroky"`. Diakritiku nahraď znaky bez ní.

? `unicode_normalize(:nfd).gsub(/\p{Mn}/, "")` odstraní háčky, `gsub(/[^a-z0-9]+/, "-")` nahradí zbytek.

```start
def odkaz(nadpis)
  nadpis.downcase
end

puts odkaz("Ruby: první kroky!")
puts odkaz("Příliš žluťoučký kůň")
```
```reseni
def odkaz(nadpis)
  nadpis.downcase
    .unicode_normalize(:nfd)
    .gsub(/\p{Mn}/, "")
    .gsub(/[^a-z0-9]+/, "-")
    .gsub(/\A-|-\z/, "")
end

puts odkaz("Ruby: první kroky!")
puts odkaz("Příliš žluťoučký kůň")
```
```vystup
ruby-prvni-kroky
prilis-zlutoucky-kun
```

!! Kontrola PSČ

Napiš `psc?(t)`: platí přesně pět číslic, po třetí může být mezera.

? `t.match?(/\A\d{3} ?\d{2}\z/)`

```start
def psc?(t)
  t.match?(/\d/)
end

["602 00", "60200", "6020", "602 00 Brno"].each { |t| puts "#{t}: #{psc?(t)}" }
```
```reseni
def psc?(t)
  t.match?(/\A\d{3} ?\d{2}\z/)
end

["602 00", "60200", "6020", "602 00 Brno"].each { |t| puts "#{t}: #{psc?(t)}" }
```
```vystup
602 00: true
60200: true
6020: false
602 00 Brno: false
```

?? Proč při kontrole vstupu psát `\A` a `\z`?
* `^` a `$` platí pro řádek, ne pro celý text
- Jsou rychlejší
- `^` v Ruby neexistuje
= Víceřádkový text by jinak kontrolou prošel.

?? Co vrátí `text.scan(/\d+/)`?
- První číslo
* Pole všech shod
- `true`
= První shodu dá `text[/\d+/]`.

?? Co dělá `<<~TEXT`?
- Čte soubor
* Zapíše víceřádkový text a odstraní společné odsazení
- Přidá text na konec
= Uvnitř funguje i `#{ }`.

=== ruby-05-pole-a-hashe 14

## Pole

```ruby
u = ["nákup", "úklid"]
u << "běh"
u.unshift("snídaně")
u.delete("nákup")
p u, u.size, u.first, u[-1], u[99], u.include?("běh")
p (1..5).to_a, %w[a b c], [3, 1, 2].sort, [1, [2, [3]]].flatten
```
```vystup
["snídaně", "úklid", "běh"]
3
"snídaně"
"běh"
nil
true
[1, 2, 3, 4, 5]
["a", "b", "c"]
[1, 2, 3]
[1, 2, 3]
```

Index mimo rozsah vrátí `nil`. Rozsah `(1..5)` je samostatný objekt a na pole ho změní `to_a`.

## Hash

```ruby
sklad = { "pero" => 10, "sešit" => 4 }
sklad["pero"] += 2
sklad.delete("sešit")
p sklad["pero"], sklad["guma"], sklad.fetch("guma", 0), sklad.key?("pero")

osoba = { jmeno: "Eva", vek: 16 }
osoba.each { |klic, hodnota| puts "#{klic}: #{hodnota}" }
p osoba.merge(vek: 17), osoba.keys

pocty = Hash.new(0)
"abrakadabra".each_char { |c| pocty[c] += 1 }
p pocty
```
```vystup
12
nil
0
true
jmeno: Eva
vek: 16
{jmeno: "Eva", vek: 17}
[:jmeno, :vek]
{"a" => 5, "b" => 2, "r" => 2, "k" => 1, "d" => 1}
```

`Hash.new(0)` vrátí pro chybějící klíč nulu, ideální na počítání.

>! U polí nepiš `Hash.new([])`, všechny klíče by sdílely **jedno** pole. Správně: `Hash.new { |h, k| h[k] = [] }`.

## Enumerable

Společné metody polí, hashů i rozsahů:

```ruby
c = [5, 2, 8, 1, 9, 4]
p c.select(&:even?).map { |x| x * 10 }.sort
p c.reject(&:even?), c.find { |x| x > 5 }, c.sum, c.minmax
p c.partition { |x| x > 4 }, c.each_slice(4).to_a
p c.reduce { |a, b| a * b }, c.sort_by { |x| -x }.first(2)
p %w[pes kos kočka].group_by(&:length), %w[a b a].tally
p %w[Eva Jan].each_with_index.map { |j, i| "#{i + 1}. #{j}" }, %w[a b].zip([1, 2]).to_h
```
```vystup
[20, 40, 80]
[5, 1, 9]
8
29
[1, 9]
[[5, 8, 9], [2, 1, 4]]
[[5, 2, 8, 1], [9, 4]]
2880
[9, 8]
{3 => ["pes", "kos"], 5 => ["kočka"]}
{"a" => 2, "b" => 1}
["1. Eva", "2. Jan"]
{"a" => 1, "b" => 2}
```

- `select` vybere, `reject` vyřadí, `find` vrátí první
- `map` změní, `reduce` složí do jedné hodnoty
- `group_by` seskupí, `tally` spočítá výskyty

Verze s vykřičníkem (`map!`, `sort!`) mění původní pole.

## Nad daty

```ruby
nakupy = [
  { druh: "jídlo", cena: 120 }, { druh: "kino", cena: 200 }, { druh: "jídlo", cena: 85 }
]
soucty = nakupy.group_by { _1[:druh] }.transform_values { |n| n.sum { it[:cena] } }
p soucty, nakupy.max_by { it[:cena] }[:druh]
```
```vystup
{"jídlo" => 205, "kino" => 200}
"kino"
```

`it` a `_1` jsou zkratky za jediný parametr bloku.

!! Počet slov

Spočítej výskyty slov ve větě a vypiš je podle abecedy jako `slovo: počet`.

? `veta.split.tally.sort.each { |slovo, pocet| … }`

```start
veta = "pes a kocka a pes"
puts veta
```
```reseni
veta = "pes a kocka a pes"
veta.split.tally.sort.each { |slovo, pocet| puts "#{slovo}: #{pocet}" }
```
```vystup
a: 2
kocka: 1
pes: 2
```

!! Třídy a žáci

Z pole dvojic `[jméno, třída]` vytvoř hash třída → jména a vypiš ho řádek po řádku jako `1.A: Eva, Jan`.

? `group_by { |_, trida| trida }`, potom `transform_values { |d| d.map(&:first) }`.

```start
zaci = [["Eva", "1.A"], ["Iva", "1.B"], ["Jan", "1.A"]]
p zaci
```
```reseni
zaci = [["Eva", "1.A"], ["Iva", "1.B"], ["Jan", "1.A"]]
zaci.group_by { |_, trida| trida }
    .transform_values { |dvojice| dvojice.map(&:first) }
    .each { |trida, jmena| puts "#{trida}: #{jmena.join(", ")}" }
```
```vystup
1.A: Eva, Jan
1.B: Iva
```

?? Co vrátí `[1, 2][10]`?
- Chybu
* `nil`
- 0
= Chybu by vyhodilo `fetch(10)`.

?? K čemu je `Hash.new(0)`?
* Chybějící klíč vrátí nulu
- Vytvoří hash bez místa
- Smaže hash
= Díky tomu funguje `pocty[c] += 1` hned napoprvé.

?? Čím se liší `sort` a `sort!`?
- `sort!` je sestupné
* `sort!` mění původní pole
- Ničím
= `sort` vrátí nové pole.

@ Objekty

=== ruby-06-oop-třídy 13

```ruby
class Ucet
  attr_reader :majitel, :zustatek
  attr_accessor :poznamka

  def initialize(majitel, zustatek = 0)
    @majitel = majitel
    @zustatek = zustatek
  end

  def vloz(kc)
    raise ArgumentError, "Vklad musí být kladný" unless kc.positive?

    @zustatek += kc
    self
  end

  def to_s
    "#{majitel}: #{zustatek} Kč"
  end
end

u = Ucet.new("Eva", 100)
u.vloz(50).vloz(25)
u.poznamka = "spoření"
puts u, u.poznamka
```
```vystup
Eva: 175 Kč
spoření
```

- `initialize` proběhne při `new`
- `@zustatek` patří objektu a zvenku není vidět
- `attr_reader` vytvoří čtení, `attr_writer` zápis, `attr_accessor` obojí
- metoda vracející `self` dovolí řetězit volání
- `to_s` určuje výpis přes `puts`

## self a metody třídy

```ruby
class Teplota
  attr_reader :stupne

  def self.z_fahrenheita(f)
    new(((f - 32) * 5.0 / 9).round(1))
  end

  def initialize(stupne)
    self.stupne = stupne
  end

  def stupne=(hodnota)
    raise ArgumentError, "pod absolutní nulou" if hodnota < -273.15

    @stupne = hodnota
  end
end

puts Teplota.z_fahrenheita(212).stupne
begin
  Teplota.new(-300)
rescue ArgumentError => e
  puts e.message
end
```
```vystup
100.0
pod absolutní nulou
```

`def self.…` je metoda třídy. `def stupne=(…)` se zavolá při přiřazení a může hodnotu ohlídat.

>! `stupne = 5` uvnitř metody vytvoří **lokální proměnnou**. Vlastní zápis zavoláš jen přes `self.stupne = 5`.

## Dědičnost

```ruby
class Zvire
  def initialize(jmeno) = @jmeno = jmeno
  def zvuk = "..."
  def predstav = "#{@jmeno} dělá #{zvuk}"
end

class Pes < Zvire
  def initialize(jmeno, rasa)
    super(jmeno)
    @rasa = rasa
  end

  def zvuk = "haf"
  def predstav = "#{super} (#{@rasa})"
end

puts Zvire.new("Něco").predstav, Pes.new("Rek", "jezevčík").predstav
```
```vystup
Něco dělá ...
Rek dělá haf (jezevčík)
```

`super` zavolá stejnou metodu rodiče.

## Data

Neměnný objekt na hodnoty jedním řádkem:

```ruby
Bod = Data.define(:x, :y) do
  def +(jiny) = with(x: x + jiny.x, y: y + jiny.y)
end
a = Bod.new(x: 1, y: 2)
p a + Bod.new(3, 4), a == Bod.new(1, 2)
```
```vystup
#<data Bod x=4, y=6>
true
```

Měnitelná obdoba je `Struct`.

!! Obdélník

Napiš třídu `Obdelnik` s čtením `a`, `b` a metodami `obsah` a `ctverec?`.

? `attr_reader :a, :b` a `def ctverec? = a == b`

```start
class Obdelnik
end

o = Obdelnik.new(3, 4)
puts o.a, o.obsah, o.ctverec?, Obdelnik.new(5, 5).ctverec?
```
```reseni
class Obdelnik
  attr_reader :a, :b

  def initialize(a, b)
    @a = a
    @b = b
  end

  def obsah = a * b
  def ctverec? = a == b
end

o = Obdelnik.new(3, 4)
puts o.a, o.obsah, o.ctverec?, Obdelnik.new(5, 5).ctverec?
```
```vystup
3
12
false
true
```

!! Zaměstnanci

Od třídy `Zamestnanec` odvoď `Vedouci` s prémií. Metoda `plat` vrátí plat rodiče plus prémii.

? `super(jmeno, zaklad)` v `initialize`, `def plat = super + @premie`

```start
class Zamestnanec
  attr_reader :jmeno

  def initialize(jmeno, zaklad)
    @jmeno = jmeno
    @zaklad = zaklad
  end

  def plat = @zaklad
end

[Zamestnanec.new("Jan", 30000), Vedouci.new("Eva", 40000, 5000)].each { |z| puts "#{z.jmeno} #{z.plat}" }
```
```reseni
class Zamestnanec
  attr_reader :jmeno

  def initialize(jmeno, zaklad)
    @jmeno = jmeno
    @zaklad = zaklad
  end

  def plat = @zaklad
end

class Vedouci < Zamestnanec
  def initialize(jmeno, zaklad, premie)
    super(jmeno, zaklad)
    @premie = premie
  end

  def plat = super + @premie
end

[Zamestnanec.new("Jan", 30000), Vedouci.new("Eva", 40000, 5000)].each { |z| puts "#{z.jmeno} #{z.plat}" }
```
```vystup
Jan 30000
Eva 45000
```

?? Co vytvoří `attr_accessor :jmeno`?
- Jen čtení
* Čtení i zápis
- Konstantu
= Jen čtení vytvoří `attr_reader`.

?? Co je `def self.vytvor`?
* Metoda třídy
- Soukromá metoda
- Konstruktor
= Volá se `Trida.vytvor`.

?? Co udělá `jmeno = "Eva"` uvnitř metody?
- Změní vlastnost objektu
* Vytvoří lokální proměnnou
- Skončí chybou
= Použij `@jmeno` nebo `self.jmeno =`.

=== ruby-07-oop-pokročilé 13

## Moduly jako příměs

Třída má jen jednoho rodiče, modulů může přimíchat, kolik chce:

```ruby
module Zaznam
  def zaznamenej(co)
    puts "[#{self.class}] #{co}"
  end
end

module Plave
  def plav = "#{jmeno} plave"
end

class Pes
  include Zaznam
  include Plave
  attr_reader :jmeno

  def initialize(jmeno) = @jmeno = jmeno
end

pes = Pes.new("Rek")
pes.zaznamenej(pes.plav)
p Pes.include?(Plave), Pes.ancestors.first(3)
```
```vystup
[Pes] Rek plave
true
[Pes, Plave, Zaznam]
```

- `include` přidá metody objektům
- `extend` přidá metody třídě samotné
- `prepend` vloží modul před třídu, může tak její metody obalit

## Comparable a Enumerable

Napíšeš jednu metodu a zbytek dostaneš zadarmo:

```ruby
class Verze
  include Comparable
  attr_reader :cisla

  def initialize(t) = @cisla = t.split(".").map(&:to_i)
  def <=>(jina) = cisla <=> jina.cisla
  def to_s = cisla.join(".")
end

class Kosik
  include Enumerable
  def initialize(*veci) = @veci = veci
  def each(&) = @veci.each(&)
end

puts Verze.new("1.10") > Verze.new("1.9"), [Verze.new("2.0"), Verze.new("1.5")].min
p Kosik.new(3, 1, 2).sort, Kosik.new(3, 1).include?(3), Kosik.new(1, 2).map { it * 2 }
```
```vystup
true
1.5
[1, 2, 3]
true
[2, 4]
```

`<=>` vrátí -1, 0 nebo 1.

## Jmenný prostor

```ruby
module Obchod
  SAZBA = 21
  class Produkt
    def dan(cena) = cena * SAZBA / 100
  end
  def self.verze = "1.0"
end
puts Obchod::Produkt.new.dan(200), Obchod.verze, Obchod::SAZBA
```
```vystup
42
1.0
21
```

## private a protected

```ruby
class Clovek
  def initialize(plat) = @plat = plat
  def vic_nez?(jiny) = plat > jiny.plat

  protected

  attr_reader :plat

  private

  def tajne = "tajné"
end

a = Clovek.new(100)
puts a.vic_nez?(Clovek.new(50))
begin
  a.tajne
rescue NoMethodError => e
  puts e.message
end
```
```vystup
true
private method 'tajne' called for an instance of Clovek
```

- `private` jen uvnitř objektu
- `protected` i jiné objekty téže třídy

## Singleton

Metoda jediného objektu a třída s jedinou instancí:

```ruby
require "singleton"

class Nastaveni
  include Singleton
  attr_accessor :jazyk
end
Nastaveni.instance.jazyk = "cs"
puts Nastaveni.instance.jazyk

kocka = "Mína"
def kocka.zvuk = "mňau"
puts kocka.zvuk, kocka.singleton_methods.inspect
```
```vystup
cs
mňau
[:zvuk]
```

!! Sleva jako modul

Napiš modul `SeSlevou` s metodou `se_slevou(procent)`, která počítá z metody `cena`. Přimíchej ho do tříd `Kniha` a `Hra`.

? `def se_slevou(procent) = cena * (100 - procent) / 100`

```start
class Kniha
  def cena = 300
end

class Hra
  def cena = 1200
end

puts Kniha.new.se_slevou(10), Hra.new.se_slevou(50)
```
```reseni
module SeSlevou
  def se_slevou(procent) = cena * (100 - procent) / 100
end

class Kniha
  include SeSlevou
  def cena = 300
end

class Hra
  include SeSlevou
  def cena = 1200
end

puts Kniha.new.se_slevou(10), Hra.new.se_slevou(50)
```
```vystup
270
600
```

!! Porovnatelná karta

Třída `Karta` má `hodnota` a `nazev`. Přidej `Comparable`, aby šlo použít `max` a `between?`.

? `def <=>(jina) = hodnota <=> jina.hodnota`

```start
class Karta
  attr_reader :nazev, :hodnota

  def initialize(nazev, hodnota)
    @nazev = nazev
    @hodnota = hodnota
  end
end

sedm, kral, eso = Karta.new("7", 7), Karta.new("K", 13), Karta.new("A", 14)
puts [sedm, eso, kral].max.nazev, kral.between?(sedm, eso)
```
```reseni
class Karta
  include Comparable
  attr_reader :nazev, :hodnota

  def initialize(nazev, hodnota)
    @nazev = nazev
    @hodnota = hodnota
  end

  def <=>(jina) = hodnota <=> jina.hodnota
end

sedm, kral, eso = Karta.new("7", 7), Karta.new("K", 13), Karta.new("A", 14)
puts [sedm, eso, kral].max.nazev, kral.between?(sedm, eso)
```
```vystup
A
true
```

?? Kolik modulů může třída přimíchat?
- Jeden
* Libovolně mnoho
- Dva
= Rodičovskou třídu má jen jednu.

?? Co potřebuje `Comparable`?
* Metodu `<=>`
- Metodu `each`
- Vlastnost `id`
= `each` potřebuje `Enumerable`.

?? Čím se liší `include` a `extend`?
- `extend` je rychlejší
* `include` přidá metody objektům, `extend` třídě samotné
- Ničím
= Po `extend` voláš `Trida.metoda`.

=== ruby-08-metaprogramování 15

Program v Ruby může za běhu zkoumat a měnit sám sebe. Rails na tom stojí. Když napíšeš `has_many :clanky`, vzniknou metody, které nikdo ručně nenapsal.

## Zkoumání

```ruby
class Osoba
  attr_accessor :jmeno
  def pozdrav = "Ahoj, #{jmeno}"
end

o = Osoba.new
o.jmeno = "Eva"
p o.respond_to?(:pozdrav), o.instance_variables, Osoba.instance_methods(false).sort
```
```vystup
true
[:@jmeno]
[:jmeno, :jmeno=, :pozdrav]
```

## send: jméno metody v proměnné

```ruby
puts 5.send(:+, 3), "ruby".public_send("upcase")
%i[min max sum].each { |m| print [4, 1, 7].public_send(m), " " }
```
```vystup
8
RUBY
1 7 12
```

>! `send` zavolá i **soukromé** metody. Nikdy mu nedávej jméno od uživatele. Použij `public_send` a seznam povolených jmen.

## define_method: metody ve smyčce

```ruby
class Objednavka
  STAVY = %i[nova zaplacena odeslana].freeze

  def initialize = @stav = :nova

  STAVY.each do |s|
    define_method("#{s}?") { @stav == s }
    define_method("oznac_#{s}") { @stav = s }
  end
end

o = Objednavka.new
o.oznac_zaplacena
puts o.nova?, o.zaplacena?
```
```vystup
false
true
```

Šest metod z pěti řádků. Přidáš stav a jeho metody vzniknou samy.

## Vlastní „klíčové slovo“

Metoda třídy, která vytvoří další metody. Přesně tak funguje `attr_accessor`:

```ruby
module Hlidane
  def cislo(nazev, max:)
    define_method(nazev) { instance_variable_get("@#{nazev}") }
    define_method("#{nazev}=") do |x|
      raise ArgumentError, "#{nazev} nejvýš #{max}" if x > max

      instance_variable_set("@#{nazev}", x)
    end
  end
end

class Hra
  extend Hlidane
  cislo :zivoty, max: 3
end

h = Hra.new
h.zivoty = 2
puts h.zivoty
begin
  h.zivoty = 9
rescue ArgumentError => e
  puts e.message
end
```
```vystup
2
zivoty nejvýš 3
```

## method_missing: metoda, která není

Zavolá se, když objekt metodu nezná:

```ruby
class Nastaveni
  def initialize(data) = @data = data

  def method_missing(jmeno, *args)
    @data.key?(jmeno) ? @data[jmeno] : super
  end

  def respond_to_missing?(jmeno, soukrome = false) = @data.key?(jmeno) || super
end

n = Nastaveni.new(jazyk: "cs")
puts n.jazyk, n.respond_to?(:jazyk)
begin
  n.barva
rescue NoMethodError
  puts "barva není"
end
```
```vystup
cs
true
barva není
```

>! V `method_missing` vždy zavolej `super` pro neznámá jména, jinak schováš překlepy. A napiš i `respond_to_missing?`.

> Metaprogramování šetří psaní, ale hůř se čte a hledají se v něm chyby. Když stačí obyčejná metoda, napiš obyčejnou metodu.

!! Vlastní attr

Napiš v modulu `Predvolby` metodu `volba(nazev, vychozi)`, která vytvoří čtení (vrací výchozí hodnotu, dokud není nastavená) i zápis.

? Čtení: `instance_variable_defined?("@#{nazev}") ? instance_variable_get(…) : vychozi`

```start
module Predvolby
end

class Aplikace
  extend Predvolby
  volba :jazyk, "cs"
  volba :zvuk, true
end

a = Aplikace.new
puts a.jazyk
a.jazyk = "en"
a.zvuk = false
puts a.jazyk, a.zvuk
```
```reseni
module Predvolby
  def volba(nazev, vychozi)
    promenna = "@#{nazev}"
    define_method(nazev) do
      instance_variable_defined?(promenna) ? instance_variable_get(promenna) : vychozi
    end
    define_method("#{nazev}=") { |x| instance_variable_set(promenna, x) }
  end
end

class Aplikace
  extend Predvolby
  volba :jazyk, "cs"
  volba :zvuk, true
end

a = Aplikace.new
puts a.jazyk
a.jazyk = "en"
a.zvuk = false
puts a.jazyk, a.zvuk
```
```vystup
cs
en
false
```

!! Bezpečný příkaz

Napiš `proved(text, prikaz)`, která na textu zavolá metodu podle jména, ale jen z povolených `upcase`, `reverse`, `length`. Jinak vrátí `nepovoleno`.

? `POVOLENE.include?(prikaz) ? text.public_send(prikaz) : "nepovoleno"`

```start
def proved(text, prikaz)
  text.send(prikaz)
end

%w[upcase length clear].each { |c| puts proved("ruby", c) }
```
```reseni
POVOLENE = %w[upcase reverse length].freeze

def proved(text, prikaz)
  POVOLENE.include?(prikaz) ? text.public_send(prikaz) : "nepovoleno"
end

%w[upcase length clear].each { |c| puts proved("ruby", c) }
```
```vystup
RUBY
4
nepovoleno
```

?? Čím se liší `send` a `public_send`?
* `send` zavolá i soukromé metody
- `public_send` je pomalejší
- Ničím
= Bezpečnější je `public_send`.

?? Co musí `method_missing` udělat s neznámým jménem?
- Vrátit `nil`
* Zavolat `super`
- Ukončit program
= Jinak zmizí i chyby z překlepů.

?? Co dělá `define_method`?
- Smaže metodu
* Vytvoří metodu za běhu
- Vypíše seznam metod
= Tak vznikají metody v Rails.

@ Soubory a chyby

=== ruby-09-error-handling 12

```ruby
def vydel(a, b)
  a / b
rescue ZeroDivisionError => e
  puts "chyba: #{e.message}"
  nil
else
  puts "v pořádku"
ensure
  puts "vždy"
end

vydel(6, 2)
vydel(1, 0)
```
```vystup
v pořádku
vždy
chyba: divided by 0
vždy
```

- `rescue` chybu zachytí
- `else` proběhne, když žádná nebyla
- `ensure` proběhne vždy, patří do něj úklid

V metodě stačí psát `rescue` rovnou. Jinde kód ohranič `begin … end`.

## Vyhození

```ruby
def over(vek)
  raise ArgumentError, "Neplatný věk: #{vek}" unless (0..130).cover?(vek)

  vek
end

[20, -5].each do |v|
  puts over(v)
rescue ArgumentError => e
  puts "#{e.class}: #{e.message}"
end
```
```vystup
20
ArgumentError: Neplatný věk: -5
```

## Vlastní chyby

```ruby
class ChybaObchodu < StandardError; end

class NedostatekError < ChybaObchodu
  attr_reader :chybi

  def initialize(chybi)
    @chybi = chybi
    super("Chybí #{chybi} Kč")
  end
end

begin
  raise NedostatekError.new(150)
rescue ChybaObchodu => e
  puts e.message, e.chybi
end
```
```vystup
Chybí 150 Kč
150
```

Společný předek `ChybaObchodu` dovolí zachytit všechny chyby obchodu najednou.

>! Nikdy nepiš `rescue Exception`. Zachytí i Ctrl+C a program nepůjde ukončit. Samotné `rescue` bere `StandardError`, což je správně.

## retry

```ruby
pokus = 0
begin
  pokus += 1
  raise IOError, "výpadek" if pokus < 3

  puts "povedlo se na #{pokus}. pokus"
rescue IOError
  retry if pokus < 5
  puts "vzdávám to"
end
```
```vystup
povedlo se na 3. pokus
```

Vždy omez počet pokusů, jinak smyčka nikdy neskončí.

> Jednořádkové `hodnota = Integer(t) rescue 0` vypadá pěkně, ale schová i chyby, o kterých nevíš. Použij ho výjimečně.

!! Sečti, co jde

Sečti platná čísla z pole textů. U neplatných vypiš `přeskakuji: TEXT`. Nakonec vypiš součet.

? `Integer(t)` a uvnitř bloku `do … end` rovnou `rescue ArgumentError`.

```start
soucet = 0
["10", "abc", "5"].each do |t|
  soucet += t.to_i
end
puts soucet
```
```reseni
soucet = 0
["10", "abc", "5"].each do |t|
  soucet += Integer(t)
rescue ArgumentError
  puts "přeskakuji: #{t}"
end
puts soucet
```
```vystup
přeskakuji: abc
15
```

!! Opakování

Napiš metodu `opakuj(pokusu)`, která spustí blok, při chybě ho zkusí znovu a po posledním pokusu chybu pustí dál.

? `rescue StandardError` → `retry if (i += 1) < pokusu`, jinak samotné `raise`.

```start
def opakuj(pokusu)
  yield
end

n = 0
puts opakuj(3) { (n += 1) < 3 ? raise("výpadek") : "hotovo na #{n}." }
begin
  opakuj(2) { raise "trvalý výpadek" }
rescue => e
  puts e.message
end
```
```reseni
def opakuj(pokusu)
  i = 0
  begin
    yield
  rescue StandardError
    i += 1
    retry if i < pokusu
    raise
  end
end

n = 0
puts opakuj(3) { (n += 1) < 3 ? raise("výpadek") : "hotovo na #{n}." }
begin
  opakuj(2) { raise "trvalý výpadek" }
rescue => e
  puts e.message
end
```
```vystup
hotovo na 3.
trvalý výpadek
```

?? Kdy proběhne `ensure`?
* Vždy
- Jen po chybě
- Jen bez chyby
= Proto patří úklid sem.

?? Proč nepsat `rescue Exception`?
- Je to pomalé
* Zachytí i ukončení programu
- Neexistuje
= Samotné `rescue` bere jen `StandardError`, a to stačí.

?? Co udělá samotné `raise` uvnitř `rescue`?
- Nic
* Pošle zachycenou chybu dál
- Vyhodí prázdnou chybu
= Zachová se i místo, kde vznikla.

=== ruby-10-file-io 13

```ruby
File.write("poznamky.txt", "první\ndruhá\n")
File.open("poznamky.txt", "a") { |f| f.puts "třetí" }

puts File.read("poznamky.txt").length
File.foreach("poznamky.txt", chomp: true).with_index(1) { |r, i| puts "#{i}: #{r}" }
p File.exist?("poznamky.txt"), File.exist?("nic.txt"), File.extname("foto.jpg")
File.delete("poznamky.txt")
```
```vystup
18
1: první
2: druhá
3: třetí
true
false
".jpg"
```

- `File.write` soubor **přepíše**, režim `"a"` přidává na konec
- s blokem se soubor sám zavře, i po chybě
- `foreach` čte po řádcích, zvládne i obří soubor

Práci se složkami řeší `Dir.glob("*.txt")`, `Dir.mkdir` a `FileUtils`.

## JSON

```ruby
require "json"

data = { jmeno: "Eva", body: [90, 85] }
text = JSON.generate(data)
puts text
zpet = JSON.parse(text, symbolize_names: true)
puts zpet[:body].sum
puts JSON.pretty_generate({ a: 1 })

begin
  JSON.parse("{špatně")
rescue JSON::ParserError
  puts "neplatný JSON"
end
```
```vystup
{"jmeno":"Eva","body":[90,85]}
175
{
  "a": 1
}
neplatný JSON
```

Bez `symbolize_names` budou klíče texty: `zpet["body"]`.

## YAML

Přehledný formát pro nastavení. Rails v něm má celou konfiguraci:

```ruby
require "yaml"

nastaveni = YAML.safe_load(<<~YML)
  jazyk: cs
  porty: [80, 443]
  databaze:
    jmeno: kurzy
YML
p nastaveni["porty"], nastaveni.dig("databaze", "jmeno")
puts({ "a" => 1, "b" => [2, 3] }.to_yaml)
```
```vystup
[80, 443]
"kurzy"
---
a: 1
b:
- 2
- 3
```

>! Na cizí data používej `safe_load`. Obyčejné `YAML.unsafe_load` umí vytvořit libovolný objekt a spustit tak útočníkův kód.

## CSV

Tabulky z Excelu. Od Ruby 3.4 je potřeba knihovnu doinstalovat: `gem install csv`.

```ruby nespoustet
require "csv"

CSV.foreach("zaci.csv", headers: true) do |radek|
  puts "#{radek["jmeno"]}: #{radek["body"].to_i}"
end

CSV.open("vystup.csv", "w") do |csv|
  csv << %w[jmeno body]
  csv << ["Eva", 95]
end
```

Nerozděluj řádky ručně přes `split(",")`. Rozbije se to na první hodnotě s čárkou v uvozovkách.

!! Souhrn záznamu

Ulož text do souboru `log.txt`, přečti ho po řádcích a vypiš, kolik řádků začíná každou úrovní (`INFO: 2`). Soubor na konci smaž.

? `File.foreach("log.txt").map { |r| r.split.first }.tally`

```start
text = "INFO start\nCHYBA disk\nINFO konec\n"
puts text
```
```reseni
text = "INFO start\nCHYBA disk\nINFO konec\n"
File.write("log.txt", text)
File.foreach("log.txt").map { |r| r.split.first }.tally.each { |u, n| puts "#{u}: #{n}" }
File.delete("log.txt")
```
```vystup
INFO: 2
CHYBA: 1
```

!! Úprava JSON

Z JSON textu vyber hotové úkoly a vypiš je znovu jako JSON obsahující jen pole jejich názvů.

? `JSON.parse(vstup).select { |u| u["hotovo"] }.map { |u| u["text"] }.to_json`

```start
require "json"

vstup = '[{"text": "Nákup", "hotovo": true}, {"text": "Běh", "hotovo": false}, {"text": "Úklid", "hotovo": true}]'
puts vstup.length
```
```reseni
require "json"

vstup = '[{"text": "Nákup", "hotovo": true}, {"text": "Běh", "hotovo": false}, {"text": "Úklid", "hotovo": true}]'
puts JSON.parse(vstup).select { |u| u["hotovo"] }.map { |u| u["text"] }.to_json
```
```vystup
["Nákup","Úklid"]
```

?? Co udělá `File.write` s existujícím souborem?
- Přidá na konec
* Přepíše ho
- Skončí chybou
= Přidávání zapneš režimem `"a"`.

?? Výhoda `File.open` s blokem?
* Soubor se sám zavře
- Čte rychleji
- Soubor se zamkne
= Zavře se i tehdy, když nastane chyba.

?? Proč `YAML.safe_load`?
- Je kratší
* Z cizích dat nevytvoří nebezpečné objekty
- Umí češtinu
= Data od uživatele jinak mohou spustit kód.

@ Web a projekt

=== ruby-11-rails-základy 15

**Ruby on Rails** je framework na celé webové aplikace: databáze, stránky, formuláře i e-maily. Drží se hesla „konvence místo nastavování“. Když věci pojmenuješ podle zvyku, samy do sebe zapadnou.

```bash nespoustet
gem install rails
rails new kurzy
cd kurzy
bin/rails server
```

Web běží na `http://localhost:3000`.

## MVC

- **Model** data a pravidla, `app/models`
- **View** šablony stránek, `app/views`
- **Controller** přijme požadavek, zeptá se modelu a vybere šablonu, `app/controllers`

## Scaffolding

Jeden příkaz vytvoří tabulku, model, stránky, formuláře i testy:

```bash nespoustet
bin/rails generate scaffold Lekce nazev:string minut:integer hotovo:boolean
bin/rails db:migrate
```

Skvělý začátek na učení. Projdi si, co vzniklo, a co nepotřebuješ, smaž.

## Adresy

```ruby nespoustet
# config/routes.rb
Rails.application.routes.draw do
  root "kurzy#index"
  resources :kurzy do
    resources :lekce, only: [:show, :create]
  end
end
```

`resources :kurzy` vytvoří sedm adres najednou:

- `GET /kurzy` → `index`, `GET /kurzy/5` → `show`
- `GET /kurzy/new` → `new`, `POST /kurzy` → `create`
- `GET /kurzy/5/edit` → `edit`, `PATCH /kurzy/5` → `update`
- `DELETE /kurzy/5` → `destroy`

Seznam všech ukáže `bin/rails routes`.

>! Rails tvoří množné číslo anglicky. Česká jména tříd ho zmatou, proto se modely obvykle pojmenovávají anglicky: `Course`, tabulka `courses`.

## ActiveRecord

Třída odpovídá tabulce, objekt řádku. SQL většinou nepíšeš:

```ruby nespoustet
class Course < ApplicationRecord
  has_many :lessons, dependent: :destroy
  validates :title, presence: true, length: { maximum: 80 }
  scope :published, -> { where(published: true) }
end

Course.create!(title: "Ruby")
Course.published.where("minutes > ?", 30).order(:title).limit(10)
kurz = Course.find(5)
kurz.update(title: "Ruby naplno")
kurz.lessons.count
```

>! Hodnoty od uživatele nevkládej do SQL přes `#{ }`. Použij otazník jako v ukázce, jinak hrozí SQL injection.

## Controller a šablona

```ruby nespoustet
class CoursesController < ApplicationController
  def index
    @courses = Course.published.includes(:lessons)
  end

  def create
    @course = Course.new(course_params)
    if @course.save
      redirect_to @course, notice: "Kurz vytvořen"
    else
      render :new, status: :unprocessable_entity
    end
  end

  private

  def course_params = params.expect(course: [:title, :minutes])
end
```

```html
<% @courses.each do |c| %>
  <h2><%= link_to c.title, c %></h2>
  <p><%= c.lessons.size %> lekcí</p>
<% end %>
```

- `@courses` je dostupné v šabloně
- `params.expect` pustí dál jen vyjmenovaná pole
- `includes` načte lekce jedním dotazem místo jednoho pro každý kurz
- `<%= %>` text bezpečně ošetří proti vloženému HTML

!![fill:ruby] Dotaz na data

Napiš řádek, který z modelu `Course` vybere kurzy s `published` rovno `true` seřazené podle `title`.

? `where(…)` a `order(:title)`

```reseni
Course.where(published: true).order(:title)
```
```prijmi
/Course\.where\(published: true\)\.order\((:title|title: :asc|"title")\)/
/Course\.order\((:title|title: :asc|"title")\)\.where\(published: true\)/
```

!! Jak funguje validates

Postav zmenšeninu z Rails. Modul `Validace` má metodu třídy `povinne(*pole)` a objektům dá `platny?` a `chyby` (pole textů `title chybí`).

? Pravidla ulož do proměnné třídy: `(@povinna ||= []).concat(pole)`. Prázdnotu zjistí `public_send(p).to_s.strip.empty?`.

```start
module Validace
end

class Course
  extend Validace::Trida
  include Validace
  attr_accessor :title, :author
  povinne :title, :author
end

c = Course.new
c.title = "Ruby"
p c.platny?, c.chyby
c.author = "Eva"
p c.platny?
```
```reseni
module Validace
  module Trida
    def povinne(*pole) = povinna.concat(pole)
    def povinna = @povinna ||= []
  end

  def chyby
    self.class.povinna
        .select { |p| public_send(p).to_s.strip.empty? }
        .map { |p| "#{p} chybí" }
  end

  def platny? = chyby.empty?
end

class Course
  extend Validace::Trida
  include Validace
  attr_accessor :title, :author
  povinne :title, :author
end

c = Course.new
c.title = "Ruby"
p c.platny?, c.chyby
c.author = "Eva"
p c.platny?
```
```vystup
false
["author chybí"]
true
```

?? Kam v Rails patří pravidla dat?
* Do modelu
- Do šablony
- Do `routes.rb`
= Platí pak všude, odkud se data ukládají.

?? Která adresa vede na akci `create`?
- `GET /kurzy/new`
* `POST /kurzy`
- `PATCH /kurzy/5`
= `new` jen ukáže prázdný formulář.

?? K čemu je `includes(:lessons)`?
- Přidá lekce do databáze
* Načte lekce předem, místo dotazu pro každý kurz zvlášť
- Ověří lekce
= Potíži, kterou řeší, se říká N+1 dotazů.

=== ruby-12-malý-projekt 60

Postavíš správce záložek: uložíš adresu, přidáš štítky a hledáš. Nejdřív jako program do terminálu, potom ho můžeš převést do Rails.

```bash nespoustet
ruby zalozky.rb pridej https://ruby-lang.org ruby jazyk
ruby zalozky.rb hledej ruby
```

## Návrh

- `Zalozka` adresa, název, štítky
- `Sbirka` přidání, hledání, pravidla
- `Uloziste` čtení a zápis JSON souboru
- `zalozky.rb` jen argumenty a výpis

## Kontrola adresy

```ruby
require "uri"

def platna?(adresa)
  u = URI.parse(adresa)
  u.is_a?(URI::HTTP) && !u.host.to_s.empty?
rescue URI::InvalidURIError
  false
end

["https://vevit.cz/edu", "vevit.cz", "javascript:alert(1)", "http://a b"].each { |a| puts "#{a} #{platna?(a)}" }
```
```vystup
https://vevit.cz/edu true
vevit.cz false
javascript:alert(1) false
http://a b false
```

`URI::HTTP` pokryje i `https`.

## Ukládání

```ruby
require "json"

class Uloziste
  def initialize(soubor) = @soubor = soubor

  def nacti
    File.exist?(@soubor) ? JSON.parse(File.read(@soubor), symbolize_names: true) : []
  end

  def uloz(data)
    File.write("#{@soubor}.tmp", JSON.pretty_generate(data))
    File.rename("#{@soubor}.tmp", @soubor)
  end
end

u = Uloziste.new("zalozky.json")
p u.nacti
u.uloz([{ adresa: "https://ruby-lang.org", stitky: ["ruby"] }])
p u.nacti
File.delete("zalozky.json")
```
```vystup
[]
[{adresa: "https://ruby-lang.org", stitky: ["ruby"]}]
```

>! Zápis nejdřív do dočasného souboru chrání data. Kdyby program spadl uprostřed, původní soubor zůstane celý.

## Příkazy

```ruby nespoustet
case ARGV
in ["pridej", adresa, *stitky]
  sbirka.pridej(adresa, stitky)
in ["hledej", dotaz]
  sbirka.hledej(dotaz).each { puts it }
else
  warn "Použití: zalozky.rb pridej ADRESA [ŠTÍTKY] | hledej TEXT"
  exit 1
end
```

## Postup

1. Sbírka (první cvičení) a přehled štítků (druhé).
2. Spojení s `Uloziste` a příkazy.
3. Testy v Minitestu: `class SbirkaTest < Minitest::Test`.
4. Verze v Rails: `bin/rails generate scaffold Bookmark url:string title:string`.
5. Přihlášení: `bin/rails generate authentication`.

!! 1. Sbírka

Napiš třídu `Sbirka`. `pridej(adresa, stitky)` vrátí `true`, duplicitní adresu odmítne a vrátí `false`. Štítky ukládá malými písmeny bez opakování. `hledej(text)` vrátí adresy, kde se text vyskytuje v adrese nebo je přesně štítkem.

? `@zalozky.select { |z| z.adresa.include?(t) || z.stitky.include?(t) }.map(&:adresa)`

```start
Zalozka = Data.define(:adresa, :stitky)

class Sbirka
  def initialize = @zalozky = []
end

s = Sbirka.new
p s.pridej("https://ruby-lang.org", %w[Jazyk jazyk])
p s.pridej("https://ruby-lang.org", [])
p s.pridej("https://go.dev", %w[jazyk])
p s.hledej("RUBY"), s.hledej("jazyk"), s.hledej("jaz")
```
```reseni
Zalozka = Data.define(:adresa, :stitky)

class Sbirka
  def initialize = @zalozky = []

  def pridej(adresa, stitky)
    return false if @zalozky.any? { |z| z.adresa == adresa }

    @zalozky << Zalozka.new(adresa, stitky.map(&:downcase).uniq)
    true
  end

  def hledej(text)
    t = text.downcase
    @zalozky.select { |z| z.adresa.include?(t) || z.stitky.include?(t) }.map(&:adresa)
  end
end

s = Sbirka.new
p s.pridej("https://ruby-lang.org", %w[Jazyk jazyk])
p s.pridej("https://ruby-lang.org", [])
p s.pridej("https://go.dev", %w[jazyk])
p s.hledej("RUBY"), s.hledej("jazyk"), s.hledej("jaz")
```
```vystup
true
false
true
["https://ruby-lang.org"]
["https://ruby-lang.org", "https://go.dev"]
[]
```

!! 2. Přehled štítků

Ze seznamu štítků jednotlivých záložek vypiš `štítek (počet)` od nejčastějšího, při shodě podle abecedy.

? `flatten.tally.sort_by { |s, n| [-n, s] }`

```start
stitky = [%w[ruby web], %w[ruby], %w[api web], %w[ruby]]
p stitky
```
```reseni
stitky = [%w[ruby web], %w[ruby], %w[api web], %w[ruby]]
stitky.flatten.tally.sort_by { |s, n| [-n, s] }.each { |s, n| puts "#{s} (#{n})" }
```
```vystup
ruby (3)
web (2)
api (1)
```

?? Proč zapisovat nejdřív do dočasného souboru?
* Při pádu uprostřed zůstane původní soubor celý
- Zápis je rychlejší
- JSON to vyžaduje
= Přejmenování proběhne celé, nebo vůbec.

?? Proč oddělit `Sbirka` od čtení argumentů?
- Ruby to vyžaduje
* Stejná pravidla použiješ i ve webové verzi a v testech
- Kvůli rychlosti
= Terminál i Rails jsou jen různé vstupy.

?? Co udělá `in ["pridej", adresa, *stitky]`?
- Přidá prvky do pole
* Ověří tvar argumentů a rozdělí je do proměnných
- Vypíše nápovědu
= Zbylé argumenty skončí v poli `stitky`.
