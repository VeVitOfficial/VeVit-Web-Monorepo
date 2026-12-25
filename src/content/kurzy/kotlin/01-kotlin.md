@ Základy

=== kotlin-01-úvod-do-kotlinu 10

Kotlin je moderní jazyk od firmy JetBrains a hlavní jazyk pro aplikace na Android. Běží na stejném virtuálním stroji jako Java a umí používat její knihovny. Kódu je ale napíšeš mnohem méně.

```kotlin
fun main() {
    println("Ahoj, světe!")
}
```
```vystup
Ahoj, světe!
```

- `fun` je funkce, `main` začátek programu
- `println` vypíše řádek, `print` nepřejde na nový
- středníky se nepíšou

## Kde psát

- **play.kotlinlang.org** běží v prohlížeči, bez instalace
- **IntelliJ IDEA** na běžné programy
- **Android Studio** na mobilní aplikace

V terminálu:

```bash nespoustet
kotlinc pozdrav.kt -include-runtime -d pozdrav.jar
java -jar pozdrav.jar
```

> Ukázky v dalších lekcích často vynechávají `fun main()`. Když si je zkoušíš, vlož je dovnitř.

## Hodnoty v textu

```kotlin
val jmeno = "Eva"
val vek = 16
println("$jmeno má $vek let, za rok ${vek + 1}")
println("Jméno má ${jmeno.length} písmena")
```
```vystup
Eva má 16 let, za rok 17
Jméno má 3 písmena
```

Samotnou proměnnou vloží `$jmeno`, výraz patří do `${…}`.

## Podmínky a smyčky

```kotlin
val body = 76
val vysledek = if (body >= 60) "prošel" else "neprošel"
println(vysledek)

val znamka = when {
    body >= 90 -> 1
    body in 75..89 -> 2
    else -> 3
}
println(znamka)

for (i in 1..3) print("$i ")
for (i in 10 downTo 0 step 5) print("$i ")
```
```vystup
prošel
2
1 2 3 10 5 0
```

`if` i `when` vracejí hodnotu. `when` nahrazuje `switch` a `break` nepotřebuje. Rozsah `1..3` obsahuje i trojku, `1..<3` ne.

!! První program

Vypiš tři řádky: `Učím se Kotlin`, `6 * 7 = 42` (výsledek spočítej uvnitř textu) a `Hotovo`.

? `println("6 * 7 = ${6 * 7}")`

```start
fun main() {
    println("Učím se Kotlin")
}
```
```reseni
fun main() {
    println("Učím se Kotlin")
    println("6 * 7 = ${6 * 7}")
    println("Hotovo")
}
```
```vystup
Učím se Kotlin
6 * 7 = 42
Hotovo
```

!! FizzBuzz

Pro 1 až 15 vypiš na jeden řádek `Fizz` u násobků tří, `Buzz` u pěti, `FizzBuzz` u obou, jinak číslo. Za každým mezera.

? `when { i % 15 == 0 -> "FizzBuzz" … else -> i }`

```start
fun main() {
    for (i in 1..15) {
        print("$i ")
    }
}
```
```reseni
fun main() {
    for (i in 1..15) {
        val text = when {
            i % 15 == 0 -> "FizzBuzz"
            i % 3 == 0 -> "Fizz"
            i % 5 == 0 -> "Buzz"
            else -> i.toString()
        }
        print("$text ")
    }
    println()
}
```
```vystup
1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz
```

?? Na čem běží Kotlin na Androidu a na serveru?
* Na virtuálním stroji jako Java
- Jen v prohlížeči
- Přímo v Pythonu
= Proto může používat knihovny napsané v Javě.

?? Jak vložíš do textu výraz `a + b`?
- `$a + b`
* `${a + b}`
- `{a + b}`
= Bez závorek jde vložit jen samotná proměnná.

?? Co vrátí `if (true) "a" else "b"`?
* `"a"`
- Nic, `if` hodnotu nevrací
- `true`
= Kotlin proto nepotřebuje zápis `? :`.

=== kotlin-02-proměnné-a-typy 12

```kotlin
val jmeno = "Eva"
var vek = 16
vek += 1
val cena: Double = 99.5
val velke = 8_200_000_000L
println("$jmeno $vek $cena $velke ${'A'} ${vek > 15}")
```
```vystup
Eva 17 99.5 8200000000 A true
```

- `val` nejde přiřadit znovu, `var` ano
- typ se odvodí, nebo ho napíšeš za dvojtečku
- `Int`, `Long`, `Double`, `Boolean`, `Char`, `String`

Začínej vždy s `val`. Na `var` změň, až když je potřeba.

## Převody

```kotlin
println(7 / 2)
println(7 / 2.0)
println("42".toInt() + 1)
println("abc".toIntOrNull())
println(9.99.toInt())
```
```vystup
3
3.5
43
null
9
```

Čísla se sama nepřevádějí, z `Int` na `Double` slouží `toDouble()`. `toInt()` u neplatného textu skončí výjimkou, `toIntOrNull()` vrátí `null`.

## Bezpečí před null

Běžná proměnná `null` obsahovat **nesmí**. Povolí to otazník za typem:

```kotlin
var prezdivka: String? = null
println(prezdivka?.length)
println(prezdivka?.length ?: 0)
prezdivka = "Evka"
println(prezdivka.length)
```
```vystup
null
0
4
```

- `?.` když je hodnota `null`, volání přeskočí
- `?:` náhradní hodnota (kvůli tvaru se mu říká Elvis)
- `!!` „určitě tam je“, jinak program spadne

>! `!!` skoro nikdy nepotřebuješ. Vracíš si jím chyby, před kterými tě Kotlin chrání.

## Chytré přetypování

Po kontrole si překladač typ pamatuje:

```kotlin
fun popis(x: Any?): String = when (x) {
    null -> "nic"
    is String -> "text délky ${x.length}"
    is Int -> "číslo, dvojnásobek ${x * 2}"
    else -> "něco jiného"
}

fun main() {
    println(popis("ahoj"))
    println(popis(21))
    println(popis(null))
    println(popis(3.5))
}
```
```vystup
text délky 4
číslo, dvojnásobek 42
nic
něco jiného
```

Uvnitř větve `is String` je `x` rovnou `String`, nic nepřevádíš.

!! Účtenka

Vytvoř název `Káva`, cenu 45 a kusů 3. Vypiš `Káva: 3 ks za 135 Kč`.

? Výpočet dej do `${cena * kusu}`.

```start
fun main() {
    val nazev = "Káva"
    println(nazev)
}
```
```reseni
fun main() {
    val nazev = "Káva"
    val cena = 45
    val kusu = 3
    println("$nazev: $kusu ks za ${cena * kusu} Kč")
}
```
```vystup
Káva: 3 ks za 135 Kč
```

!! Bezpečný dvojnásobek

Napiš funkci `dvojnasobek(text: String?): Int`, která vrátí dvojnásobek čísla v textu, nebo 0, když text chybí či není číslo.

? `(text?.toIntOrNull() ?: 0) * 2`

```start
fun dvojnasobek(text: String?): Int {
    return text!!.toInt() * 2
}

fun main() {
    println(dvojnasobek("21"))
    println(dvojnasobek("abc"))
    println(dvojnasobek(null))
}
```
```reseni
fun dvojnasobek(text: String?): Int {
    return (text?.toIntOrNull() ?: 0) * 2
}

fun main() {
    println(dvojnasobek("21"))
    println(dvojnasobek("abc"))
    println(dvojnasobek(null))
}
```
```vystup
42
0
0
```

?? Čím se liší `val` a `var`?
* `val` nejde přiřadit znovu
- `val` je jen pro čísla
- `var` je rychlejší
= Neměnné hodnoty se lépe hlídají.

?? Co udělá `text ?: "nic"`?
- Spojí texty
* Když je `text` null, použije `"nic"`
- Porovná texty
= Náhradní hodnota se často spojuje s `?.`.

?? Co znamená typ `String?`?
- Text, který se neví, jak je dlouhý
* Text, nebo `null`
- Otázku
= Bez otazníku překladač `null` nedovolí.

=== kotlin-03-funkce 12

```kotlin
fun secti(a: Int, b: Int): Int {
    return a + b
}

fun naDruhou(x: Int) = x * x

fun pozdrav(jmeno: String, osloveni: String = "Ahoj", hlasite: Boolean = false) {
    val text = "$osloveni, $jmeno"
    println(if (hlasite) text.uppercase() + "!" else text)
}

fun main() {
    println(secti(2, 3) + naDruhou(4))
    pozdrav("Evo")
    pozdrav("Jane", "Dobrý den")
    pozdrav("Ivo", hlasite = true)
}
```
```vystup
21
Ahoj, Evo
Dobrý den, Jane
AHOJ, IVO!
```

- typ výsledku je za dvojtečkou
- jednořádkovou funkci zapíšeš přes `=`
- parametr může mít výchozí hodnotu
- argument jde předat **jménem** a přeskočit tak ostatní

Funkce, která nic nevrací, má typ `Unit`. Psát ho nemusíš.

## Libovolný počet

```kotlin
fun soucet(vararg cisla: Int): Int {
    var s = 0
    for (c in cisla) s += c
    return s
}

fun main() {
    val pole = intArrayOf(10, 20)
    println("${soucet(1, 2, 3)} ${soucet()} ${soucet(*pole, 5)}")
}
```
```vystup
6 0 35
```

Hvězdička rozbalí pole na jednotlivé argumenty.

## Funkce uvnitř funkce

```kotlin
fun faktorial(n: Int): Long {
    require(n >= 0) { "n nesmí být záporné" }
    fun krok(k: Int): Long = if (k <= 1) 1 else k * krok(k - 1)
    return krok(n)
}

fun main() {
    println(faktorial(10))
    try {
        faktorial(-1)
    } catch (e: IllegalArgumentException) {
        println(e.message)
    }
}
```
```vystup
3628800
n nesmí být záporné
```

`require` ověří parametr a při nesplnění vyhodí výjimku.

## Víc hodnot

```kotlin
fun rozsah(c: List<Int>) = Pair(c.min(), c.max())

fun main() {
    val (min, max) = rozsah(listOf(4, 9, 1))
    println("$min až $max")
}
```
```vystup
1 až 9
```

> Když má dvojice trvalý význam, udělej místo `Pair` vlastní datovou třídu. `bod.x` řekne víc než `bod.first`.

!! Cena s daní

Napiš `cenaSDani(cena: Int, dph: Int = 21): Int`. Vypiš cenu 100 se základní sazbou, se sazbou 12 a cenu 200 s `dph` předaným jménem 0.

? `= cena * (100 + dph) / 100`

```start
fun main() {
    println(100)
}
```
```reseni
fun cenaSDani(cena: Int, dph: Int = 21): Int = cena * (100 + dph) / 100

fun main() {
    println(cenaSDani(100))
    println(cenaSDani(100, 12))
    println(cenaSDani(200, dph = 0))
}
```
```vystup
121
112
200
```

!! Nejdelší slovo

Napiš `nejdelsi(vararg slova: String): String?`, která vrátí nejdelší slovo, bez argumentů `null`.

? Začni `var vysledek: String? = null` a porovnávej délky, `vysledek == null ||` napřed.

```start
fun nejdelsi(vararg slova: String): String? {
    return slova[0]
}

fun main() {
    println(nejdelsi("pes", "velbloud", "kočka"))
    println(nejdelsi())
}
```
```reseni
fun nejdelsi(vararg slova: String): String? {
    var vysledek: String? = null
    for (s in slova) {
        if (vysledek == null || s.length > vysledek.length) {
            vysledek = s
        }
    }
    return vysledek
}

fun main() {
    println(nejdelsi("pes", "velbloud", "kočka"))
    println(nejdelsi())
}
```
```vystup
velbloud
null
```

?? K čemu jsou pojmenované argumenty?
* Přeskočíš parametry s výchozí hodnotou a volání se lépe čte
- Funkce je rychlejší
- Jsou povinné
= `pozdrav("Ivo", hlasite = true)` je jasné na první pohled.

?? Co je `Unit`?
- Číslo 1
* Typ funkce, která nic užitečného nevrací
- Jednotkový test
= Odpovídá `void` z Javy.

?? Co udělá `soucet(*pole)`?
- Vynásobí pole
* Předá prvky pole jako jednotlivé argumenty
- Předá ukazatel
= Funguje u parametrů `vararg`.

=== kotlin-04-collections 13

```kotlin
val jmena = listOf("Eva", "Jan", "Iva")
println("${jmena[0]} ${jmena.size} ${"Jan" in jmena} ${jmena.last()}")

val ukoly = mutableListOf("nákup")
ukoly.add("úklid")
ukoly += "běh"
ukoly.remove("nákup")
println(ukoly)
for ((i, u) in ukoly.withIndex()) print("$i:$u ")
```
```vystup
Eva 3 true Iva
[úklid, běh]
0:úklid 1:běh
```

- `listOf` je jen ke čtení
- `mutableListOf` jde měnit

Stejně fungují `setOf` a `mapOf` s verzemi `mutable…`. Ber nejdřív ty ke čtení.

>! `val seznam = mutableListOf(1)` znamená, že nejde přiřadit **jiný** seznam. Obsah měnit jde.

## Map a Set

```kotlin
val sklad = mutableMapOf("pero" to 10, "sešit" to 4)
sklad["pero"] = 12
sklad["guma"] = (sklad["guma"] ?: 0) + 1
println("${sklad["pero"]} ${sklad["křída"]} ${sklad.getOrDefault("křída", 0)}")
for ((nazev, kusu) in sklad) print("$nazev=$kusu ")
println()
println(setOf(3, 1, 3, 2))
```
```vystup
12 null 0
pero=12 sešit=4 guma=1 
[3, 1, 2]
```

Chybějící klíč vrátí `null`.

## Zpracování

```kotlin
val c = listOf(5, 2, 8, 1, 9, 4)
println(c.filter { it % 2 == 0 }.map { it * 10 }.sorted())
println("${c.sum()} ${c.max()} ${c.average()} ${c.count { it > 4 }}")
println("${c.first { it > 5 }} ${c.firstOrNull { it > 50 }}")
println("${c.any { it > 8 }} ${c.all { it > 0 }}")
println(c.take(2) + c.drop(4))
println(c.joinToString(" | ") { "<$it>" })
```
```vystup
[20, 40, 80]
29 9 4.833333333333333 3
8 null
true true
[5, 2, 9, 4]
<5> | <2> | <8> | <1> | <9> | <4>
```

`it` je právě zpracovávaný prvek. Původní seznam se nezmění.

## Seskupení

```kotlin
data class Nakup(val druh: String, val cena: Int)

val nakupy = listOf(Nakup("jídlo", 120), Nakup("kino", 200), Nakup("jídlo", 85))
println(nakupy.groupBy { it.druh }.mapValues { (_, n) -> n.sumOf { it.cena } })
println(nakupy.sortedByDescending { it.cena }.map { it.druh })
println(nakupy.partition { it.cena > 100 }.first.size)
println(listOf("a", "bb").associateWith { it.length })
```
```vystup
{jídlo=205, kino=200}
[kino, jídlo, jídlo]
2
{a=1, bb=2}
```

> U velmi dlouhých seznamů vlož na začátek `.asSequence()`. Mezikroky pak nevytvářejí nové seznamy.

!! Počet slov

Spočítej výskyty slov ve větě a vypiš je podle abecedy jako `slovo: počet`.

? `veta.split(" ").groupingBy { it }.eachCount().toSortedMap()`

```start
fun main() {
    val veta = "pes a kocka a pes"
    println(veta)
}
```
```reseni
fun main() {
    val veta = "pes a kocka a pes"
    val pocty = veta.split(" ").groupingBy { it }.eachCount().toSortedMap()
    for ((slovo, pocet) in pocty) {
        println("$slovo: $pocet")
    }
}
```
```vystup
a: 2
kocka: 1
pes: 2
```

!! Nejlepší žáci

Z mapy jmen a bodů vypiš jména žáků s aspoň 80 body, od nejlepšího, oddělená čárkou a mezerou.

? `body.filter { it.value >= 80 }.entries.sortedByDescending { it.value }`

```start
fun main() {
    val body = mapOf("Jan" to 70, "Eva" to 85, "Iva" to 95)
    println(body)
}
```
```reseni
fun main() {
    val body = mapOf("Jan" to 70, "Eva" to 85, "Iva" to 95)
    println(
        body.filter { it.value >= 80 }
            .entries
            .sortedByDescending { it.value }
            .joinToString(", ") { it.key }
    )
}
```
```vystup
Iva, Eva
```

?? Co je `it`?
* Jediný parametr lambdy, když ho nepojmenuješ
- Index prvku
- Celý seznam
= Vlastní jméno zapíšeš `{ zak -> … }`.

?? Jde přidat prvek do `listOf(1, 2)`?
- Ano, přes `add`
* Ne, na to je `mutableListOf`
- Jen čísla
= `listOf` nabízí jen čtení.

?? Co vrátí `mapa["chybi"]`?
- Výjimku
- 0
* `null`
= Doplň náhradu přes `?:`.

@ Objekty

=== kotlin-05-oop-třídy 14

```kotlin
class Ucet(val majitel: String, pocatek: Int = 0) {
    var zustatek = pocatek
        private set

    val jePrazdny: Boolean
        get() = zustatek == 0

    init {
        require(pocatek >= 0) { "Záporný počátek" }
    }

    fun vloz(kc: Int) {
        zustatek += kc
    }
}

fun main() {
    val u = Ucet("Eva")
    println(u.jePrazdny)
    u.vloz(50)
    println("${u.majitel} ${u.zustatek}")
}
```
```vystup
true
Eva 50
```

- konstruktor je rovnou za jménem třídy
- `val` nebo `var` u parametru z něj udělá vlastnost
- `init` proběhne při vytvoření
- `private set` dovolí měnit jen uvnitř třídy
- `new` se nepíše

## Datová třída

Porovnání podle obsahu, výpis i kopii dostaneš zadarmo:

```kotlin
data class Kniha(val nazev: String, val rok: Int)

val a = Kniha("Máj", 1836)
val b = a.copy(rok = 2027)
println(b)
println("${a == Kniha("Máj", 1836)} ${a == b}")
val (nazev, rok) = a
println("$nazev $rok")
```
```vystup
Kniha(nazev=Máj, rok=2027)
true false
Máj 1836
```

## Uzavřená třída

`sealed` vyjmenuje všechny možnosti. `when` pak nepotřebuje `else` a na zapomenutou tě překladač upozorní:

```kotlin
sealed interface Stav
data object Nacitam : Stav
data class Hotovo(val data: String) : Stav
data class Chyba(val zprava: String) : Stav

fun zobraz(s: Stav) = when (s) {
    Nacitam -> "točí se kolečko"
    is Hotovo -> "data: ${s.data}"
    is Chyba -> "chyba: ${s.zprava}"
}

fun main() {
    for (s in listOf(Nacitam, Hotovo("3 kurzy"), Chyba("síť"))) println(zobraz(s))
}
```
```vystup
točí se kolečko
data: 3 kurzy
chyba: síť
```

Takhle se v aplikacích pro Android popisuje stav obrazovky. Když možnosti nenesou data, stačí `enum class`.

## object a companion

`object` je třída s jedinou instancí. `companion object` drží věci patřící třídě, ne konkrétnímu objektu:

```kotlin
object Nastaveni {
    var jazyk = "cs"
}

class Hrac private constructor(val id: Int) {
    companion object {
        private var posledni = 0
        fun novy() = Hrac(++posledni)
    }
}

fun main() {
    Nastaveni.jazyk = "en"
    Hrac.novy()
    println("${Nastaveni.jazyk} ${Hrac.novy().id}")
}
```
```vystup
en 2
```

!! Produkt

Vytvoř datovou třídu `Produkt(nazev, cena)` s metodou `seSlevou(procent)`, která vrátí nový produkt.

? `fun seSlevou(procent: Int) = copy(cena = cena * (100 - procent) / 100)`

```start
fun main() {
    val p = Produkt("Batoh", 800)
    println(p.seSlevou(25))
    println(p)
}
```
```reseni
data class Produkt(val nazev: String, val cena: Int) {
    fun seSlevou(procent: Int) = copy(cena = cena * (100 - procent) / 100)
}

fun main() {
    val p = Produkt("Batoh", 800)
    println(p.seSlevou(25))
    println(p)
}
```
```vystup
Produkt(nazev=Batoh, cena=600)
Produkt(nazev=Batoh, cena=800)
```

!! Platby

Vytvoř `sealed interface Platba` s možnostmi `Hotove` (object), `Karta(konec: String)` a `Prevod(symbol: Int)`. Funkce `popis` vrátí `hotově`, `karta *4242`, `převod VS 77`.

? `when (p) { Hotove -> …; is Karta -> … }`

```start
fun main() {
    for (p in listOf(Hotove, Karta("4242"), Prevod(77))) {
        println(popis(p))
    }
}
```
```reseni
sealed interface Platba
data object Hotove : Platba
data class Karta(val konec: String) : Platba
data class Prevod(val symbol: Int) : Platba

fun popis(p: Platba) = when (p) {
    Hotove -> "hotově"
    is Karta -> "karta *${p.konec}"
    is Prevod -> "převod VS ${p.symbol}"
}

fun main() {
    for (p in listOf(Hotove, Karta("4242"), Prevod(77))) {
        println(popis(p))
    }
}
```
```vystup
hotově
karta *4242
převod VS 77
```

?? Co přidá slovo `data` před třídou?
* Porovnání podle obsahu, výpis a `copy`
- Ukládání do databáze
- Rychlejší běh
= Hodí se na třídy, které jen nesou data.

?? Výhoda `sealed` ve `when`?
- Je kratší
* Překladač ohlídá, že řešíš všechny možnosti
- Možnosti jdou přidávat odkudkoli
= Proto není potřeba `else`.

?? Co je `companion object`?
- Druhá kopie objektu
* Místo pro členy patřící celé třídě
- Rodičovská třída
= Volají se přes jméno třídy: `Hrac.novy()`.

=== kotlin-06-oop-pokročilé 13

Třídy v Kotlinu dědit **nejdou**, dokud to nepovolíš slovem `open`:

```kotlin
open class Zvire(val jmeno: String) {
    open fun zvuk() = "..."
    fun predstav() = "$jmeno dělá ${zvuk()}"
}

class Pes(jmeno: String) : Zvire(jmeno) {
    override fun zvuk() = "haf"
}

class Stene(jmeno: String) : Zvire(jmeno) {
    override fun zvuk() = super.zvuk() + "kňu"
}

fun main() {
    for (z in listOf(Zvire("Něco"), Pes("Rek"), Stene("Bob"))) println(z.predstav())
}
```
```vystup
Něco dělá ...
Rek dělá haf
Bob dělá ...kňu
```

`override` je povinné. Konstruktor rodiče voláš za dvojtečkou.

## Rozhraní

```kotlin
interface Tvar {
    val obsah: Double
    fun popis() = "${this::class.simpleName}: $obsah"
}

class Ctverec(a: Double) : Tvar {
    override val obsah = a * a
}

class Obdelnik(private val a: Double, private val b: Double) : Tvar {
    override val obsah get() = a * b
    override fun popis() = "obdélník $a × $b"
}

fun main() {
    val tvary: List<Tvar> = listOf(Ctverec(2.0), Obdelnik(3.0, 4.0))
    tvary.forEach { println(it.popis()) }
    println(tvary.sumOf { it.obsah })
}
```
```vystup
Ctverec: 4.0
obdélník 3.0 × 4.0
16.0
```

Rozhraní může mít i hotové metody a vlastnosti. Třída jich splní, kolik chce, rodiče má jen jednoho.

## Abstraktní třída

Základ, který drží společná data a část kódu, ale samostatně nejde vytvořit:

```kotlin
abstract class Doprava(val nazev: String) {
    abstract fun cena(kg: Int): Int
    fun nabidka(kg: Int) = "$nazev: ${cena(kg)} Kč"
}

class Posta : Doprava("Pošta") {
    override fun cena(kg: Int) = 60 + 10 * kg
}

fun main() {
    println(Posta().nabidka(5))
}
```
```vystup
Pošta: 110 Kč
```

## Delegování

Místo dědění můžeš práci předat jinému objektu. Slovem `by` to Kotlin zařídí sám:

```kotlin
interface Zapisovac {
    fun zapis(s: String)
}

class Konzole : Zapisovac {
    override fun zapis(s: String) = println(s)
}

class Sluzba(z: Zapisovac) : Zapisovac by z {
    fun pracuj() = zapis("pracuju")
}

fun main() {
    Sluzba(Konzole()).pracuj()
    val draha by lazy {
        println("počítám")
        42
    }
    println("start")
    println(draha + draha)
}
```
```vystup
pracuju
start
počítám
84
```

`by lazy` spočítá hodnotu až při prvním použití, a jen jednou.

> Nejdřív zvaž rozhraní a delegování. Dědění nech na případy, kdy potomek opravdu **je** druhem rodiče.

!! Zaměstnanci

Umožni od třídy `Zamestnanec` dědit a vytvoř `Vedouci` s prémií. Jeho `plat()` je plat rodiče plus prémie.

? `open class`, `open fun`, `override fun plat() = super.plat() + premie`

```start
class Zamestnanec(val jmeno: String, private val zaklad: Int) {
    fun plat() = zaklad
}

fun main() {
    for (z in listOf(Zamestnanec("Jan", 30000), Vedouci("Eva", 40000, 5000))) {
        println("${z.jmeno} ${z.plat()}")
    }
}
```
```reseni
open class Zamestnanec(val jmeno: String, private val zaklad: Int) {
    open fun plat() = zaklad
}

class Vedouci(jmeno: String, zaklad: Int, private val premie: Int) : Zamestnanec(jmeno, zaklad) {
    override fun plat() = super.plat() + premie
}

fun main() {
    for (z in listOf(Zamestnanec("Jan", 30000), Vedouci("Eva", 40000, 5000))) {
        println("${z.jmeno} ${z.plat()}")
    }
}
```
```vystup
Jan 30000
Eva 45000
```

!! Upozornění

Rozhraní `Odesilatel` má vlastnost `nazev` a hotovou metodu `posli(text)`, která vrátí `název: text`. Splň ho třídami `Email` a `Sms`. `Sms` text zkrátí na 5 znaků.

? V `Sms`: `override fun posli(text: String) = super.posli(text.take(5))`

```start
fun main() {
    for (o in listOf(Email(), Sms())) println(o.posli("Objednávka"))
}
```
```reseni
interface Odesilatel {
    val nazev: String
    fun posli(text: String) = "$nazev: $text"
}

class Email : Odesilatel {
    override val nazev = "E-mail"
}

class Sms : Odesilatel {
    override val nazev = "SMS"
    override fun posli(text: String) = super.posli(text.take(5))
}

fun main() {
    for (o in listOf(Email(), Sms())) println(o.posli("Objednávka"))
}
```
```vystup
E-mail: Objednávka
SMS: Objed
```

?? Co musí mít třída, aby z ní šlo dědit?
* `open` nebo `abstract`
- `public`
- `data`
= Ve výchozím stavu jsou třídy uzavřené.

?? Co udělá `by lazy { … }`?
- Spustí kód na pozadí
* Spočítá hodnotu při prvním použití
- Zpomalí program
= Další použití vezmou uložený výsledek.

?? Může mít rozhraní metodu s tělem?
* Ano
- Ne
- Jen jednu
= Třída ji převezme, nebo přepíše.

@ Kotlin naplno

=== kotlin-07-funkcionální-prvky 14

**Lambda** je funkce, kterou můžeš uložit nebo předat:

```kotlin
val secti: (Int, Int) -> Int = { a, b -> a + b }
val naDruhou = { x: Int -> x * x }
println("${secti(2, 3)} ${naDruhou(5)}")
```
```vystup
5 25
```

`(Int, Int) -> Int` je typ: bere dvě čísla, vrátí číslo. Výsledkem lambdy je její poslední výraz.

## Funkce vyššího řádu

Berou nebo vracejí jinou funkci:

```kotlin
fun opakuj(kolikrat: Int, akce: (Int) -> Unit) {
    for (i in 1..kolikrat) akce(i)
}

fun nasobic(n: Int): (Int) -> Int = { it * n }

fun jeSude(x: Int) = x % 2 == 0

fun main() {
    opakuj(3) { print("$it ") }
    println(nasobic(5)(4))
    println(listOf(1, 2, 3, 4).filter(::jeSude))
}
```
```vystup
1 2 3 20
[2, 4]
```

Je-li lambda poslední argument, píše se **za závorky**. `::jeSude` je odkaz na existující funkci.

## Rozšíření

Přidáš funkci cizímu typu, aniž bys ho měnil:

```kotlin
fun String.zkrat(max: Int) = if (length <= max) this else take(max) + "…"

val Int.kc: String
    get() = "$this Kč"

fun List<Int>.prumer() = if (isEmpty()) 0.0 else sum().toDouble() / size

fun main() {
    println("Programování".zkrat(7))
    println("${150.kc} ${listOf(1, 2).prumer()} ${emptyList<Int>().prumer()}")
}
```
```vystup
Program…
150 Kč 1.5 0.0
```

`this` je objekt, na kterém funkci voláš. K soukromým vlastnostem se nedostane.

## inline

Každá předaná lambda běžně vytvoří objekt. `inline` tělo funkce i lambdy vloží přímo na místo volání:

```kotlin
inline fun <T> zmer(nazev: String, blok: () -> T): T {
    val start = System.nanoTime()
    val vysledek = blok()
    val ms = (System.nanoTime() - start) / 1_000_000
    println("$nazev trvalo ${if (ms < 1000) "chvilku" else "dlouho"}")
    return vysledek
}

inline fun <reified T> List<Any>.jen() = filter { it is T }

fun main() {
    println(zmer("součet") { (1..1000).sum() })
    println(listOf(1, "a", 2.5, "b").jen<String>())
}
```
```vystup
součet trvalo chvilku
500500
[a, b]
```

`reified` u `inline` funkcí zpřístupní typ i za běhu.

>! `inline` dává smysl jen u funkcí, které berou lambdu. Jinde nic nezrychlí, jen zvětší program.

!! Rozšíření textu

Přidej typu `String` funkci `jePalindrom()`, která ignoruje velikost písmen a mezery.

? `val s = lowercase().replace(" ", ""); return s == s.reversed()`

```start
fun main() {
    for (t in listOf("Krk", "Kobyla ma maly bok", "Kotlin")) {
        println("$t: ${t.jePalindrom()}")
    }
}
```
```reseni
fun String.jePalindrom(): Boolean {
    val s = lowercase().replace(" ", "")
    return s == s.reversed()
}

fun main() {
    for (t in listOf("Krk", "Kobyla ma maly bok", "Kotlin")) {
        println("$t: ${t.jePalindrom()}")
    }
}
```
```vystup
Krk: true
Kobyla ma maly bok: true
Kotlin: false
```

!! Skládání funkcí

Napiš `sloz(f: (Int) -> Int, g: (Int) -> Int): (Int) -> Int`, která vrátí funkci nejdřív volající `f`, pak `g`.

? `= { g(f(it)) }`

```start
fun main() {
    val f = sloz({ it + 1 }, { it * 10 })
    println(f(4))
    println(listOf(0, 1).map(f))
}
```
```reseni
fun sloz(f: (Int) -> Int, g: (Int) -> Int): (Int) -> Int = { g(f(it)) }

fun main() {
    val f = sloz({ it + 1 }, { it * 10 })
    println(f(4))
    println(listOf(0, 1).map(f))
}
```
```vystup
50
[10, 20]
```

?? Co je `(String) -> Int`?
* Typ funkce, která bere text a vrací číslo
- Převod textu na číslo
- Lambda
= Lambda je hodnota takového typu.

?? Co je rozšiřující funkce?
- Funkce s mnoha parametry
* Funkce přidaná existujícímu typu zvenku
- Zděděná metoda
= Funguje i na typy, které jsi nenapsal.

?? Co znamená `::jeSude`?
- Zavolání funkce
* Odkaz na funkci
- Statická proměnná
= Dá se předat místo lambdy.

=== kotlin-08-scope-funkce 12

Pět krátkých funkcí spustí blok kódu nad objektem. Liší se dvěma věcmi: jak se objekt uvnitř jmenuje a co vrátí.

- `let`: objekt je `it`, vrátí **výsledek bloku**
- `run`: objekt je `this`, vrátí **výsledek bloku**
- `with`: jako `run`, objekt je argument
- `apply`: objekt je `this`, vrátí **objekt**
- `also`: objekt je `it`, vrátí **objekt**

## let: když není null

```kotlin
fun vypisDelku(t: String?) {
    t?.let { println("$it má ${it.length}") } ?: println("nic")
}

fun main() {
    vypisDelku("ahoj")
    vypisDelku(null)
}
```
```vystup
ahoj má 4
nic
```

>! Pozor na `?.let { … } ?: …`. Část za `?:` se spustí i tehdy, když `let` sám vrátí `null`. Kde na tom záleží, použij `if`.

## apply: nastavení objektu

```kotlin
class Okno {
    var titulek = ""
    var sirka = 0
    override fun toString() = "$titulek/$sirka"
}

val o = Okno().apply {
    titulek = "Kurzy"
    sirka = 800
}
println(o)
```
```vystup
Kurzy/800
```

## also: něco navíc

Řetěz pokračuje beze změny. Hodí se na výpis při ladění:

```kotlin
val vysledek = listOf(3, 1, 2)
    .sorted()
    .also { println("po seřazení: $it") }
    .map { it * 10 }
println(vysledek)
```
```vystup
po seřazení: [1, 2, 3]
[10, 20, 30]
```

## run a with

```kotlin
data class Kniha(val nazev: String, val stran: Int)
val k = Kniha("Babička", 280)

val popis = with(k) { "$nazev ($stran stran)" }
val dlouha = k.run { stran > 300 }
println("$popis $dlouha")
```
```vystup
Babička (280 stran) false
```

Dál existuje `takeIf { … }`: vrátí objekt, když podmínka platí, jinak `null`.

```kotlin
val vstup = "  42 "
println(vstup.trim().takeIf { it.isNotEmpty() }?.toInt() ?: 0)
```
```vystup
42
```

> Nevnořuj je do sebe. Ve třetím `it` se už nevyzná nikdo, ani ty za měsíc.

!! Nastavení přes apply

Přepiš vytvoření objektu na jediný výraz s `apply`. V proměnné `p` bude hotový profil.

? `val p = Profil().apply { jmeno = "Eva"; vek = 16 }`

```start
class Profil {
    var jmeno = ""
    var vek = 0
}

fun main() {
    val p = Profil()
    println("${p.jmeno} ${p.vek}")
}
```
```reseni
class Profil {
    var jmeno = ""
    var vek = 0
}

fun main() {
    val p = Profil().apply {
        jmeno = "Eva"
        vek = 16
    }
    println("${p.jmeno} ${p.vek}")
}
```
```vystup
Eva 16
```

!! E-mail bez pádu

Funkce `domena(email: String?)` má vrátit část za zavináčem velkými písmeny, nebo `neznámá`. Použij `?.let` a `takeIf`.

? `email?.takeIf { "@" in it }?.let { it.substringAfter("@").uppercase() } ?: "neznámá"`

```start
fun domena(email: String?): String = email!!.substringAfter("@")

fun main() {
    println(domena("eva@example.com"))
    println(domena("bez zavináče"))
    println(domena(null))
}
```
```reseni
fun domena(email: String?): String =
    email?.takeIf { "@" in it }
        ?.let { it.substringAfter("@").uppercase() }
        ?: "neznámá"

fun main() {
    println(domena("eva@example.com"))
    println(domena("bez zavináče"))
    println(domena(null))
}
```
```vystup
EXAMPLE.COM
neznámá
neznámá
```

?? Co vrátí `apply`?
- Výsledek bloku
* Původní objekt
- `Unit`
= Proto se hodí na nastavení nového objektu.

?? Kdy se provede `x?.let { … }`?
* Jen když `x` není `null`
- Vždy
- Jen když `x` je `null`
= Uvnitř je `it` už zaručeně nenulové.

?? Kterou funkci zvolíš na výpis uprostřed řetězu?
- `let`
* `also`
- `with`
= Vrátí objekt beze změny a řetěz pokračuje.

=== kotlin-09-coroutines-základy 15

**Korutina** je úloha, která umí čekat, aniž by blokovala vlákno. Aplikace během stahování nezamrzne a server zvládne tisíce klientů.

Korutiny jsou v knihovně `kotlinx-coroutines-core`, v projektu ji přidej do `build.gradle.kts`:

```kotlin nespoustet
dependencies {
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.10.2")
}
```

```kotlin
import kotlinx.coroutines.*

suspend fun stahni(co: String): String {
    delay(100)
    return "staženo $co"
}

fun main() = runBlocking {
    launch {
        println(stahni("lekce"))
    }
    println("mezitím běžím dál")
}
```
```vystup
mezitím běžím dál
staženo lekce
```

- `suspend` funkce umí čekat a volat ji jde jen z korutiny
- `delay` počká bez blokování vlákna
- `launch` spustí korutinu na pozadí
- `runBlocking` propojí běžný svět s korutinami, používá se v `main` a v testech

## async: výsledek později

```kotlin
import kotlinx.coroutines.*
import kotlin.system.measureTimeMillis

suspend fun cena(n: Int): Int {
    delay(200)
    return n * 10
}

fun main() = runBlocking {
    val ms = measureTimeMillis {
        val a = async { cena(1) }
        val b = async { cena(2) }
        println(a.await() + b.await())
    }
    println(if (ms < 390) "běželo zároveň" else "běželo po sobě")
}
```
```vystup
30
běželo zároveň
```

>! `async { … }.await()` hned za sebou nic nezrychlí. Nejdřív spusť všechny, potom na ně čekej.

## Rodina korutin

Korutiny tvoří strom. Rodič čeká na všechny děti, a když jedna selže, ostatní se zruší. Žádná se neztratí:

```kotlin
import kotlinx.coroutines.*

suspend fun nacti() = coroutineScope {
    launch { delay(30); println("první") }
    launch { delay(60); println("druhý") }
    "spuštěno"
}

fun main() = runBlocking {
    val s = nacti()
    println("$s a oba hotové")
}
```
```vystup
první
druhý
spuštěno a oba hotové
```

## Zrušení a limit

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    val uloha = launch {
        try {
            repeat(100) { delay(20) }
        } finally {
            println("uklízím")
        }
    }
    delay(50)
    uloha.cancelAndJoin()
    println(withTimeoutOrNull(50) { delay(500); "hotovo" } ?: "vypršel čas")
}
```
```vystup
uklízím
vypršel čas
```

## Kde poběží

- `Dispatchers.Main` hlavní vlákno, kreslení na Androidu
- `Dispatchers.IO` síť a soubory
- `Dispatchers.Default` výpočty

Přepneš přes `withContext(Dispatchers.IO) { … }`.

>! Neblokuj korutinu přes `Thread.sleep`. A výjimku `CancellationException` nespolkni v obecném `catch`, zrušení by přestalo fungovat.

!! Souběžné ceny

Načti ceny všech tří věcí zároveň a vypiš součet. Použij `async` a `awaitAll`.

? `zbozi.map { async { cena(it) } }.awaitAll().sum()`

```start
import kotlinx.coroutines.*

suspend fun cena(nazev: String): Int {
    delay(50)
    return nazev.length * 10
}

fun main() = runBlocking {
    val zbozi = listOf("pero", "sešit", "batoh")
    println(zbozi)
}
```
```reseni
import kotlinx.coroutines.*

suspend fun cena(nazev: String): Int {
    delay(50)
    return nazev.length * 10
}

fun main() = runBlocking {
    val zbozi = listOf("pero", "sešit", "batoh")
    println(zbozi.map { async { cena(it) } }.awaitAll().sum())
}
```
```vystup
140
```

!! S limitem

Napiš `suspend fun sLimitem(ms: Long): String`, která zavolá `pomala()` a při překročení limitu vrátí `vypršel čas`.

? `withTimeoutOrNull(ms) { pomala() } ?: "vypršel čas"`

```start
import kotlinx.coroutines.*

suspend fun pomala(): String {
    delay(200)
    return "data"
}

fun main() = runBlocking {
    println(sLimitem(1500))
    println(sLimitem(20))
}
```
```reseni
import kotlinx.coroutines.*

suspend fun pomala(): String {
    delay(200)
    return "data"
}

suspend fun sLimitem(ms: Long): String =
    withTimeoutOrNull(ms) { pomala() } ?: "vypršel čas"

fun main() = runBlocking {
    println(sLimitem(1500))
    println(sLimitem(20))
}
```
```vystup
data
vypršel čas
```

?? Odkud jde zavolat `suspend` funkci?
- Odkudkoli
* Z korutiny nebo jiné `suspend` funkce
- Jen z `main`
= Běžný kód s korutinami propojí `runBlocking`.

?? Čím se liší `launch` a `async`?
* `async` vrátí výsledek přes `await`
- `launch` je rychlejší
- `async` běží vždy v jiném vlákně
= `launch` je na práci bez výsledku.

?? Proč `delay` místo `Thread.sleep`?
- Je přesnější
* Neblokuje vlákno, mohou v něm běžet jiné korutiny
- Kratší zápis
= Blokované hlavní vlákno znamená zamrzlou aplikaci.

=== kotlin-10-flow 14

`suspend` funkce vrátí jednu hodnotu. **Flow** jich vydává víc postupně:

```kotlin
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun odpocet(od: Int): Flow<Int> = flow {
    for (i in od downTo 1) {
        emit(i)
        delay(20)
    }
}

fun main() = runBlocking {
    odpocet(3).collect { print("$it ") }
    println("start")
}
```
```vystup
3 2 1 start
```

`emit` hodnotu vydá, `collect` je přijímá. Flow je **studený**: dokud ho někdo nesbírá, nedělá nic. Každý sběratel ho spustí znovu od začátku.

## Operátory

Stejné jako u kolekcí:

```kotlin
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val v = (1..10).asFlow()
        .filter { it % 2 == 1 }
        .map { it * it }
        .take(3)
        .toList()
    println(v)

    flow {
        emit(1)
        error("výpadek")
    }
        .catch { emit(-1) }
        .onCompletion { println("konec") }
        .collect { println(it) }
}
```
```vystup
[1, 9, 25]
1
-1
konec
```

Užitečné jsou i `debounce` (počkej, až uživatel dopíše) a `combine` (spoj dva zdroje).

## StateFlow: současný stav

Drží vždy **jednu aktuální** hodnotu. Nový sběratel ji hned dostane. V Androidu z něj čte obrazovka:

```kotlin
import kotlinx.coroutines.flow.*

class Pocitadlo {
    private val _stav = MutableStateFlow(0)
    val stav: StateFlow<Int> = _stav.asStateFlow()

    fun zvys() = _stav.update { it + 1 }
}

fun main() {
    val p = Pocitadlo()
    repeat(3) { p.zvys() }
    println(p.stav.value)
}
```
```vystup
3
```

Měnitelná verze je soukromá, ven jde jen ta ke čtení. Stav pak mění jediné místo.

## SharedFlow: události

Rozešle událost všem, kdo zrovna poslouchají. Hodí se na jednorázové zprávy, třeba „uloženo“:

```kotlin
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val udalosti = MutableSharedFlow<String>()
    val posluchac = launch {
        udalosti.take(2).collect { println("slyším: $it") }
    }
    delay(50)
    udalosti.emit("uloženo")
    udalosti.emit("odesláno")
    posluchac.join()
}
```
```vystup
slyším: uloženo
slyším: odesláno
```

>! `collect` na `StateFlow` nebo `SharedFlow` **nikdy neskončí**. Kód pod ním se neprovede. Spusť ho ve vlastním `launch`.

!! Teploměr

Z flow teplot propusť jen hodnoty nad 25, změň je na text `horko: X` a vypiš.

? `teploty().filter { it > 25 }.map { "horko: $it" }.collect { println(it) }`

```start
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun teploty() = flowOf(21, 27, 24, 30)

fun main() = runBlocking {
    teploty().collect { println(it) }
}
```
```reseni
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun teploty() = flowOf(21, 27, 24, 30)

fun main() = runBlocking {
    teploty()
        .filter { it > 25 }
        .map { "horko: $it" }
        .collect { println(it) }
}
```
```vystup
horko: 27
horko: 30
```

!! Košík jako stav

Doplň třídu `Kosik` o soukromý `MutableStateFlow` se seznamem, veřejný `polozky` jen ke čtení a metodu `pridej`.

? `_polozky.update { it + nazev }` vytvoří nový seznam.

```start
import kotlinx.coroutines.flow.*

class Kosik {
}

fun main() {
    val k = Kosik()
    k.pridej("pero")
    k.pridej("sešit")
    println(k.polozky.value)
}
```
```reseni
import kotlinx.coroutines.flow.*

class Kosik {
    private val _polozky = MutableStateFlow(emptyList<String>())
    val polozky: StateFlow<List<String>> = _polozky.asStateFlow()

    fun pridej(nazev: String) = _polozky.update { it + nazev }
}

fun main() {
    val k = Kosik()
    k.pridej("pero")
    k.pridej("sešit")
    println(k.polozky.value)
}
```
```vystup
[pero, sešit]
```

?? Kdy se spustí kód uvnitř `flow { … }`?
- Hned
* Až když ho někdo sbírá přes `collect`
- Při prvním `emit`
= Říká se tomu studený tok.

?? Co dostane nový sběratel `StateFlow`?
* Hned aktuální hodnotu
- Celou historii
- Nic, dokud se něco nezmění
= Proto se hodí na stav obrazovky.

?? Proč je `MutableStateFlow` soukromý?
- Je pomalejší
* Aby stav měnilo jen jedno místo
- Jinak nejde přeložit
= Ostatní dostanou verzi jen ke čtení.

@ Server a projekt

=== kotlin-11-ktor-základy 14

**Ktor** je framework od JetBrains pro servery a webová API. Projekt si připravíš na start.ktor.io.

```kotlin nespoustet
import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*
import io.ktor.server.response.*
import io.ktor.server.routing.*

fun main() {
    embeddedServer(Netty, port = 8080) {
        routing {
            get("/") {
                call.respondText("Ahoj z Ktoru")
            }
        }
    }.start(wait = true)
}
```

Každý požadavek běží ve vlastní korutině, uvnitř tedy můžeš volat `suspend` funkce.

## Adresy a parametry

```kotlin nespoustet
routing {
    route("/kurzy") {
        get {
            val jazyk = call.request.queryParameters["jazyk"] ?: "cs"
            call.respond(sluzba.vsechny(jazyk))
        }
        get("/{id}") {
            val id = call.parameters["id"]?.toIntOrNull()
                ?: return@get call.respond(HttpStatusCode.BadRequest, "neplatné id")
            val kurz = sluzba.najdi(id)
                ?: return@get call.respond(HttpStatusCode.NotFound)
            call.respond(kurz)
        }
        post {
            val vstup = call.receive<NovyKurz>()
            call.respond(HttpStatusCode.Created, sluzba.vytvor(vstup))
        }
    }
}
```

`return@get` ukončí jen tento blok. Vzor `?: return@get` pěkně vyřeší chyby hned na začátku.

## JSON

Přidej plugin a označ třídy:

```kotlin nespoustet
@Serializable
data class Kurz(val id: Int, val nazev: String)

fun Application.module() {
    install(ContentNegotiation) {
        json()
    }
}
```

`call.respond(kurz)` pak pošle JSON a `call.receive<NovyKurz>()` ho přečte.

>! Bez nainstalovaného `ContentNegotiation` skončí `call.respond(objekt)` chybou 406.

## Závislosti

Službu předej jako parametr. V testu tam dáš jinou:

```kotlin
interface Hodiny {
    fun hodina(): Int
}

class Pozdrav(private val hodiny: Hodiny) {
    fun text() = if (hodiny.hodina() < 12) "Dobré ráno" else "Dobrý den"
}

class PevneHodiny(private val h: Int) : Hodiny {
    override fun hodina() = h
}

fun main() {
    println(Pozdrav(PevneHodiny(8)).text())
    println(Pozdrav(PevneHodiny(15)).text())
}
```
```vystup
Dobré ráno
Dobrý den
```

Na malý projekt to stačí. Ve větším skládání převezme knihovna **Koin**: `val sluzba by inject<KurzyService>()`.

## Test

```kotlin nespoustet
@Test
fun `neznámý kurz vrátí 404`() = testApplication {
    application { module() }
    assertEquals(HttpStatusCode.NotFound, client.get("/kurzy/999").status)
}
```

!![fill:kotlin] Adresa zdraví

Napiš blok, který na `GET /zdravi` odpoví textem `ok`. Piš ho na tři řádky.

? `get("/zdravi") { call.respondText("ok") }`

```reseni
get("/zdravi") {
    call.respondText("ok")
}
```
```prijmi
/get\("\/zdravi"\) ?\{\s*call\.respond(Text)?\("ok"\)\s*\}/
```

!! Ověření vstupu

Napiš `over(v: NovyKurz): List<String>`, která vrátí seznam chyb: prázdný název `název je povinný`, cena pod nulou `cena nesmí být záporná`. Prázdný seznam znamená v pořádku.

? `buildList { if (v.nazev.isBlank()) add("…") }`

```start
data class NovyKurz(val nazev: String, val cena: Int)

fun over(v: NovyKurz): List<String> = emptyList()

fun main() {
    println(over(NovyKurz("Kotlin", 0)))
    println(over(NovyKurz(" ", -5)))
}
```
```reseni
data class NovyKurz(val nazev: String, val cena: Int)

fun over(v: NovyKurz): List<String> = buildList {
    if (v.nazev.isBlank()) add("název je povinný")
    if (v.cena < 0) add("cena nesmí být záporná")
}

fun main() {
    println(over(NovyKurz("Kotlin", 0)))
    println(over(NovyKurz(" ", -5)))
}
```
```vystup
[]
[název je povinný, cena nesmí být záporná]
```

?? Co udělá `return@get`?
- Ukončí server
* Ukončí zpracování tohoto požadavku
- Zopakuje požadavek
= Vrací se jen z daného bloku.

?? K čemu je `ContentNegotiation`?
* Převádí objekty na JSON a zpět
- Překládá texty
- Ověřuje heslo
= Třídy musí mít `@Serializable`.

?? Proč předávat službu parametrem?
- Je to povinné
* V testu ji vyměníš za jednoduchou verzi
- Server se rychleji spustí
= Funguje i bez knihovny.

=== kotlin-12-malý-projekt 60

Postavíš API na poznámky: seznam, hledání, vytvoření, úprava a smazání.

## Návrh

- `GET /poznamky?hledat=…` seznam
- `GET /poznamky/{id}` jedna, nebo 404
- `POST /poznamky` vytvoří, vrátí 201
- `PUT /poznamky/{id}` upraví
- `DELETE /poznamky/{id}` smaže, vrátí 204

Vrstvy: **adresy** (Ktor) → **služba** (pravidla) → **úložiště** (paměť nebo databáze). Pravidla vyzkoušíš bez serveru.

## Výsledek místo výjimky

Služba vrátí jednu z vyjmenovaných možností a adresa ji převede na kód odpovědi:

```kotlin
sealed interface Vysledek<out T>
data class Ok<T>(val data: T) : Vysledek<T>
data class Neplatne(val chyby: List<String>) : Vysledek<Nothing>
data object Nenalezeno : Vysledek<Nothing>

fun kod(v: Vysledek<*>) = when (v) {
    is Ok -> 200
    is Neplatne -> 400
    Nenalezeno -> 404
}

fun main() {
    println(listOf(Ok("data"), Neplatne(listOf("prázdný text")), Nenalezeno).map(::kod))
}
```
```vystup
[200, 400, 404]
```

Přidáš-li další možnost, překladač si řekne o její kód.

## Adresy

```kotlin nespoustet
fun Route.poznamky(sluzba: PoznamkyService) = route("/poznamky") {
    get {
        call.respond(sluzba.hledej(call.request.queryParameters["hledat"]))
    }
    post {
        when (val v = sluzba.vytvor(call.receive())) {
            is Ok -> call.respond(HttpStatusCode.Created, v.data)
            is Neplatne -> call.respond(HttpStatusCode.BadRequest, v.chyby)
            Nenalezeno -> call.respond(HttpStatusCode.NotFound)
        }
    }
}
```

>! Server obsluhuje požadavky zároveň. Obyčejná `mutableMapOf` to nesnese, v paměťové verzi použij `ConcurrentHashMap` a `AtomicInteger`.

## Postup

1. Služba (první cvičení) a hledání (druhé).
2. Adresy v Ktoru podle ukázky.
3. Testy: služba samostatně, adresy přes `testApplication`.
4. Databáze: SQLite s knihovnou Exposed.
5. Přihlášení, aby každý viděl jen své poznámky.

!! 1. Služba poznámek

Doplň `PoznamkyService`: `vytvor(text)` vrátí poznámku s dalším id (od 1), pro prázdný text `null`. `uprav(id, text)` vrátí upravenou, nebo `null`. `smaz(id)` vrátí, jestli existovala.

? Mapa id → poznámka. Úprava: `poznamky[id]?.copy(text = text)?.also { poznamky[id] = it }`

```start
data class Poznamka(val id: Int, val text: String)

class PoznamkyService {
}

fun main() {
    val s = PoznamkyService()
    println(s.vytvor("Nákup"))
    println(s.vytvor("  "))
    println(s.vytvor("Úklid"))
    println(s.uprav(2, "Velký úklid"))
    println(s.uprav(9, "x"))
    println("${s.smaz(1)} ${s.smaz(1)}")
    println(s.vytvor("Běh"))
}
```
```reseni
data class Poznamka(val id: Int, val text: String)

class PoznamkyService {
    private val poznamky = mutableMapOf<Int, Poznamka>()
    private var posledniId = 0

    fun vytvor(text: String): Poznamka? {
        if (text.isBlank()) return null
        return Poznamka(++posledniId, text).also { poznamky[it.id] = it }
    }

    fun uprav(id: Int, text: String): Poznamka? =
        poznamky[id]?.copy(text = text)?.also { poznamky[id] = it }

    fun smaz(id: Int): Boolean = poznamky.remove(id) != null
}

fun main() {
    val s = PoznamkyService()
    println(s.vytvor("Nákup"))
    println(s.vytvor("  "))
    println(s.vytvor("Úklid"))
    println(s.uprav(2, "Velký úklid"))
    println(s.uprav(9, "x"))
    println("${s.smaz(1)} ${s.smaz(1)}")
    println(s.vytvor("Běh"))
}
```
```vystup
Poznamka(id=1, text=Nákup)
null
Poznamka(id=2, text=Úklid)
Poznamka(id=2, text=Velký úklid)
null
true false
Poznamka(id=3, text=Běh)
```

!! 2. Hledání

Napiš `hledej(poznamky, dotaz: String?)`. Bez dotazu vrátí vše, jinak jen poznámky obsahující dotaz bez ohledu na velikost písmen. Nejnovější (nejvyšší id) jsou vždy první.

? `it.text.contains(dotaz, ignoreCase = true)` a `sortedByDescending { it.id }`

```start
data class Poznamka(val id: Int, val text: String)

fun hledej(poznamky: List<Poznamka>, dotaz: String?): List<Poznamka> = poznamky

fun main() {
    val p = listOf(Poznamka(1, "Koupit mléko"), Poznamka(2, "Běh"), Poznamka(3, "MLÉKO došlo"))
    println(hledej(p, "mléko").map { it.id })
    println(hledej(p, null).map { it.id })
    println(hledej(p, "kino").map { it.id })
}
```
```reseni
data class Poznamka(val id: Int, val text: String)

fun hledej(poznamky: List<Poznamka>, dotaz: String?): List<Poznamka> =
    poznamky
        .filter { dotaz == null || it.text.contains(dotaz, ignoreCase = true) }
        .sortedByDescending { it.id }

fun main() {
    val p = listOf(Poznamka(1, "Koupit mléko"), Poznamka(2, "Běh"), Poznamka(3, "MLÉKO došlo"))
    println(hledej(p, "mléko").map { it.id })
    println(hledej(p, null).map { it.id })
    println(hledej(p, "kino").map { it.id })
}
```
```vystup
[3, 1]
[3, 2, 1]
[]
```

?? Výhoda `sealed` výsledku proti výjimkám?
* Překladač ohlídá, že adresa vyřeší každou možnost
- Je kratší
- Výjimky v Kotlinu nejsou
= Zapomenutý případ nejde přeložit.

?? Proč oddělit službu od adres?
- Ktor to vyžaduje
* Pravidla jde testovat bez serveru
- Kvůli rychlosti
= A stejná pravidla použije třeba i mobilní aplikace.

?? Proč na serveru nestačí `mutableMapOf`?
- Je moc malá
* Mění ji víc požadavků zároveň
- Neumí čísla
= Použij `ConcurrentHashMap`, nebo databázi.
