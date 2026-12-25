@ Základy jazyka

=== java-01-úvod-do-javy 11

Java pohání bankovní systémy, velké weby i aplikace pro Android. Kód se nejdřív **přeloží** a překladač přitom odhalí spoustu chyb ještě před spuštěním.

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Ahoj, světe!");
    }
}
```
```vystup
Ahoj, světe!
```

- vše je uvnitř třídy (`class`)
- program začíná metodou `main`
- `System.out.println` vypíše text a přejde na nový řádek, `System.out.print` nepřejde
- příkaz končí středníkem

## Od kódu ke spuštění

1. Napíšeš `Main.java`.
2. `javac Main.java` ho přeloží na **bajtkód** `Main.class`.
3. `java Main` ho spustí ve **virtuálním stroji** (JVM).

Bajtkód je stejný pro Windows, Mac i Linux, liší se jen JVM. Malý program spustíš i jedním krokem: `java Main.java`.

## Co nainstalovat

**JDK** obsahuje překladač i JVM. Stáhni ho z adoptium.net, stačí verze 17 nebo novější. Pohodlně se píše v IntelliJ IDEA Community. Ověření: `java -version`.

> Další ukázky vynechávají obal se třídou a metodou `main`. Když si je budeš zkoušet, vlož je dovnitř `main`.

```java
// poznámka na jeden řádek
/* poznámka
   na více řádků */
System.out.println(3 + 4);
System.out.println("3 + 4 = " + (3 + 4));
```
```vystup
7
3 + 4 = 7
```

>! Název souboru se musí shodovat s názvem veřejné třídy, včetně velikosti písmen. Třída `Main` patří do `Main.java`.

!! První program

Vypiš tři řádky: `Učím se Javu`, `10 * 5 = 50` (výsledek spočítej) a `Hotovo`.

? Text a číslo spojí `+`, výpočet dej do závorek.

```start
public class Main {
    public static void main(String[] args) {
        System.out.println("Učím se Javu");
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        System.out.println("Učím se Javu");
        System.out.println("10 * 5 = " + (10 * 5));
        System.out.println("Hotovo");
    }
}
```
```vystup
Učím se Javu
10 * 5 = 50
Hotovo
```

!![fill:bash] Přelož program

Napiš příkaz, který přeloží soubor `Hra.java` do bajtkódu.

? Překladač se jmenuje `javac`.

```reseni
javac Hra.java
```

?? Co dělá JVM?
- Překládá Javu na bajtkód
* Spouští bajtkód na konkrétním počítači
- Kreslí okna
= Překládá `javac`.

?? Kde program začíná?
- Na prvním řádku souboru
* V metodě `main`
- V konstruktoru
= Její hlavička je vždy `public static void main(String[] args)`.

?? Co potřebuješ k psaní programů?
* JDK
- Jen prohlížeč
- Docker
= JDK obsahuje překladač i virtuální stroj.

=== java-02-proměnné-a-typy 12

Java chce znát typ každé proměnné předem:

```java
int vek = 16;
double cena = 99.90;
boolean aktivni = true;
char znamka = 'A';
long obyvatel = 8_200_000_000L;
String jmeno = "Eva";
System.out.println(jmeno + " " + vek + " " + cena + " " + aktivni + " " + znamka + " " + obyvatel);
```
```vystup
Eva 16 99.9 true A 8200000000
```

- `int` celé číslo do dvou miliard, `long` větší (na konci `L`)
- `double` desetinné, `boolean` pravda nebo nepravda
- `char` jeden znak v **jednoduchých** uvozovkách
- `String` text ve **dvojitých**

Malá písmena mají jednoduché (primitivní) typy. `String` je třída, proto velké S.

## var a final

```java
var mesto = "Brno";
final double DPH = 0.21;
System.out.println(mesto.length() + " " + 100 * DPH);
```
```vystup
4 21.0
```

`var` nechá typ odvodit, pak už se ale nemění. `final` zakáže proměnnou změnit.

## Převody

```java
int pocet = Integer.parseInt("42");
double d = pocet;
int zpet = (int) 9.99;
String text = String.valueOf(pocet);
System.out.println(pocet + 1 + " " + d + " " + zpet + " " + text + 1);
```
```vystup
43 42.0 9 421
```

Převod na `int` desetinnou část **uřízne**, nezaokrouhlí. Zaokrouhluje `Math.round`.

## Obalové třídy

Ke každému jednoduchému typu existuje třída: `Integer`, `Double`, `Boolean`. Potřebují je kolekce a umí být `null`.

>! Texty porovnávej metodou `equals`, ne `==`. Dvě rovnítka zjišťují, jestli jde o **tentýž objekt** v paměti.

```java
String a = "ahoj";
String b = new String("ahoj");
System.out.println((a == b) + " " + a.equals(b));
```
```vystup
false true
```

!! Účtenka

Doplň proměnné vhodných typů: název `Káva`, cena 45.5, kusů 3. Vypiš `Káva: 136.5 Kč` a na druhý řádek celou částku bez haléřů pomocí převodu na `int`.

? Celková cena je `cena * kusu`, převod `(int) celkem`.

```start
public class Main {
    public static void main(String[] args) {
        String nazev = "Káva";
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        String nazev = "Káva";
        double cena = 45.5;
        int kusu = 3;
        double celkem = cena * kusu;
        System.out.println(nazev + ": " + celkem + " Kč");
        System.out.println((int) celkem);
    }
}
```
```vystup
Káva: 136.5 Kč
136
```

!! Texty z formuláře

Ve dvou textech jsou čísla. Vypiš jejich součet jako číslo a pak, jestli jsou texty stejné.

? `Integer.parseInt` a `equals`.

```start
public class Main {
    public static void main(String[] args) {
        String a = "15";
        String b = "27";
        System.out.println(a + b);
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        String a = "15";
        String b = "27";
        System.out.println(Integer.parseInt(a) + Integer.parseInt(b));
        System.out.println(a.equals(b));
    }
}
```
```vystup
42
false
```

?? Kolik je `(int) 7.9`?
- 8
* 7
- Chyba
= Desetinná část se uřízne.

?? Jak porovnat obsah dvou textů?
- `a == b`
* `a.equals(b)`
- `a.same(b)`
= `==` porovnává, jestli jde o tentýž objekt.

?? Co udělá `var x = 5;`?
* Proměnná bude mít typ `int`
- Proměnná může mít jakýkoli typ
- Vytvoří globální proměnnou
= Typ se odvodí z hodnoty a dál se nemění.

=== java-03-operátory-a-vstup 12

```java
System.out.println(7 / 2);
System.out.println(7 / 2.0);
System.out.println(7 % 2);
int x = 5;
x += 3;
x++;
System.out.println(x);
System.out.println(Math.pow(2, 10) + " " + Math.sqrt(81) + " " + Math.max(3, 8));
```
```vystup
3
3.5
1
9
1024.0 9.0 8
```

>! Dvě celá čísla dají celé číslo: `7 / 2` je 3. Pro přesný výsledek musí být aspoň jedno desetinné.

## Čtení z klávesnice

```java vstup=Eva|16
Scanner vstup = new Scanner(System.in);
System.out.println("Jak se jmenuješ?");
String jmeno = vstup.nextLine();
System.out.println("Kolik ti je?");
int vek = Integer.parseInt(vstup.nextLine());
System.out.println(jmeno + ", za rok ti bude " + (vek + 1));
```
```vystup
Jak se jmenuješ?
Kolik ti je?
Eva, za rok ti bude 17
```

Na začátek souboru patří `import java.util.Scanner;`. Existuje i `nextInt()`, ale nechá za sebou nepřečtený konec řádku a následující `nextLine()` vrátí prázdno. Čti proto celé řádky a čísla převáděj.

## Formátovaný výpis

```java
String zbozi = "Káva";
double cena = 45.5;
System.out.println(String.format(Locale.US, "%s stojí %.2f Kč", zbozi, cena));
System.out.println(String.format("%05d|%-8s|%8s|", 42, "vlevo", "vpravo"));
```
```vystup
Káva stojí 45.50 Kč
00042|vlevo   |  vpravo|
```

`%s` text, `%d` celé číslo, `%.2f` dvě desetinná místa, `%n` nový řádek. Rovnou vypisuje `System.out.printf(…)`.

> `Locale.US` zajistí desetinnou tečku. Bez něj záleží na nastavení počítače a v Česku vyjde čárka.

!! Kolik minut

Načti počet minut a vypiš ho jako `H h M min`, pro 135 tedy `2 h 15 min`.

? Hodiny jsou `minuty / 60`, zbytek `minuty % 60`.

```start
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner vstup = new Scanner(System.in);
        int minuty = Integer.parseInt(vstup.nextLine());
    }
}
```
```reseni
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner vstup = new Scanner(System.in);
        int minuty = Integer.parseInt(vstup.nextLine());
        System.out.println(minuty / 60 + " h " + minuty % 60 + " min");
    }
}
```
```vstup
135
```
```vystup
2 h 15 min
```

!! Průměr

Načti dvě celá čísla na dvou řádcích a vypiš jejich průměr na jedno desetinné místo s tečkou.

? Děl číslem `2.0` a použij `String.format(Locale.US, "%.1f", …)`.

```start
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner vstup = new Scanner(System.in);
    }
}
```
```reseni
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner vstup = new Scanner(System.in);
        int a = Integer.parseInt(vstup.nextLine());
        int b = Integer.parseInt(vstup.nextLine());
        System.out.println(String.format(Locale.US, "%.1f", (a + b) / 2.0));
    }
}
```
```vstup
7
4
```
```vystup
5.5
```

?? Kolik je v Javě `9 / 2`?
- 4.5
* 4
- 5
= Obě čísla jsou celá, proto i výsledek.

?? Proč číst čísla přes `nextLine` a `parseInt`?
- Je to kratší
* `nextInt` nechá ve vstupu konec řádku a další čtení se rozbije
- `nextInt` neexistuje
= Celý řádek se přečte vždy i s koncem.

?? Co znamená `%.2f`?
* Desetinné číslo na dvě místa
- Dvě čísla
- Text o dvou znacích
= Celé číslo se formátuje přes `%d`.

=== java-04-podmínky 11

```java
int body = 76;
if (body >= 90) {
    System.out.println("výborně");
} else if (body >= 60) {
    System.out.println("prošel");
} else {
    System.out.println("neprošel");
}
```
```vystup
prošel
```

`&&` a zároveň, `||` nebo, `!` opak. Druhá část se vyhodnotí, jen když je potřeba. Proto je bezpečné `text != null && text.length() > 3`.

## Krátká volba

```java
int kusu = 1;
System.out.println(kusu + (kusu == 1 ? " kus" : " kusů"));
```
```vystup
1 kus
```

## switch

Moderní podoba se šipkou vrací hodnotu a nepotřebuje `break`:

```java
String den = "sobota";
String typ = switch (den) {
    case "sobota", "neděle" -> "víkend";
    case "pátek" -> "skoro víkend";
    default -> "pracovní den";
};
System.out.println(typ);
```
```vystup
víkend
```

Když větev potřebuje víc příkazů, dej je do složených závorek a hodnotu vrať přes `yield`.

Starší zápis s dvojtečkou vypadá takto. Bez `break` by pokračoval i do další větve:

```java
int mesic = 2;
switch (mesic) {
    case 2:
        System.out.println("únor");
        break;
    default:
        System.out.println("jiný");
}
```
```vystup
únor
```

>! Středník za podmínkou, `if (x > 5);`, tělo od podmínky odpojí. To se pak provede vždy.

!! Vstupné

Načti věk a vypiš cenu: do 6 let `zdarma`, do 18 let `80 Kč`, od 65 let `60 Kč`, ostatní `120 Kč`. Hranice: šestiletý už platí 80, osmnáctiletý 120.

? `if (vek < 6) … else if (vek < 18) … else if (vek >= 65) …`

```start
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        int vek = Integer.parseInt(new Scanner(System.in).nextLine());
    }
}
```
```reseni
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        int vek = Integer.parseInt(new Scanner(System.in).nextLine());
        if (vek < 6) {
            System.out.println("zdarma");
        } else if (vek < 18) {
            System.out.println("80 Kč");
        } else if (vek >= 65) {
            System.out.println("60 Kč");
        } else {
            System.out.println("120 Kč");
        }
    }
}
```
```vstup
18
```
```vystup
120 Kč
```

!! Dny v měsíci

Pomocí `switch` se šipkou urči počet dní v měsíci (rok není přestupný) a vypiš ho pro měsíce 2, 4 a 12, každý na řádek.

? `case 4, 6, 9, 11 -> 30;`

```start
public class Main {
    public static void main(String[] args) {
        for (int mesic : new int[]{2, 4, 12}) {
            System.out.println(mesic);
        }
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        for (int mesic : new int[]{2, 4, 12}) {
            int dni = switch (mesic) {
                case 2 -> 28;
                case 4, 6, 9, 11 -> 30;
                default -> 31;
            };
            System.out.println(dni);
        }
    }
}
```
```vystup
28
30
31
```

?? Co vrátí `5 > 3 ? "a" : "b"`?
* `"a"`
- `"b"`
- `true`
= Podmínka platí, vybere se hodnota před dvojtečkou.

?? Potřebuje `switch` se šipkou `break`?
- Ano
* Ne
- Jen u čísel
= Do další větve nepokračuje.

?? Spadne `t != null && t.length() > 3`, když je `t` null?
- Ano
* Ne, druhá část se vůbec nevyhodnotí
- Jen někdy
= Výsledek `&&` je po nepravdivé první části jasný.

=== java-05-smyčky 11

```java
for (int i = 1; i <= 3; i++) {
    System.out.print(i + " ");
}
System.out.println();

int n = 100;
while (n > 10) {
    n /= 2;
}
System.out.println(n);

int pokus = 0;
do {
    pokus++;
} while (pokus < 3);
System.out.println(pokus);
```
```vystup
1 2 3 
6
3
```

- `for` když znáš počet opakování
- `while` dokud platí podmínka
- `do … while` proběhne vždy aspoň jednou

## Procházení

```java
String[] jmena = {"Eva", "Jan", "Iva"};
for (String jmeno : jmena) {
    System.out.print(jmeno + " ");
}
```
```vystup
Eva Jan Iva
```

Čti „pro každé jméno v poli jmena“. Když potřebuješ pořadí, použij běžné `for`.

## break a continue

```java
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) continue;
    if (i > 7) break;
    System.out.print(i + " ");
}
```
```vystup
1 3 5 7
```

`continue` přeskočí zbytek kola, `break` smyčku ukončí. U vnořených smyček ukončí jen tu vnitřní.

>! Nekonečná smyčka: v těle `while` se musí měnit něco, na čem závisí podmínka. Program zastavíš přes Ctrl+C.

!! Součet lichých

Spočítej součet všech lichých čísel od 1 do 99 a vypiš ho.

? Začni na 1 a přičítej 2: `i += 2`.

```start
public class Main {
    public static void main(String[] args) {
        int soucet = 0;
        System.out.println(soucet);
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        int soucet = 0;
        for (int i = 1; i <= 99; i += 2) {
            soucet += i;
        }
        System.out.println(soucet);
    }
}
```
```vystup
2500
```

!! Pyramida

Vypiš pyramidu z hvězdiček o čtyřech patrech: první řádek má tři mezery a jednu hvězdičku, poslední sedm hvězdiček.

? V patře `p` je `4 - p` mezer a `2 * p - 1` hvězdiček. `"*".repeat(n)` text zopakuje.

```start
public class Main {
    public static void main(String[] args) {
        for (int p = 1; p <= 4; p++) {
            System.out.println("*");
        }
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        for (int p = 1; p <= 4; p++) {
            System.out.println(" ".repeat(4 - p) + "*".repeat(2 * p - 1));
        }
    }
}
```
```vystup
   *
  ***
 *****
*******
```

?? Která smyčka proběhne vždy aspoň jednou?
- `for`
- `while`
* `do … while`
= Podmínku kontroluje až na konci.

?? Co udělá `break` ve vnitřní ze dvou smyček?
* Ukončí jen vnitřní
- Ukončí obě
- Ukončí program
= Vnější pokračuje dalším kolem.

?? Kdy nestačí `for (String j : jmena)`?
- Když je pole dlouhé
* Když potřebuješ pořadí prvku
- Když jsou v poli texty
= Potom použij `for` s indexem.

=== java-06-pole-a-stringy 14

Pole má pevnou délku a prvky jednoho typu:

```java
int[] znamky = {2, 1, 3};
znamky[0] = 1;
int[] nuly = new int[4];
System.out.println(znamky[0] + " " + znamky.length + " " + nuly[3]);

Arrays.sort(znamky);
System.out.println(Arrays.toString(znamky));
int[][] mrizka = {{1, 2}, {3, 4}};
System.out.println(mrizka[1][0]);
```
```vystup
1 3 0
[1, 1, 3]
3
```

Čísluje se od nuly. Přístup za konec vyhodí `ArrayIndexOutOfBoundsException`. Třída `Arrays` potřebuje `import java.util.Arrays;`.

>! `System.out.println(znamky)` vypíše nesmysl jako `[I@1b6d3586`. Použij `Arrays.toString`.

## Texty

```java
String s = "  Programování v Javě ";
s = s.strip();
System.out.println(s.length() + " " + s.toUpperCase());
System.out.println(s.charAt(0) + " " + s.substring(0, 7) + " " + s.indexOf("Javě"));
System.out.println(s.replace("Javě", "Kotlinu") + " " + s.contains("Prog"));
String[] slova = s.split(" ");
System.out.println(slova.length + " " + String.join("-", slova));
```
```vystup
19 PROGRAMOVÁNÍ V JAVĚ
P Program 15
Programování v Kotlinu true
3 Programování-v-Javě
```

Text je **neměnný**. Metody původní nemění, vracejí nový. Samotné `s.strip();` tedy nic neudělá.

## StringBuilder

Skládání textu ve smyčce přes `+` vytváří v každém kole nový text. `StringBuilder` se mění na místě:

```java
StringBuilder sb = new StringBuilder();
for (char c = 'a'; c <= 'e'; c++) {
    sb.append(c);
}
System.out.println(sb + " " + sb.reverse());
```
```vystup
abcde edcba
```

Víceřádkový text zapíšeš mezi trojité uvozovky `"""`.

!! Nejvyšší teplota

V poli teplot najdi nejvyšší hodnotu a její pořadí (od nuly). Vypiš `max 27 na pozici 3`.

? Začni s `max = 0` jako **pozicí** a porovnávej `teploty[i] > teploty[max]`.

```start
public class Main {
    public static void main(String[] args) {
        int[] teploty = {18, 21, 19, 27, 25};
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        int[] teploty = {18, 21, 19, 27, 25};
        int max = 0;
        for (int i = 1; i < teploty.length; i++) {
            if (teploty[i] > teploty[max]) {
                max = i;
            }
        }
        System.out.println("max " + teploty[max] + " na pozici " + max);
    }
}
```
```vystup
max 27 na pozici 3
```

!! Palindrom

Pro každé slovo z pole vypiš `slovo: ano`, pokud se čte stejně zepředu i zezadu (velikost písmen ignoruj), jinak `slovo: ne`.

? `new StringBuilder(s).reverse().toString()` a `equals`.

```start
public class Main {
    public static void main(String[] args) {
        String[] slova = {"Krk", "Java", "Anna"};
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        String[] slova = {"Krk", "Java", "Anna"};
        for (String slovo : slova) {
            String s = slovo.toLowerCase();
            boolean stejne = s.equals(new StringBuilder(s).reverse().toString());
            System.out.println(slovo + ": " + (stejne ? "ano" : "ne"));
        }
    }
}
```
```vystup
Krk: ano
Java: ne
Anna: ano
```

?? Co udělá samotný příkaz `s.toUpperCase();`?
- Změní `s` na velká písmena
* Nic, výsledek se zahodí
- Vypíše text
= Musíš ho uložit: `s = s.toUpperCase();`.

?? Jaký je poslední index pole o délce 5?
- 5
* 4
- -1
= Čísluje se od nuly.

?? K čemu je `StringBuilder`?
* K rychlému skládání textu po částech
- Ke čtení souborů
- K překladu
= Na rozdíl od `String` se mění na místě.

@ Objekty

=== java-07-oop-třídy 14

```java
class Ucet {
    private final String majitel;
    private int zustatek;

    Ucet(String majitel, int pocatek) {
        this.majitel = majitel;
        this.zustatek = pocatek;
    }

    void vloz(int kc) {
        if (kc <= 0) {
            throw new IllegalArgumentException("Vklad musí být kladný");
        }
        zustatek += kc;
    }

    int getZustatek() {
        return zustatek;
    }

    @Override
    public String toString() {
        return majitel + ": " + zustatek + " Kč";
    }
}

Ucet ucet = new Ucet("Eva", 100);
ucet.vloz(50);
System.out.println(ucet.getZustatek());
System.out.println(ucet);
```
```vystup
150
Eva: 150 Kč
```

- **vlastnosti** (fields) drží data, **metody** s nimi pracují
- **konstruktor** má jméno třídy a spustí se při `new`
- `this` je tento objekt, tady rozliší vlastnost od parametru
- `private` je přístupné jen uvnitř třídy, `public` odkudkoli
- `toString` určuje, jak se objekt vypíše

Metoda před jménem uvádí typ výsledku, `void` znamená žádný.

## Statické členy

Patří třídě, ne objektu:

```java
public class Main {
    static int naDruhou(int x) {
        return x * x;
    }

    public static void main(String[] args) {
        System.out.println(naDruhou(5) + " " + Math.abs(-3));
    }
}
```
```vystup
25 3
```

`main` je statická, proto z ní přímo voláš jen statické metody.

## Record

Třída, která jen nese data. Konstruktor, čtení, `equals` i `toString` dostaneš zadarmo:

```java
record Bod(int x, int y) {
    double vzdalenost() {
        return Math.sqrt(x * x + y * y);
    }
}
Bod b = new Bod(3, 4);
System.out.println(b + " " + b.x() + " " + b.vzdalenost() + " " + b.equals(new Bod(3, 4)));
```
```vystup
Bod[x=3, y=4] 3 5.0 true
```

Record se nedá měnit.

!! Obdélník

Napiš třídu `Obdelnik` se soukromými rozměry, konstruktorem a metodami `obsah()`, `obvod()` a `jeCtverec()`.

? Metoda `boolean jeCtverec()` vrátí `a == b`.

```start
public class Main {
    public static void main(String[] args) {
        Obdelnik o = new Obdelnik(3, 4);
        System.out.println(o.obsah() + " " + o.obvod() + " " + o.jeCtverec());
        System.out.println(new Obdelnik(5, 5).jeCtverec());
    }
}

class Obdelnik {
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        Obdelnik o = new Obdelnik(3, 4);
        System.out.println(o.obsah() + " " + o.obvod() + " " + o.jeCtverec());
        System.out.println(new Obdelnik(5, 5).jeCtverec());
    }
}

class Obdelnik {
    private final int a;
    private final int b;

    Obdelnik(int a, int b) {
        this.a = a;
        this.b = b;
    }

    int obsah() {
        return a * b;
    }

    int obvod() {
        return 2 * (a + b);
    }

    boolean jeCtverec() {
        return a == b;
    }
}
```
```vystup
12 14 false
true
```

!! Počítadlo

Třída `Pocitadlo` začíná na nule. `zvys()` přičte 1, ale nejvýš do zadaného maxima, `vynuluj()` vrátí nulu, `getHodnota()` hodnotu.

? `if (hodnota < maximum) hodnota++;`

```start
public class Main {
    public static void main(String[] args) {
        Pocitadlo p = new Pocitadlo(3);
        for (int i = 0; i < 5; i++) p.zvys();
        System.out.println(p.getHodnota());
        p.vynuluj();
        p.zvys();
        System.out.println(p.getHodnota());
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        Pocitadlo p = new Pocitadlo(3);
        for (int i = 0; i < 5; i++) p.zvys();
        System.out.println(p.getHodnota());
        p.vynuluj();
        p.zvys();
        System.out.println(p.getHodnota());
    }
}

class Pocitadlo {
    private final int maximum;
    private int hodnota;

    Pocitadlo(int maximum) {
        this.maximum = maximum;
    }

    void zvys() {
        if (hodnota < maximum) {
            hodnota++;
        }
    }

    void vynuluj() {
        hodnota = 0;
    }

    int getHodnota() {
        return hodnota;
    }
}
```
```vystup
3
1
```

?? Co je konstruktor?
* Kód, který se spustí při vytvoření objektu
- Metoda `main`
- Typ proměnné
= Jmenuje se stejně jako třída a nemá návratový typ.

?? Proč dělat vlastnosti `private`?
- Program je rychlejší
* Změní je jen metody třídy, a ty ohlídají pravidla
- Jinak je nejde vypsat
= Říká se tomu zapouzdření.

?? K čemu se hodí `record`?
- K nahrávání zvuku
* Na neměnná data bez psaní zbytečného kódu
- K dědění
= Konstruktor, čtení i porovnání má hotové.

=== java-08-oop-dědičnost 13

```java
class Zvire {
    protected final String jmeno;

    Zvire(String jmeno) {
        this.jmeno = jmeno;
    }

    String zvuk() {
        return "...";
    }

    String predstav() {
        return jmeno + " dělá " + zvuk();
    }
}

class Pes extends Zvire {
    Pes(String jmeno) {
        super(jmeno);
    }

    @Override
    String zvuk() {
        return "haf";
    }
}

System.out.println(new Zvire("Něco").predstav());
System.out.println(new Pes("Rek").predstav());
```
```vystup
Něco dělá ...
Rek dělá haf
```

- `extends` převezme vlastnosti i metody rodiče
- `super(…)` zavolá konstruktor rodiče, musí být první
- `super.zvuk()` zavolá původní metodu
- `@Override` ohlídá, že metodu rodiče opravdu přepisuješ
- `protected` je dostupné i potomkům

Metoda `predstav` je napsaná jen u rodiče, a přesto zavolá správný `zvuk()`.

## final

`final class` nejde rozšířit, `final` metodu nejde přepsat.

## Object

Každá třída dědí z `Object`. Odtud pochází `toString`, `equals` a `hashCode`. Když přepíšeš `equals`, přepiš i `hashCode`, jinak se objekt v `HashMap` ztratí.

>! Dědičnost znamená „**je** druhem“. Pes je zvíře. Auto není motor, auto motor **má**, takže patří do vlastnosti. Skládání bývá lepší volba než dědění.

!! Zaměstnanci

Od třídy `Zamestnanec` odvoď `Vedouci`, který má navíc prémii. Jeho `plat()` je plat rodiče plus prémie, použij `super.plat()`.

? Konstruktor: `super(jmeno, zaklad); this.premie = premie;`

```start
public class Main {
    public static void main(String[] args) {
        Zamestnanec[] lide = {new Zamestnanec("Jan", 30000), new Vedouci("Eva", 40000, 5000)};
        for (Zamestnanec z : lide) {
            System.out.println(z.jmeno + " " + z.plat());
        }
    }
}

class Zamestnanec {
    protected final String jmeno;
    protected final int zaklad;

    Zamestnanec(String jmeno, int zaklad) {
        this.jmeno = jmeno;
        this.zaklad = zaklad;
    }

    int plat() {
        return zaklad;
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        Zamestnanec[] lide = {new Zamestnanec("Jan", 30000), new Vedouci("Eva", 40000, 5000)};
        for (Zamestnanec z : lide) {
            System.out.println(z.jmeno + " " + z.plat());
        }
    }
}

class Zamestnanec {
    protected final String jmeno;
    protected final int zaklad;

    Zamestnanec(String jmeno, int zaklad) {
        this.jmeno = jmeno;
        this.zaklad = zaklad;
    }

    int plat() {
        return zaklad;
    }
}

class Vedouci extends Zamestnanec {
    private final int premie;

    Vedouci(String jmeno, int zaklad, int premie) {
        super(jmeno, zaklad);
        this.premie = premie;
    }

    @Override
    int plat() {
        return super.plat() + premie;
    }
}
```
```vystup
Jan 30000
Eva 45000
```

!! Rovnost objektů

Doplň do třídy `Kniha` metody `equals` a `hashCode` tak, aby se knihy rovnaly podle ISBN. Množina pak bude mít dva prvky.

? `o instanceof Kniha k && isbn.equals(k.isbn)` a `isbn.hashCode()`.

```start
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Set<Kniha> knihy = new HashSet<>();
        knihy.add(new Kniha("111", "Babička"));
        knihy.add(new Kniha("111", "Babička, 2. vydání"));
        knihy.add(new Kniha("222", "Máj"));
        System.out.println(knihy.size());
    }
}

class Kniha {
    private final String isbn;
    private final String nazev;

    Kniha(String isbn, String nazev) {
        this.isbn = isbn;
        this.nazev = nazev;
    }
}
```
```reseni
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Set<Kniha> knihy = new HashSet<>();
        knihy.add(new Kniha("111", "Babička"));
        knihy.add(new Kniha("111", "Babička, 2. vydání"));
        knihy.add(new Kniha("222", "Máj"));
        System.out.println(knihy.size());
    }
}

class Kniha {
    private final String isbn;
    private final String nazev;

    Kniha(String isbn, String nazev) {
        this.isbn = isbn;
        this.nazev = nazev;
    }

    @Override
    public boolean equals(Object o) {
        return o instanceof Kniha k && isbn.equals(k.isbn);
    }

    @Override
    public int hashCode() {
        return isbn.hashCode();
    }
}
```
```vystup
2
```

?? Co musí být první v konstruktoru potomka?
- `this()`
* Volání `super(…)`
- `return`
= Vynechat ho jde, jen když má rodič konstruktor bez parametrů.

?? K čemu je `@Override`?
* Překladač ohlídá, že metodu rodiče opravdu přepisuješ
- Zrychlí metodu
- Zakáže dědění
= Překlep v názvu by jinak potichu vytvořil novou metodu.

?? Kdy je dědičnost špatná volba?
- Když rodič má metody
* Když věc jinou „má“, a ne „je jejím druhem“
- Vždy
= Auto má motor, proto patří motor do vlastnosti.

=== java-09-oop-polymorfismus 14

**Polymorfismus**: stejné volání, různé chování podle skutečného objektu.

```java
interface Tvar {
    double obsah();

    default String popis() {
        return getClass().getSimpleName() + " " + obsah();
    }
}

record Ctverec(double a) implements Tvar {
    public double obsah() {
        return a * a;
    }
}

record Obdelnik(double a, double b) implements Tvar {
    public double obsah() {
        return a * b;
    }
}

List<Tvar> tvary = List.of(new Ctverec(2), new Obdelnik(3, 4));
for (Tvar t : tvary) {
    System.out.println(t.popis());
}
```
```vystup
Ctverec 4.0
Obdelnik 12.0
```

**Interface** je seznam metod, které třída slíbí. Nový tvar přidáš, aniž bys změnil smyčku. Třída může splnit víc rozhraní, ale rodiče má jen jednoho. Metoda `default` má v rozhraní i tělo.

## Abstraktní třída

Rozpracovaný základ se společnými daty. Nejde z ní vytvořit objekt:

```java
abstract class Platba {
    protected final int castka;

    Platba(int castka) {
        this.castka = castka;
    }

    abstract int poplatek();

    int celkem() {
        return castka + poplatek();
    }
}

class Dobirka extends Platba {
    Dobirka(int castka) {
        super(castka);
    }

    int poplatek() {
        return 40;
    }
}
System.out.println(new Dobirka(500).celkem());
```
```vystup
540
```

Rozhraní, když popisuješ **schopnost**. Abstraktní třída, když potomci sdílejí data a kód.

## instanceof

Ověří typ a rovnou připraví proměnnou:

```java
Object[] veci = {"ahoj", 42, 3.5};
for (Object o : veci) {
    if (o instanceof String s) {
        System.out.println("text, délka " + s.length());
    } else if (o instanceof Integer i && i > 40) {
        System.out.println("velké číslo " + i);
    } else {
        System.out.println("něco jiného");
    }
}
```
```vystup
text, délka 4
velké číslo 42
něco jiného
```

>! Dlouhá řada `instanceof` obvykle znamená, že chování patří do metody samotných tříd.

!! Upozornění

Vytvoř rozhraní `Odesilatel` s metodou `String posli(String text)` a třídy `Email` (`E-mail: TEXT`) a `Sms` (`SMS: ` a nejvýš prvních 10 znaků). Pošli text oběma.

? `text.substring(0, Math.min(10, text.length()))`

```start
import java.util.*;

public class Main {
    public static void main(String[] args) {
        for (Odesilatel o : List.of(new Email(), new Sms())) {
            System.out.println(o.posli("Objednávka odeslána"));
        }
    }
}

interface Odesilatel {
}
```
```reseni
import java.util.*;

public class Main {
    public static void main(String[] args) {
        for (Odesilatel o : List.of(new Email(), new Sms())) {
            System.out.println(o.posli("Objednávka odeslána"));
        }
    }
}

interface Odesilatel {
    String posli(String text);
}

class Email implements Odesilatel {
    public String posli(String text) {
        return "E-mail: " + text;
    }
}

class Sms implements Odesilatel {
    public String posli(String text) {
        return "SMS: " + text.substring(0, Math.min(10, text.length()));
    }
}
```
```vystup
E-mail: Objednávka odeslána
SMS: Objednávka
```

!! Doprava

Abstraktní třída `Doprava` má abstraktní `int cena(int kg)` a hotovou `String nabidka(int kg)`, která vrátí `NÁZEV: CENA Kč`. Potomci: `Posta` 60 + 10 za kg, `Kuryr` vždy 150.

? Název předej konstruktoru rodiče: `super("Pošta")`.

```start
import java.util.*;

public class Main {
    public static void main(String[] args) {
        for (Doprava d : List.of(new Posta(), new Kuryr())) {
            System.out.println(d.nabidka(5));
        }
    }
}
```
```reseni
import java.util.*;

public class Main {
    public static void main(String[] args) {
        for (Doprava d : List.of(new Posta(), new Kuryr())) {
            System.out.println(d.nabidka(5));
        }
    }
}

abstract class Doprava {
    private final String nazev;

    Doprava(String nazev) {
        this.nazev = nazev;
    }

    abstract int cena(int kg);

    String nabidka(int kg) {
        return nazev + ": " + cena(kg) + " Kč";
    }
}

class Posta extends Doprava {
    Posta() {
        super("Pošta");
    }

    int cena(int kg) {
        return 60 + 10 * kg;
    }
}

class Kuryr extends Doprava {
    Kuryr() {
        super("Kurýr");
    }

    int cena(int kg) {
        return 150;
    }
}
```
```vystup
Pošta: 110 Kč
Kurýr: 150 Kč
```

?? Kolik rozhraní může třída splnit?
- Jedno
* Libovolně mnoho
- Dvě
= Rodičovská třída je naopak jen jedna.

?? Co nejde s abstraktní třídou?
- Mít vlastnosti
* Vytvořit z ní objekt přes `new`
- Mít konstruktor
= Konstruktor má, volají ho potomci.

?? Co udělá `o instanceof String s`?
* Ověří typ a uloží hodnotu do proměnné `s`
- Převede `o` na text
- Porovná dva texty
= Proměnná `s` platí jen tam, kde test uspěl.

@ Kolekce a chyby

=== java-10-kolekce 14

Pole má pevnou délku. Kolekce rostou podle potřeby. Potřebují `import java.util.*;`.

## List: seznam v pořadí

```java
List<String> ukoly = new ArrayList<>();
ukoly.add("nákup");
ukoly.add("úklid");
ukoly.add(0, "snídaně");
ukoly.remove("nákup");
System.out.println(ukoly + " " + ukoly.size() + " " + ukoly.get(1) + " " + ukoly.contains("úklid"));

List<Integer> cisla = new ArrayList<>(List.of(5, 2, 8));
Collections.sort(cisla);
System.out.println(cisla);
```
```vystup
[snídaně, úklid] 2 úklid true
[2, 5, 8]
```

V lomených závorkách je typ prvků, a to vždy třída: `Integer`, ne `int`. `List.of(…)` vytvoří seznam, který **nejde měnit**.

## Map: klíč a hodnota

```java
Map<String, Integer> sklad = new HashMap<>();
sklad.put("pero", 10);
sklad.put("sešit", 4);
sklad.put("pero", 12);
System.out.println(sklad.get("pero") + " " + sklad.get("guma") + " " + sklad.getOrDefault("guma", 0));

Map<Character, Integer> pocty = new TreeMap<>();
for (char c : "abrakadabra".toCharArray()) {
    pocty.merge(c, 1, Integer::sum);
}
for (Map.Entry<Character, Integer> e : pocty.entrySet()) {
    System.out.print(e.getKey() + "=" + e.getValue() + " ");
}
```
```vystup
12 null 0
a=5 b=2 d=1 k=1 r=2
```

`merge` uloží 1, a když klíč už existuje, hodnoty sečte. `HashMap` pořadí nezaručuje, `TreeMap` řadí podle klíče, `LinkedHashMap` drží pořadí vložení.

## Set: bez opakování

```java
Set<String> stitky = new TreeSet<>(List.of("java", "web"));
System.out.println(stitky.add("java") + " " + stitky.add("api") + " " + stitky);
```
```vystup
false true [api, java, web]
```

## Mazání při procházení

>! Odebrat prvek uvnitř `for (… : seznam)` skončí výjimkou `ConcurrentModificationException`. Použij `removeIf`, nebo iterátor.

```java
List<Integer> n = new ArrayList<>(List.of(1, 2, 3, 4));
n.removeIf(x -> x % 2 == 0);
System.out.println(n);

Iterator<Integer> it = n.iterator();
while (it.hasNext()) {
    if (it.next() == 1) it.remove();
}
System.out.println(n);
```
```vystup
[1, 3]
[3]
```

!! Počítání slov

Spočítej výskyty slov ve větě a vypiš je podle abecedy jako `slovo: počet`.

? `TreeMap` a `merge(slovo, 1, Integer::sum)`.

```start
import java.util.*;

public class Main {
    public static void main(String[] args) {
        String veta = "pes a kocka a pes";
    }
}
```
```reseni
import java.util.*;

public class Main {
    public static void main(String[] args) {
        String veta = "pes a kocka a pes";
        Map<String, Integer> pocty = new TreeMap<>();
        for (String slovo : veta.split(" ")) {
            pocty.merge(slovo, 1, Integer::sum);
        }
        for (Map.Entry<String, Integer> e : pocty.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}
```
```vystup
a: 2
kocka: 1
pes: 2
```

!! Společní kamarádi

Ze dvou seznamů vypiš společná jména bez opakování, seřazená, ve tvaru `[Eva, Jan]`.

? `new TreeSet<>(a)` a metoda `retainAll(b)`.

```start
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> a = List.of("Jan", "Eva", "Iva", "Jan");
        List<String> b = List.of("Eva", "Petr", "Jan");
    }
}
```
```reseni
import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> a = List.of("Jan", "Eva", "Iva", "Jan");
        List<String> b = List.of("Eva", "Petr", "Jan");
        Set<String> spolecni = new TreeSet<>(a);
        spolecni.retainAll(b);
        System.out.println(spolecni);
    }
}
```
```vystup
[Eva, Jan]
```

?? Co vrátí `mapa.get(klic)`, když klíč chybí?
- Výjimku
* `null`
- Nulu
= Bezpečnější je `getOrDefault`.

?? Proč nejde napsat `List<int>`?
* Kolekce ukládají jen objekty, proto `Integer`
- Seznam umí jen texty
- Chybí import
= Převod mezi `int` a `Integer` proběhne sám.

?? Která mapa řadí podle klíče?
- `HashMap`
* `TreeMap`
- `ArrayList`
= `LinkedHashMap` drží pořadí vložení.

=== java-11-výjimky 13

```java
try {
    int cislo = Integer.parseInt("12a");
    System.out.println(cislo);
} catch (NumberFormatException e) {
    System.out.println("Tohle není číslo: " + e.getMessage());
} finally {
    System.out.println("proběhne vždy");
}
```
```vystup
Tohle není číslo: For input string: "12a"
proběhne vždy
```

Druhy výjimek zachytíš víc: `catch (A | B e)`, nebo několika bloky od konkrétní k obecné.

## Kontrolované a nekontrolované

- **Nekontrolované** (`RuntimeException` a potomci): chyba v programu, například `NullPointerException`, `IllegalArgumentException`. Překladač je nehlídá.
- **Kontrolované** (`IOException`, `SQLException`): může za ně okolí. Musíš je zachytit, nebo přiznat slovem `throws`.

```java
import java.io.IOException;
import java.nio.file.*;

public class Main {
    static String nacti(String soubor) throws IOException {
        return Files.readString(Path.of(soubor));
    }

    public static void main(String[] args) {
        try {
            System.out.println(nacti("neexistuje.txt"));
        } catch (IOException e) {
            System.out.println("Nešlo načíst: " + e.getMessage());
        }
    }
}
```
```vystup
Nešlo načíst: neexistuje.txt
```

`throw` výjimku vyhodí, `throws` v hlavičce upozorní, že metoda ji vyhodit může.

## Vlastní výjimka

```java
class NedostatekException extends RuntimeException {
    final int chybi;

    NedostatekException(int chybi) {
        super("Chybí " + chybi + " Kč");
        this.chybi = chybi;
    }
}

int zustatek = 100;
int cena = 250;
try {
    if (cena > zustatek) throw new NedostatekException(cena - zustatek);
} catch (NedostatekException e) {
    System.out.println(e.getMessage() + " / " + e.chybi);
}
```
```vystup
Chybí 150 Kč / 150
```

## try s prostředky

Soubor nebo spojení otevřené v závorkách se zavře samo, i po chybě:

```java
import java.io.*;

try (BufferedReader r = new BufferedReader(new StringReader("první\ndruhý"))) {
    System.out.println(r.readLine());
}
```
```vystup
první
```

>! Prázdný `catch` chybu schová. Aspoň ji vypiš přes `e.printStackTrace()`.

!! Sečti, co jde

Z pole textů sečti ty, které jsou čísla. Pro ostatní vypiš `Přeskakuji: TEXT`. Nakonec vypiš součet.

? `try` patří **dovnitř** smyčky.

```start
public class Main {
    public static void main(String[] args) {
        String[] vstupy = {"10", "abc", "5", ""};
        int soucet = 0;
        System.out.println(soucet);
    }
}
```
```reseni
public class Main {
    public static void main(String[] args) {
        String[] vstupy = {"10", "abc", "5", ""};
        int soucet = 0;
        for (String s : vstupy) {
            try {
                soucet += Integer.parseInt(s);
            } catch (NumberFormatException e) {
                System.out.println("Přeskakuji: " + s);
            }
        }
        System.out.println(soucet);
    }
}
```
```vystup
Přeskakuji: abc
Přeskakuji: 
15
```

!! Kontrola věku

Vytvoř výjimku `NeplatnyVekException` (potomek `RuntimeException`) a metodu `over(int vek)`, která ji pro věk mimo 0 až 130 vyhodí se zprávou `Neplatný věk: X`. Pro 20 a -5 vypiš `ok`, nebo zprávu.

? `throw new NeplatnyVekException(vek);` a v konstruktoru `super("Neplatný věk: " + vek);`

```start
public class Main {
    static void over(int vek) {
    }

    public static void main(String[] args) {
        for (int vek : new int[]{20, -5}) {
            over(vek);
            System.out.println("ok");
        }
    }
}
```
```reseni
public class Main {
    static void over(int vek) {
        if (vek < 0 || vek > 130) {
            throw new NeplatnyVekException(vek);
        }
    }

    public static void main(String[] args) {
        for (int vek : new int[]{20, -5}) {
            try {
                over(vek);
                System.out.println("ok");
            } catch (NeplatnyVekException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class NeplatnyVekException extends RuntimeException {
    NeplatnyVekException(int vek) {
        super("Neplatný věk: " + vek);
    }
}
```
```vystup
ok
Neplatný věk: -5
```

?? Čím se liší `throw` a `throws`?
* `throw` výjimku vyhodí, `throws` na ni v hlavičce upozorní
- Ničím
- `throws` výjimku zachytí
= Zachytává ji `catch`.

?? Kterou výjimku musíš ošetřit povinně?
- `NullPointerException`
* `IOException`
- `ArithmeticException`
= Kontrolované výjimky hlídá překladač.

?? Co zařídí `try (var r = …)`?
- Opakuje pokus
* Prostředek se na konci sám zavře
- Zrychlí čtení
= Funguje pro vše, co má rozhraní `AutoCloseable`.

=== java-12-stream-api 15

Stream zpracuje kolekci jako výrobní linka: data tečou jednotlivými kroky.

```java
List<Integer> cisla = List.of(5, 2, 8, 1, 9, 4);
List<Integer> vysledek = cisla.stream()
    .filter(n -> n % 2 == 0)
    .map(n -> n * 10)
    .sorted()
    .toList();
System.out.println(vysledek);
System.out.println(cisla.stream().reduce(0, Integer::sum));
```
```vystup
[20, 40, 80]
29
```

- `filter` propustí prvky, které splní podmínku
- `map` každý prvek změní
- `sorted`, `distinct`, `limit(3)` seřadí, odstraní opakování, omezí
- `toList`, `count`, `forEach`, `reduce` linku ukončí. Bez nich se **nic neprovede**.

Původní seznam zůstane beze změny.

## Čísla

```java
int[] body = {12, 7, 15};
IntSummaryStatistics st = Arrays.stream(body).summaryStatistics();
System.out.println(st.getSum() + " " + st.getMax() + " " + st.getMin());
System.out.println(IntStream.rangeClosed(1, 5).sum());
System.out.println(Stream.of("a", "bb", "ccc").mapToInt(String::length).average().getAsDouble());
```
```vystup
34 15 7
15
2.0
```

## collect

```java
record Produkt(String nazev, String druh, int cena) {}
List<Produkt> sklad = List.of(
    new Produkt("pero", "psaní", 45), new Produkt("tužka", "psaní", 15), new Produkt("batoh", "tašky", 890));

System.out.println(sklad.stream().map(Produkt::nazev).collect(Collectors.joining(", ")));
Map<String, Long> pocty = sklad.stream()
    .collect(Collectors.groupingBy(Produkt::druh, TreeMap::new, Collectors.counting()));
System.out.println(pocty);
System.out.println(sklad.stream().sorted(Comparator.comparing(Produkt::cena).reversed()).findFirst().get().nazev());
```
```vystup
pero, tužka, batoh
{psaní=2, tašky=1}
batoh
```

## Optional

„Možná hodnota, možná nic.“ Lepší než `null`, protože na prázdný případ nezapomeneš:

```java
Optional<String> nalez = Stream.of("Eva", "Jan").filter(j -> j.startsWith("X")).findFirst();
System.out.println(nalez.isPresent() + " " + nalez.orElse("nikdo"));
System.out.println(Optional.of("Eva").map(String::toUpperCase).orElse("nikdo"));
```
```vystup
false nikdo
EVA
```

>! `get()` na prázdném `Optional` vyhodí výjimku. Použij `orElse`, `orElseThrow` nebo `ifPresent`.

!! Zpracuj jména

Ze seznamu vyber jména delší než 3 znaky, převeď je na velká písmena, seřaď a vypiš oddělená čárkou a mezerou.

? `filter`, `map(String::toUpperCase)`, `sorted`, `Collectors.joining(", ")`

```start
import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<String> jmena = List.of("Petr", "Eva", "Marie", "Jan", "Adam");
        System.out.println(jmena);
    }
}
```
```reseni
import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        List<String> jmena = List.of("Petr", "Eva", "Marie", "Jan", "Adam");
        System.out.println(jmena.stream()
            .filter(j -> j.length() > 3)
            .map(String::toUpperCase)
            .sorted()
            .collect(Collectors.joining(", ")));
    }
}
```
```vystup
ADAM, MARIE, PETR
```

!! Útrata podle druhu

Pro nákupy vypiš součet cen podle druhu (`TreeMap`) a na druhý řádek nejdražší nákup.

? `Collectors.groupingBy(Nakup::druh, TreeMap::new, Collectors.summingInt(Nakup::cena))`

```start
import java.util.*;
import java.util.stream.*;

public class Main {
    record Nakup(String druh, int cena) {}

    public static void main(String[] args) {
        List<Nakup> nakupy = List.of(new Nakup("jidlo", 120), new Nakup("doprava", 40),
            new Nakup("jidlo", 85), new Nakup("kino", 200));
    }
}
```
```reseni
import java.util.*;
import java.util.stream.*;

public class Main {
    record Nakup(String druh, int cena) {}

    public static void main(String[] args) {
        List<Nakup> nakupy = List.of(new Nakup("jidlo", 120), new Nakup("doprava", 40),
            new Nakup("jidlo", 85), new Nakup("kino", 200));
        Map<String, Integer> soucty = nakupy.stream()
            .collect(Collectors.groupingBy(Nakup::druh, TreeMap::new, Collectors.summingInt(Nakup::cena)));
        System.out.println(soucty);
        System.out.println(nakupy.stream().max(Comparator.comparing(Nakup::cena)).orElseThrow());
    }
}
```
```vystup
{doprava=40, jidlo=205, kino=200}
Nakup[druh=kino, cena=200]
```

?? Změní `stream().filter(…)` původní seznam?
- Ano
* Ne
- Jen `ArrayList`
= Výsledek si musíš uložit.

?? Proč se nic nestane po `s.stream().map(x -> x + 1);`?
* Chybí ukončovací krok, například `toList()`
- `map` potřebuje dva parametry
- Seznam je prázdný
= Mezikroky se provedou až s ukončením.

?? Co vrátí `Optional.empty().orElse("nic")`?
- `null`
* `"nic"`
- Výjimku
= Výjimku by vyhodilo `get()`.

@ Pokročilá Java

=== java-13-lambda-a-metody 13

**Lambda** je funkce bez jména, kterou jde uložit nebo předat:

```java
Function<Integer, Integer> naDruhou = x -> x * x;
BiFunction<Integer, Integer, Integer> soucet = (a, b) -> a + b;
Predicate<String> dlouhy = s -> s.length() > 5;
Supplier<String> pozdrav = () -> "ahoj";
Consumer<String> vypis = s -> System.out.println("> " + s);

System.out.println(naDruhou.apply(5) + " " + soucet.apply(2, 3) + " " + dlouhy.test("Java"));
vypis.accept(pozdrav.get());
```
```vystup
25 5 false
> ahoj
```

- `Function<A, B>` vezme A, vrátí B
- `Predicate<A>` vrátí ano nebo ne
- `Supplier<B>` nic nebere, vrátí B
- `Consumer<A>` vezme A, nic nevrátí

Jsou v balíčku `java.util.function`.

## Funkční rozhraní

Každé rozhraní s jednou abstraktní metodou jde zapsat lambdou, i tvoje vlastní:

```java
@FunctionalInterface
interface Sleva {
    int pouzij(int cena);
}
Sleva polovina = c -> c / 2;
Sleva stovka = c -> Math.max(0, c - 100);
for (Sleva s : List.of(polovina, stovka)) {
    System.out.print(s.pouzij(300) + " ");
}
```
```vystup
150 200
```

## Odkaz na metodu

Když lambda jen volá jednu metodu, zkrať ji dvojtečkami:

```java
List<String> jmena = new ArrayList<>(List.of("Petr", "Eva", "Adam"));
jmena.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));
jmena.forEach(System.out::println);
```
```vystup
Eva
Adam
Petr
```

- `String::length` místo `s -> s.length()`
- `Integer::parseInt` místo `s -> Integer.parseInt(s)`
- `ArrayList::new` místo `() -> new ArrayList<>()`

## Skládání

```java
Function<String, String> orez = String::strip;
Function<String, Integer> delka = orez.andThen(String::length);
Predicate<Integer> kladne = n -> n > 0;
System.out.println(delka.apply("  ahoj ") + " " + kladne.negate().or(n -> n > 100).test(5));
```
```vystup
4 false
```

>! Lambda smí použít proměnnou zvenku, jen když se po vytvoření nemění. Počítadlo typu `int` z ní proto nezvýšíš.

!! Vlastní filtr

Napiš statickou metodu `vyber(List<Integer> cisla, Predicate<Integer> podminka)`, která vrátí nový seznam vyhovujících čísel. Neměň `main`.

? Projdi čísla a volej `podminka.test(c)`.

```start
import java.util.*;
import java.util.function.*;

public class Main {
    static List<Integer> vyber(List<Integer> cisla, Predicate<Integer> podminka) {
        return cisla;
    }

    public static void main(String[] args) {
        List<Integer> c = List.of(3, 8, 12, 5);
        System.out.println(vyber(c, x -> x > 4) + " " + vyber(c, x -> x % 2 == 0));
    }
}
```
```reseni
import java.util.*;
import java.util.function.*;

public class Main {
    static List<Integer> vyber(List<Integer> cisla, Predicate<Integer> podminka) {
        List<Integer> vysledek = new ArrayList<>();
        for (Integer c : cisla) {
            if (podminka.test(c)) {
                vysledek.add(c);
            }
        }
        return vysledek;
    }

    public static void main(String[] args) {
        List<Integer> c = List.of(3, 8, 12, 5);
        System.out.println(vyber(c, x -> x > 4) + " " + vyber(c, x -> x % 2 == 0));
    }
}
```
```vystup
[8, 12, 5] [8, 12]
```

!! Kalkulačka

Do mapy ulož pod znaky `+`, `-`, `*` operace jako `BinaryOperator<Integer>` a vypiš výsledky pro 6 a 3, každý na řádek ve tvaru `6 + 3 = 9`.

? `Map<String, BinaryOperator<Integer>>`, pro zachování pořadí `LinkedHashMap`.

```start
import java.util.*;
import java.util.function.*;

public class Main {
    public static void main(String[] args) {
        Map<String, BinaryOperator<Integer>> operace = new LinkedHashMap<>();
    }
}
```
```reseni
import java.util.*;
import java.util.function.*;

public class Main {
    public static void main(String[] args) {
        Map<String, BinaryOperator<Integer>> operace = new LinkedHashMap<>();
        operace.put("+", (a, b) -> a + b);
        operace.put("-", (a, b) -> a - b);
        operace.put("*", (a, b) -> a * b);
        operace.forEach((znak, op) -> System.out.println("6 " + znak + " 3 = " + op.apply(6, 3)));
    }
}
```
```vystup
6 + 3 = 9
6 - 3 = 3
6 * 3 = 18
```

?? Které rozhraní vrací ano nebo ne?
- `Function`
* `Predicate`
- `Consumer`
= Volá se metodou `test`.

?? Co je `String::length`?
* Odkaz na metodu, zkratka za `s -> s.length()`
- Délka slova String
- Statická proměnná
= Dá se předat všude, kde se čeká lambda.

?? Kdy jde rozhraní zapsat lambdou?
- Vždy
* Když má právě jednu abstraktní metodu
- Když nemá žádnou metodu
= Metody `default` se nepočítají.

=== java-14-vlákna 15

Program umí dělat víc věcí najednou. Každá běží ve svém **vlákně**.

```java
Thread t = new Thread(() -> System.out.println("ahoj z vlákna"));
t.start();
t.join();
System.out.println("vlákno skončilo");
```
```vystup
ahoj z vlákna
vlákno skončilo
```

`start` vlákno spustí, `join` na něj počká. Bez `join` nevíš, který řádek se vypíše první.

>! `t.run()` místo `t.start()` nové vlákno nevytvoří, kód jen proběhne v tom současném.

## ExecutorService

Ručně vytvářet vlákna je zdlouhavé. Fond vláken si úkoly rozdělí sám:

```java
import java.util.concurrent.*;

ExecutorService fond = Executors.newFixedThreadPool(3);
List<Future<Integer>> vysledky = new ArrayList<>();
for (int i = 1; i <= 4; i++) {
    int n = i;
    vysledky.add(fond.submit(() -> n * n));
}
for (Future<Integer> f : vysledky) {
    System.out.print(f.get() + " ");
}
fond.shutdown();
```
```vystup
1 4 9 16
```

`Future` je příslib výsledku, `get()` na něj počká. Bez `shutdown()` program neskončí.

## Souboj o data

Zápis `pocet++` jsou ve skutečnosti tři kroky: přečti, přičti, ulož. Když se dvě vlákna trefí doprostřed, jedno přičtení se ztratí. Oprava je `synchronized`, dovnitř smí jen jedno vlákno:

```java
class Pocitadlo {
    private int pocet;

    synchronized void zvys() {
        pocet++;
    }

    synchronized int get() {
        return pocet;
    }
}
Pocitadlo p = new Pocitadlo();
Runnable prace = () -> {
    for (int i = 0; i < 10_000; i++) p.zvys();
};
Thread a = new Thread(prace), b = new Thread(prace);
a.start();
b.start();
a.join();
b.join();
System.out.println(p.get());
```
```vystup
20000
```

Bez `synchronized` by pokaždé vyšlo jiné, menší číslo.

Pro jednoduché případy existují hotové třídy: `AtomicInteger` a `ConcurrentHashMap`.

>! **Deadlock**: vlákno A drží zámek 1 a čeká na 2, vlákno B naopak. Oba čekají navždy. Zámky ber vždy ve stejném pořadí.

> Od Javy 21 existují **virtuální vlákna** (`Executors.newVirtualThreadPerTaskExecutor()`). Jsou tak lehká, že jich může běžet i milion.

!! Bezpečné počítadlo

Program ztrácí přičtení. Oprav ho pomocí `AtomicInteger`, aby vždy vypsal 40000.

? `AtomicInteger pocet = new AtomicInteger();` a `pocet.incrementAndGet()`.

```start
import java.util.concurrent.atomic.*;

public class Main {
    static int pocet = 0;

    public static void main(String[] args) throws InterruptedException {
        Thread[] vlakna = new Thread[4];
        for (int i = 0; i < 4; i++) {
            vlakna[i] = new Thread(() -> {
                for (int j = 0; j < 10_000; j++) pocet++;
            });
            vlakna[i].start();
        }
        for (Thread t : vlakna) t.join();
        System.out.println(pocet);
    }
}
```
```reseni
import java.util.concurrent.atomic.*;

public class Main {
    static final AtomicInteger pocet = new AtomicInteger();

    public static void main(String[] args) throws InterruptedException {
        Thread[] vlakna = new Thread[4];
        for (int i = 0; i < 4; i++) {
            vlakna[i] = new Thread(() -> {
                for (int j = 0; j < 10_000; j++) pocet.incrementAndGet();
            });
            vlakna[i].start();
        }
        for (Thread t : vlakna) t.join();
        System.out.println(pocet.get());
    }
}
```
```vystup
40000
```

!! Rozdělená práce

Sečti čísla 1 až 1000 ve čtyřech úlohách po 250 číslech pomocí `ExecutorService` a výsledky spoj. Použij `long`.

? Úloha `i` počítá od `i * 250 + 1` do `(i + 1) * 250`.

```start
import java.util.*;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService fond = Executors.newFixedThreadPool(4);
        fond.shutdown();
    }
}
```
```reseni
import java.util.*;
import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService fond = Executors.newFixedThreadPool(4);
        List<Future<Long>> casti = new ArrayList<>();
        for (int i = 0; i < 4; i++) {
            int od = i * 250 + 1;
            casti.add(fond.submit(() -> {
                long soucet = 0;
                for (int n = od; n < od + 250; n++) soucet += n;
                return soucet;
            }));
        }
        long celkem = 0;
        for (Future<Long> f : casti) celkem += f.get();
        fond.shutdown();
        System.out.println(celkem);
    }
}
```
```vystup
500500
```

?? Co udělá `join()`?
- Spojí dvě vlákna do jednoho
* Počká, až vlákno skončí
- Vlákno ukončí
= Bez něj by hlavní program pokračoval hned.

?? Proč `pocet++` ze dvou vláken selhává?
* Nejde o jeden krok a vlákna se mohou prolnout
- Java neumí sčítat
- Proměnná je privátní
= Pomůže `synchronized` nebo `AtomicInteger`.

?? Co se stane bez `shutdown()`?
- Nic
* Program neskončí, vlákna čekají na další práci
- Výsledky se ztratí
= Fond zůstává připravený, dokud ho nezavřeš.

=== java-15-jdbc-a-databáze 13

**JDBC** je jednotné rozhraní Javy k databázím. Ke každé databázi potřebuješ **ovladač**, knihovnu přidanou do projektu. V Mavenu:

```xml
<dependency>
  <groupId>org.xerial</groupId>
  <artifactId>sqlite-jdbc</artifactId>
  <version>3.50.3.0</version>
</dependency>
```

## Připojení a dotaz

```java nespoustet
import java.sql.*;

String url = "jdbc:sqlite:knihovna.db";
// PostgreSQL: "jdbc:postgresql://localhost:5432/knihovna"

try (Connection spojeni = DriverManager.getConnection(url);
     PreparedStatement dotaz = spojeni.prepareStatement(
         "SELECT nazev, rok FROM knihy WHERE rok > ? ORDER BY rok")) {
    dotaz.setInt(1, 1950);
    try (ResultSet r = dotaz.executeQuery()) {
        while (r.next()) {
            System.out.println(r.getString("nazev") + " " + r.getInt("rok"));
        }
    }
}
```

- otazníky se číslují **od jedné**
- `r.next()` přejde na další řádek a vrátí `false`, když už žádný není
- `try` v závorkách spojení zavře i po chybě

>! Nikdy neskládej SQL přes `+`. `PreparedStatement` posílá hodnoty odděleně a tím brání SQL injection.

## Změny

```java nespoustet
try (PreparedStatement vloz = spojeni.prepareStatement(
        "INSERT INTO knihy (nazev, rok) VALUES (?, ?)", Statement.RETURN_GENERATED_KEYS)) {
    vloz.setString(1, "Máj");
    vloz.setInt(2, 1836);
    int pocet = vloz.executeUpdate();
    try (ResultSet klice = vloz.getGeneratedKeys()) {
        if (klice.next()) System.out.println("nové id " + klice.getLong(1));
    }
}
```

`executeQuery` pro `SELECT`, `executeUpdate` pro změny. Vrátí počet dotčených řádků.

## Transakce

```java nespoustet
spojeni.setAutoCommit(false);
try {
    // několik změn, které patří k sobě
    spojeni.commit();
} catch (SQLException e) {
    spojeni.rollback();
    throw e;
}
```

## Oddělená vrstva

SQL nech v jedné třídě za rozhraním, zbytek programu o databázi neví. V testech ji pak nahradíš obyčejnou mapou. Větší projekty používají knihovny jako Hibernate nebo jOOQ, nejčastěji uvnitř frameworku Spring Boot.

!![fill:java] Dosazení hodnot

Dotaz zní `UPDATE knihy SET rok = ? WHERE nazev = ?`. Napiš dva řádky, které do `PreparedStatement p` dosadí rok 1855 a název `Babička`.

? `setInt(pořadí, hodnota)` a `setString`. Pořadí začíná jedničkou.

```reseni
p.setInt(1, 1855);
p.setString(2, "Babička");
```
```prijmi
/p\.setInt\(1, ?1855\);\n+p\.setString\(2, ?"Babička"\);/
/p\.setString\(2, ?"Babička"\);\n+p\.setInt\(1, ?1855\);/
```

!! Úložiště za rozhraním

Rozhraní `Uloziste` slibuje `uloz(Kniha)`, `najdi(int id)` a `vsechny()`. Napiš verzi `VPameti` nad mapou, která knihám přiděluje id od 1. Použije se v testech místo databáze.

? `Map<Integer, Kniha>` a `Optional.ofNullable(mapa.get(id))`.

```start
import java.util.*;

public class Main {
    record Kniha(String nazev, int rok) {}

    interface Uloziste {
        int uloz(Kniha k);
        Optional<Kniha> najdi(int id);
        List<Kniha> vsechny();
    }

    public static void main(String[] args) {
        Uloziste u = new VPameti();
        u.uloz(new Kniha("Máj", 1836));
        int id = u.uloz(new Kniha("Babička", 1855));
        System.out.println(id + " " + u.najdi(id).map(Kniha::nazev).orElse("nic"));
        System.out.println(u.najdi(99).isPresent() + " " + u.vsechny().size());
    }
}
```
```reseni
import java.util.*;

public class Main {
    record Kniha(String nazev, int rok) {}

    interface Uloziste {
        int uloz(Kniha k);
        Optional<Kniha> najdi(int id);
        List<Kniha> vsechny();
    }

    static class VPameti implements Uloziste {
        private final Map<Integer, Kniha> knihy = new LinkedHashMap<>();
        private int dalsiId = 1;

        public int uloz(Kniha k) {
            knihy.put(dalsiId, k);
            return dalsiId++;
        }

        public Optional<Kniha> najdi(int id) {
            return Optional.ofNullable(knihy.get(id));
        }

        public List<Kniha> vsechny() {
            return List.copyOf(knihy.values());
        }
    }

    public static void main(String[] args) {
        Uloziste u = new VPameti();
        u.uloz(new Kniha("Máj", 1836));
        int id = u.uloz(new Kniha("Babička", 1855));
        System.out.println(id + " " + u.najdi(id).map(Kniha::nazev).orElse("nic"));
        System.out.println(u.najdi(99).isPresent() + " " + u.vsechny().size());
    }
}
```
```vystup
2 Babička
false 2
```

?? Kterým číslem začínají otazníky v `PreparedStatement`?
- 0
* 1
- Na čísle nezáleží
= Je to výjimka, jinde se v Javě počítá od nuly.

?? Kterou metodou spustíš `INSERT`?
- `executeQuery`
* `executeUpdate`
- `insert`
= Vrátí počet změněných řádků.

?? Proč skrýt databázi za rozhraní?
* V testech ji nahradíš jednoduchou verzí a zbytek programu se nemění
- Je to povinné
- SQL je pak rychlejší
= Stejně snadno přejdeš na jinou databázi.

@ Závěrečný projekt

=== java-16-malý-projekt 60

Postavíš knihovní systém: knihy, čtenáři, půjčování a vracení.

## Návrh

- `Kniha` record s ISBN, názvem a autorem
- `Vypujcka` kdo, co a do kdy
- `Knihovna` pravidla: co je volné, kdo smí půjčovat
- `Main` jen komunikuje s uživatelem

Pravidla patří do `Knihovna`, ne do `main`. Až z konzole uděláš web, zůstanou stejná.

## Datum

```java
import java.time.*;
import java.time.temporal.ChronoUnit;

LocalDate pujceno = LocalDate.of(2027, 1, 20);
LocalDate vratit = pujceno.plusDays(30);
LocalDate vraceno = LocalDate.of(2027, 2, 24);
System.out.println(vratit + " " + vraceno.isAfter(vratit));
System.out.println(ChronoUnit.DAYS.between(vratit, vraceno) + " dní po termínu");
```
```vystup
2027-02-19 true
5 dní po termínu
```

>! Uvnitř tříd nevolej `LocalDate.now()`. Datum předej jako parametr, jinak kód nepůjde otestovat.

## Postup

1. Třídy a pravidla (první cvičení).
2. Pokuty (druhé cvičení).
3. Textové menu ve smyčce se `Scanner` a `switch`.
4. Ukládání: nejdřív do souboru přes `Files.write`, potom do databáze.
5. Testy v JUnit: půjčení volné knihy, půjčené knihy, neznámého ISBN.

## Menu

```java nespoustet
while (true) {
    System.out.print("1) Půjčit  2) Vrátit  3) Volné knihy  0) Konec: ");
    switch (vstup.nextLine()) {
        case "1" -> pujc();
        case "2" -> vrat();
        case "3" -> knihovna.volne().forEach(System.out::println);
        case "0" -> { return; }
        default -> System.out.println("Neznámá volba");
    }
}
```

!! 1. Půjčování

Doplň třídu `Knihovna`: `pridej(Kniha)`, `pujc(isbn, ctenar)`, `vrat(isbn)` a `volne()` (názvy volných knih podle abecedy). Neznámá kniha vyhodí `IllegalArgumentException("Neznámá kniha")`, půjčená `IllegalStateException("Kniha je půjčená")`.

? Dvě mapy: ISBN → kniha a ISBN → čtenář.

```start
import java.util.*;

public class Main {
    record Kniha(String isbn, String nazev) {}

    static class Knihovna {
    }

    public static void main(String[] args) {
        Knihovna k = new Knihovna();
        k.pridej(new Kniha("1", "Máj"));
        k.pridej(new Kniha("2", "Babička"));
        k.pujc("1", "Eva");
        System.out.println(k.volne());
        for (String isbn : List.of("1", "9")) {
            try {
                k.pujc(isbn, "Jan");
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println(e.getMessage());
            }
        }
        k.vrat("1");
        System.out.println(k.volne());
    }
}
```
```reseni
import java.util.*;

public class Main {
    record Kniha(String isbn, String nazev) {}

    static class Knihovna {
        private final Map<String, Kniha> knihy = new HashMap<>();
        private final Map<String, String> pujcene = new HashMap<>();

        void pridej(Kniha k) {
            knihy.put(k.isbn(), k);
        }

        void pujc(String isbn, String ctenar) {
            if (!knihy.containsKey(isbn)) {
                throw new IllegalArgumentException("Neznámá kniha");
            }
            if (pujcene.containsKey(isbn)) {
                throw new IllegalStateException("Kniha je půjčená");
            }
            pujcene.put(isbn, ctenar);
        }

        void vrat(String isbn) {
            pujcene.remove(isbn);
        }

        List<String> volne() {
            return knihy.values().stream()
                .filter(k -> !pujcene.containsKey(k.isbn()))
                .map(Kniha::nazev)
                .sorted()
                .toList();
        }
    }

    public static void main(String[] args) {
        Knihovna k = new Knihovna();
        k.pridej(new Kniha("1", "Máj"));
        k.pridej(new Kniha("2", "Babička"));
        k.pujc("1", "Eva");
        System.out.println(k.volne());
        for (String isbn : List.of("1", "9")) {
            try {
                k.pujc(isbn, "Jan");
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println(e.getMessage());
            }
        }
        k.vrat("1");
        System.out.println(k.volne());
    }
}
```
```vystup
[Babička]
Kniha je půjčená
Neznámá kniha
[Babička, Máj]
```

!! 2. Pokuty

Napiš metodu `pokuta(LocalDate pujceno, LocalDate vraceno)`. Půjčuje se na 30 dní, za každý den navíc jsou 2 Kč, nejvýš 200 Kč.

? `ChronoUnit.DAYS.between(vratit, vraceno)`, pak `Math.max` a `Math.min`.

```start
import java.time.*;
import java.time.temporal.ChronoUnit;

public class Main {
    static long pokuta(LocalDate pujceno, LocalDate vraceno) {
        return 0;
    }

    public static void main(String[] args) {
        LocalDate p = LocalDate.of(2027, 1, 1);
        System.out.println(pokuta(p, LocalDate.of(2027, 1, 31)));
        System.out.println(pokuta(p, LocalDate.of(2027, 2, 5)));
        System.out.println(pokuta(p, LocalDate.of(2028, 1, 1)));
    }
}
```
```reseni
import java.time.*;
import java.time.temporal.ChronoUnit;

public class Main {
    static long pokuta(LocalDate pujceno, LocalDate vraceno) {
        long pozde = ChronoUnit.DAYS.between(pujceno.plusDays(30), vraceno);
        return Math.min(200, Math.max(0, pozde * 2));
    }

    public static void main(String[] args) {
        LocalDate p = LocalDate.of(2027, 1, 1);
        System.out.println(pokuta(p, LocalDate.of(2027, 1, 31)));
        System.out.println(pokuta(p, LocalDate.of(2027, 2, 5)));
        System.out.println(pokuta(p, LocalDate.of(2028, 1, 1)));
    }
}
```
```vystup
0
10
200
```

?? Proč pravidla nepatří do `main`?
- `main` je moc krátká
* Zůstanou stejná, i když změníš konzoli za web
- Java to zakazuje
= A dají se samostatně otestovat.

?? Proč předávat datum jako parametr?
* Test si může zvolit jakýkoli den
- `now()` je pomalé
- Kvůli časovým pásmům v názvu
= S `LocalDate.now()` by výsledek závisel na dni spuštění.

?? Která výjimka se hodí na půjčení už půjčené knihy?
- `NullPointerException`
* `IllegalStateException`
- `IOException`
= Argument je v pořádku, jen to nedovoluje současný stav.
