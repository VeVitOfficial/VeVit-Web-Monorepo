@ Základy

=== cpp-01-úvod-do-c 11

C++ je rychlý jazyk s plnou kontrolou nad pamětí. Píšou se v něm hry, prohlížeče, operační systémy a programy pro mikročipy. Za rychlost platíš větší odpovědností.

```cpp
#include <iostream>

int main() {
    std::cout << "Ahoj, světe!" << std::endl;
    std::cout << "3 + 4 = " << 3 + 4 << "\n";
    return 0;
}
```
```vystup
Ahoj, světe!
3 + 4 = 7
```

- `#include <iostream>` připojí knihovnu pro vstup a výstup
- program začíná funkcí `main`
- `std::cout <<` vypisuje, hodnoty řetězíš za sebe
- `"\n"` nebo `std::endl` přejde na nový řádek
- `return 0` znamená „skončil jsem v pořádku“

## Překlad

C++ se překládá přímo do strojového kódu:

```bash nespoustet
g++ -std=c++20 -Wall -Wextra main.cpp -o program
./program
```

Přepínače `-Wall -Wextra` zapnou varování. Měj je vždy, najdou spoustu chyb za tebe. Na Windows použij Visual Studio Community nebo MSYS2, na Macu `xcode-select --install`.

## Jmenný prostor std

Vše ze standardní knihovny je v prostoru `std`. V návodech uvidíš `using namespace std;`, které předponu ušetří. V malých cvičeních nevadí, ve větších projektech způsobí střet názvů.

## Vstup

```cpp vstup=Eva|16
std::string jmeno;
int vek;
std::cout << "Jméno a věk:\n";
std::cin >> jmeno >> vek;
std::cout << jmeno << " bude mít za rok " << vek + 1 << "\n";
```
```vystup
Jméno a věk:
Eva bude mít za rok 17
```

`std::cin >>` čte po slovech. Celý řádek přečte `std::getline(std::cin, jmeno)`.

> Ukázky v dalších lekcích často vynechávají `#include` a `main`. Když si je zkoušíš, doplň je.

!! První program

Vypiš tři řádky: `Učím se C++`, `12 * 12 = 144` (výsledek spočítej) a `Hotovo`.

? `std::cout << "12 * 12 = " << 12 * 12 << "\n";`

```start
#include <iostream>

int main() {
    std::cout << "Učím se C++\n";
}
```
```reseni
#include <iostream>

int main() {
    std::cout << "Učím se C++\n";
    std::cout << "12 * 12 = " << 12 * 12 << "\n";
    std::cout << "Hotovo\n";
}
```
```vystup
Učím se C++
12 * 12 = 144
Hotovo
```

!![fill:bash] Přelož program

Napiš příkaz, který přeloží `hra.cpp` překladačem `g++` do programu `hra`. Zapni varování `-Wall`.

? Výstupní soubor určuje `-o`.

```reseni
g++ -Wall hra.cpp -o hra
```
```prijmi
/g\+\+ (-std=c\+\+\d\d )?-Wall (-Wextra )?(hra\.cpp -o hra|-o hra hra\.cpp)/
/g\+\+ hra\.cpp (-Wall -o hra|-o hra -Wall)/
```

?? Co znamená `return 0` v `main`?
* Program skončil v pořádku
- Program vypíše nulu
- Program začne znovu
= Jiné číslo hlásí chybu.

?? K čemu je `-Wall`?
- Přeloží všechny soubory
* Zapne varování překladače
- Zrychlí program
= Zrychlení zapíná `-O2`.

?? Co čte `std::cin >> text`?
- Celý řádek
* Jedno slovo
- Jeden znak
= Celý řádek čte `std::getline`.

=== cpp-02-proměnné-a-typy 13

```cpp
int vek = 16;
double cena = 99.5;
bool aktivni = true;
char znak = 'A';
std::string jmeno = "Eva";
auto pocet = 42;
std::cout << vek << " " << cena << " " << std::boolalpha << aktivni << " "
          << znak << " " << jmeno << " " << pocet << "\n";
```
```vystup
16 99.5 true A Eva 42
```

`auto` odvodí typ z hodnoty. `long long` pojme velká celá čísla, `unsigned` jen nezáporná.

>! Proměnná bez hodnoty, `int x;`, obsahuje **náhodný** obsah paměti. Vždy ji inicializuj, třeba `int x = 0;` nebo `int x{};`.

## Dělení a převody

```cpp
std::cout << 7 / 2 << " " << 7 / 2.0 << " " << 7 % 2 << "\n";
std::cout << static_cast<int>(9.99) << " " << std::stoi("42") + 1 << " " << std::to_string(5) + "!" << "\n";
```
```vystup
3 3.5 1
9 43 5!
```

Dvě celá čísla dají celé číslo. Převod přes `static_cast<int>` desetinnou část uřízne.

Zápis ve složených závorkách `int x{3.7};` překladač odmítne, protože by se ztratila část hodnoty. `int x = 3.7;` ji zahodí potichu.

## const a constexpr

```cpp
const int maximum = 100;
constexpr int naDruhou(int x) { return x * x; }
constexpr int plocha = naDruhou(12);

int main() {
    std::cout << maximum << " " << plocha << "\n";
}
```
```vystup
100 144
```

`const` hodnotu nejde změnit. `constexpr` se navíc spočítá už při překladu.

## Reference

Reference je **druhé jméno** pro tutéž proměnnou:

```cpp
void zdvojnasob(int& x) { x *= 2; }
void vypis(const std::string& s) { std::cout << s << "\n"; }

int main() {
    int a = 5;
    int& b = a;
    b = 10;
    zdvojnasob(a);
    std::cout << a << "\n";
    vypis("bez kopírování");
}
```
```vystup
20
bez kopírování
```

- `int&` funkce změní původní proměnnou
- `const std::string&` nekopíruje, a přitom slíbí, že nic nezmění. Tak předávej větší data.
- bez `&` dostane funkce kopii

!! Převod teploty

Napiš funkci `naFahrenheita(double c)` a vypiš hodnoty pro 0, 21.5 a 100, každou na řádek. Vzorec: c * 9 / 5 + 32.

? Díky `double c` se celá čísla cestou převedou.

```start
#include <iostream>

int main() {
    for (double c : {0.0, 21.5, 100.0}) {
        std::cout << c << "\n";
    }
}
```
```reseni
#include <iostream>

double naFahrenheita(double c) {
    return c * 9 / 5 + 32;
}

int main() {
    for (double c : {0.0, 21.5, 100.0}) {
        std::cout << naFahrenheita(c) << "\n";
    }
}
```
```vystup
32
70.7
212
```

!! Prohození

Napiš funkci `prohod`, která pomocí referencí vymění hodnoty dvou celých čísel. Nepoužívej `std::swap`.

? Jednu hodnotu si odlož do pomocné proměnné.

```start
#include <iostream>

void prohod(int a, int b) {
}

int main() {
    int x = 1, y = 2;
    prohod(x, y);
    std::cout << x << " " << y << "\n";
}
```
```reseni
#include <iostream>

void prohod(int& a, int& b) {
    int pomocna = a;
    a = b;
    b = pomocna;
}

int main() {
    int x = 1, y = 2;
    prohod(x, y);
    std::cout << x << " " << y << "\n";
}
```
```vystup
2 1
```

?? Jakou hodnotu má `int x;` uvnitř funkce?
- 0
* Náhodnou
- `null`
= Číst ji je chyba, vždy přiřaď počáteční hodnotu.

?? Proč předávat text jako `const std::string&`?
* Nekopíruje se a funkce ho nezmění
- Je to povinné
- Text se zmenší
= Kopie dlouhého textu stojí čas i paměť.

?? Kolik je `9 / 2`?
- 4.5
* 4
- 5
= Stačí napsat `9 / 2.0` a výsledek bude desetinný.

=== cpp-03-pointery-základy 14

Každá proměnná leží v paměti na nějaké adrese. **Pointer** (ukazatel) je proměnná, která tu adresu drží.

```cpp
int cislo = 42;
int* p = &cislo;

std::cout << *p << "\n";
*p = 100;
std::cout << cislo << "\n";
std::cout << (p == &cislo) << "\n";
```
```vystup
42
100
1
```

- `&cislo` adresa proměnné
- `int* p` ukazatel na `int`
- `*p` hodnota na té adrese (dereference)

Představ si papírek s adresou domu. `p` je papírek, `*p` je dům.

## Nikam neukazuje

```cpp
int* p = nullptr;
if (p != nullptr) {
    std::cout << *p << "\n";
} else {
    std::cout << "nic\n";
}
```
```vystup
nic
```

>! Dereference `nullptr` program shodí (`Segmentation fault`). Ukazatel, který může být prázdný, vždy ověř.

## Pointer, nebo reference?

- reference vždy na něco ukazuje a nejde přesměrovat
- pointer může být prázdný a cíl jde změnit

Když si můžeš vybrat, ber referenci.

## Dynamická paměť

`new` vytvoří hodnotu, která přežije konec funkce. Musíš ji sám uvolnit:

```cpp
int* p = new int(7);
std::cout << *p << "\n";
delete p;
p = nullptr;
```
```vystup
7
```

Čtyři klasické chyby:

- zapomenuté `delete`: paměť uniká
- dvojí `delete`: pád
- použití po `delete` (visící ukazatel): cokoli
- vrácení adresy místní proměnné: po konci funkce už neexistuje

V moderním C++ se `new` a `delete` skoro nepíše. Nahradily je kontejnery a chytré ukazatele, které uvolní paměť samy. Rozumět jim ale musíš.

> Chyby v paměti najde překlad s `-fsanitize=address -g`. Program pak ohlásí přesné místo.

!! Změna přes ukazatel

Napiš funkci `pridej(int* cil, int kolik)`, která hodnotu na adrese zvýší. Pro `nullptr` neudělá nic. Použij ji na proměnnou `body`.

? `if (cil != nullptr) *cil += kolik;`

```start
#include <iostream>

void pridej(int* cil, int kolik) {
}

int main() {
    int body = 10;
    pridej(&body, 5);
    pridej(nullptr, 5);
    std::cout << body << "\n";
}
```
```reseni
#include <iostream>

void pridej(int* cil, int kolik) {
    if (cil != nullptr) {
        *cil += kolik;
    }
}

int main() {
    int body = 10;
    pridej(&body, 5);
    pridej(nullptr, 5);
    std::cout << body << "\n";
}
```
```vystup
15
```

!! Hledání největšího

Napiš funkci `najvetsi(int* a, int* b)`, která vrátí **ukazatel** na větší z čísel. Přes něj větší číslo vynuluj a vypiš obě.

? `return *a > *b ? a : b;` a potom `*najvetsi(&x, &y) = 0;`

```start
#include <iostream>

int main() {
    int x = 8, y = 15;
    std::cout << x << " " << y << "\n";
}
```
```reseni
#include <iostream>

int* najvetsi(int* a, int* b) {
    return *a > *b ? a : b;
}

int main() {
    int x = 8, y = 15;
    *najvetsi(&x, &y) = 0;
    std::cout << x << " " << y << "\n";
}
```
```vystup
8 0
```

?? Co je `&x`?
- Hodnota proměnné
* Adresa proměnné
- Kopie proměnné
= Hodnotu na adrese vrátí hvězdička.

?? Co se stane při `*p`, když `p` je `nullptr`?
- Vrátí nulu
* Program nejspíš spadne
- Nic
= Proto se před použitím ověřuje.

?? Co patří ke každému `new`?
* `delete`
- `return`
- `nullptr`
= Chytré ukazatele ho zařídí za tebe.

=== cpp-04-pole-a-řetězce 13

## Pole ze C

```cpp
int znamky[4] = {2, 1, 3, 1};
int soucet = 0;
for (int z : znamky) {
    soucet += z;
}
std::cout << soucet << " " << std::size(znamky) << " " << znamky[0] << "\n";
```
```vystup
7 4 2
```

Délka je pevná a známá při překladu. Čísluje se od nuly.

>! C++ hranice **nehlídá**. `znamky[10]` přečte cizí paměť a program klidně pokračuje se nesmyslem. Je to častá bezpečnostní díra.

Při předání do funkce se pole změní na pouhý ukazatel a délka se ztratí. Proto raději:

## std::array a std::vector

```cpp
std::array<int, 3> a = {3, 1, 2};
std::sort(a.begin(), a.end());
std::cout << a.size() << " " << a[0] << " " << a.back() << "\n";

std::vector<int> v = {5, 2};
v.push_back(9);
std::cout << v.size() << " " << v.at(2) << "\n";
try {
    v.at(10);
} catch (const std::out_of_range&) {
    std::cout << "mimo rozsah\n";
}
```
```vystup
3 1 3
3 9
mimo rozsah
```

`std::array` má pevnou délku, `std::vector` roste. Metoda `at` hranice kontroluje.

## Text

```cpp
std::string s = "Programovani";
s += " v C++";
std::cout << s.size() << " " << s.substr(0, 7) << " " << s[0] << "\n";
std::cout << s.find("C++") << " " << (s.find("Java") == std::string::npos) << "\n";
s.replace(0, 12, "Hry");
std::cout << s << " " << (s == "Hry v C++") << "\n";
```
```vystup
18 Program P
15 1
Hry v C++ 1
```

`std::string` počítá **bajty**. Písmeno s diakritikou jich má víc, takže `std::string("žába").size()` je 6.

Text ze C (`const char*`) je pole znaků zakončené nulou. Porovnáním přes `==` bys porovnal adresy, ne obsah.

!! Průměr známek

Napiš funkci `prumer(const std::vector<int>& z)`. Pro prázdný vektor vrátí 0. Vypiš průměr pro `{1, 2, 2, 4}` a pro prázdný.

? Součet v proměnné typu `double`, děl `z.size()`.

```start
#include <iostream>
#include <vector>

double prumer(const std::vector<int>& z) {
    return 0;
}

int main() {
    std::cout << prumer({1, 2, 2, 4}) << "\n";
    std::cout << prumer({}) << "\n";
}
```
```reseni
#include <iostream>
#include <vector>

double prumer(const std::vector<int>& z) {
    if (z.empty()) {
        return 0;
    }
    double soucet = 0;
    for (int x : z) {
        soucet += x;
    }
    return soucet / z.size();
}

int main() {
    std::cout << prumer({1, 2, 2, 4}) << "\n";
    std::cout << prumer({}) << "\n";
}
```
```vystup
2.25
0
```

!! Rozděl slova

Napiš funkci `rozdel(const std::string& s)`, která vrátí vektor slov oddělených mezerou. Vypiš jejich počet a každé slovo na řádek.

? `std::istringstream vstup(s); while (vstup >> slovo) …`

```start
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

int main() {
    std::string veta = "C++ je rychle";
}
```
```reseni
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

std::vector<std::string> rozdel(const std::string& s) {
    std::vector<std::string> slova;
    std::istringstream vstup(s);
    std::string slovo;
    while (vstup >> slovo) {
        slova.push_back(slovo);
    }
    return slova;
}

int main() {
    std::string veta = "C++ je rychle";
    auto slova = rozdel(veta);
    std::cout << slova.size() << "\n";
    for (const auto& slovo : slova) {
        std::cout << slovo << "\n";
    }
}
```
```vystup
3
C++
je
rychle
```

?? Co udělá `pole[100]` u pole o deseti prvcích?
- Vyhodí výjimku
* Přečte cizí paměť, výsledek je nepředvídatelný
- Vrátí nulu
= Kontrolu má `at` u `std::vector` a `std::array`.

?? Který typ zvolíš, když neznáš počet prvků předem?
- `int pole[]`
* `std::vector`
- `std::array`
= Vektor roste podle potřeby.

?? Co vrátí `s.find("x")`, když text nenajde?
- -1
* `std::string::npos`
- Prázdný text
= Je to největší možné číslo typu `size_t`.

@ Objekty

=== cpp-05-oop-třídy 14

```cpp
class Ucet {
public:
    Ucet(std::string majitel, int pocatek)
        : majitel_(std::move(majitel)), zustatek_(pocatek) {}

    void vloz(int kc) {
        if (kc <= 0) {
            throw std::invalid_argument("Vklad musí být kladný");
        }
        zustatek_ += kc;
    }

    int zustatek() const { return zustatek_; }
    const std::string& majitel() const { return majitel_; }

private:
    std::string majitel_;
    int zustatek_;
};

int main() {
    Ucet ucet("Eva", 100);
    ucet.vloz(50);
    std::cout << ucet.majitel() << ": " << ucet.zustatek() << "\n";
}
```
```vystup
Eva: 150
```

- `public` je dostupné zvenku, `private` jen uvnitř třídy
- **konstruktor** má jméno třídy
- za dvojtečkou je **inicializační seznam**, naplní vlastnosti přímo
- `const` za metodou slibuje, že objekt nezmění. Bez něj ji na konstantním objektu nezavoláš.
- za třídou je **středník**, snadno se na něj zapomene

`struct` je totéž co `class`, jen je vše ve výchozím stavu `public`. Používá se na prostá data.

## Destruktor

Spustí se sám, když objekt zaniká, tedy na konci svého bloku:

```cpp
class Stopa {
public:
    explicit Stopa(std::string n) : nazev_(std::move(n)) { std::cout << "+ " << nazev_ << "\n"; }
    ~Stopa() { std::cout << "- " << nazev_ << "\n"; }

private:
    std::string nazev_;
};

int main() {
    Stopa a("první");
    {
        Stopa b("vnitřní");
    }
    Stopa c("druhý");
    std::cout << "konec main\n";
}
```
```vystup
+ první
+ vnitřní
- vnitřní
+ druhý
konec main
- druhý
- první
```

Objekty zanikají v opačném pořadí, než vznikly. Na tom stojí nejdůležitější nápad C++: co konstruktor získá (paměť, soubor), destruktor vrátí. Říká se tomu **RAII**.

`explicit` zakáže tichý převod textu na objekt.

## Rozdělení do souborů

Deklarace patří do hlavičky `ucet.h`, těla metod do `ucet.cpp` se zápisem `void Ucet::vloz(int kc) { … }`. Na začátek hlavičky dej `#pragma once`.

!! Obdélník

Napiš třídu `Obdelnik` se soukromými rozměry, konstruktorem a konstantními metodami `obsah`, `obvod` a `jeCtverec`.

? `int obsah() const { return a_ * b_; }`

```start
#include <iostream>

int main() {
    const Obdelnik o(3, 4);
    std::cout << o.obsah() << " " << o.obvod() << " " << o.jeCtverec() << "\n";
}
```
```reseni
#include <iostream>

class Obdelnik {
public:
    Obdelnik(int a, int b) : a_(a), b_(b) {}

    int obsah() const { return a_ * b_; }
    int obvod() const { return 2 * (a_ + b_); }
    bool jeCtverec() const { return a_ == b_; }

private:
    int a_;
    int b_;
};

int main() {
    const Obdelnik o(3, 4);
    std::cout << o.obsah() << " " << o.obvod() << " " << o.jeCtverec() << "\n";
}
```
```vystup
12 14 0
```

!! Počítadlo živých objektů

Třída `Hrac` má statické počítadlo. Konstruktor ho zvýší, destruktor sníží. Statická metoda `zije()` ho vrátí.

? Uvnitř třídy `inline static int pocet_ = 0;`

```start
#include <iostream>

int main() {
    Hrac a;
    {
        Hrac b, c;
        std::cout << Hrac::zije() << "\n";
    }
    std::cout << Hrac::zije() << "\n";
}
```
```reseni
#include <iostream>

class Hrac {
public:
    Hrac() { ++pocet_; }
    ~Hrac() { --pocet_; }

    static int zije() { return pocet_; }

private:
    inline static int pocet_ = 0;
};

int main() {
    Hrac a;
    {
        Hrac b, c;
        std::cout << Hrac::zije() << "\n";
    }
    std::cout << Hrac::zije() << "\n";
}
```
```vystup
3
1
```

?? Kdy se spustí destruktor místní proměnné?
- Po `delete`
* Na konci bloku, kde vznikla
- Nikdy
= Proběhne i při výjimce.

?? Co slibuje `int x() const`?
* Metoda objekt nezmění
- Metoda vrátí konstantu
- Metodu nejde přepsat
= Jen takové metody jdou volat na konstantním objektu.

?? Čím se liší `struct` a `class`?
- `struct` nemá metody
* Výchozím přístupem: `struct` má `public`
- `class` je rychlejší
= Jinak umí totéž.

=== cpp-06-oop-pokročilé 15

## Kopírování

Přiřazením objektu vznikne kopie. Překladač ji umí vytvořit sám: zkopíruje vlastnosti jednu po druhé. Když ale třída drží holý ukazatel, zkopíruje se jen adresa a obě kopie by uvolnily tutéž paměť.

```cpp
class Buffer {
public:
    explicit Buffer(int n) : n_(n), data_(new int[n]{}) {}
    ~Buffer() { delete[] data_; }

    Buffer(const Buffer& jiny) : n_(jiny.n_), data_(new int[jiny.n_]) {
        std::copy(jiny.data_, jiny.data_ + n_, data_);
    }
    Buffer& operator=(const Buffer& jiny) {
        if (this != &jiny) {
            int* nova = new int[jiny.n_];
            std::copy(jiny.data_, jiny.data_ + jiny.n_, nova);
            delete[] data_;
            data_ = nova;
            n_ = jiny.n_;
        }
        return *this;
    }
    int& operator[](int i) { return data_[i]; }

private:
    int n_;
    int* data_;
};

int main() {
    Buffer a(3);
    a[0] = 7;
    Buffer b = a;
    b[0] = 99;
    std::cout << a[0] << " " << b[0] << "\n";
}
```
```vystup
7 99
```

**Pravidlo tří:** potřebuješ-li vlastní destruktor, kopírovací konstruktor nebo kopírovací přiřazení, potřebuješ všechny tři.

>! **Pravidlo nuly** je lepší: drž data ve `std::vector` nebo `std::string` a nepiš nic z toho. Kopírování pak funguje samo.

Kopírování zakážeš: `Trida(const Trida&) = delete;`

## Přetížení operátorů

Vlastní typy mohou umět `+`, `==` i výpis:

```cpp
struct Bod {
    int x, y;

    Bod operator+(const Bod& b) const { return {x + b.x, y + b.y}; }
    bool operator==(const Bod&) const = default;
};

std::ostream& operator<<(std::ostream& out, const Bod& b) {
    return out << "(" << b.x << ", " << b.y << ")";
}

int main() {
    Bod a{1, 2}, b{3, 4};
    std::cout << a + b << " " << (a == Bod{1, 2}) << "\n";
}
```
```vystup
(4, 6) 1
```

- `= default` nechá porovnání vytvořit překladač (C++20)
- výpis `<<` je samostatná funkce, protože vlevo stojí proud
- přetěžuj jen tam, kde je význam zřejmý

!! Zlomek

Doplň strukturu `Zlomek` o násobení `*` a výpis ve tvaru `1/2`. Výsledek násobení zkrať pomocí `std::gcd` z hlavičky `<numeric>`.

? Vynásob čitatele i jmenovatele a oba vyděl `std::gcd(c, j)`.

```start
#include <iostream>
#include <numeric>

struct Zlomek {
    int c, j;
};

int main() {
    std::cout << Zlomek{2, 3} * Zlomek{3, 4} << "\n";
}
```
```reseni
#include <iostream>
#include <numeric>

struct Zlomek {
    int c, j;

    Zlomek operator*(const Zlomek& z) const {
        int citatel = c * z.c;
        int jmenovatel = j * z.j;
        int d = std::gcd(citatel, jmenovatel);
        return {citatel / d, jmenovatel / d};
    }
};

std::ostream& operator<<(std::ostream& out, const Zlomek& z) {
    return out << z.c << "/" << z.j;
}

int main() {
    std::cout << Zlomek{2, 3} * Zlomek{3, 4} << "\n";
}
```
```vystup
1/2
```

!! Pravidlo nuly

Třída `Seznam` používá `new[]` a při kopírování spadne. Přepiš ji na `std::vector`, smaž destruktor a zachovej metody.

? Vlastnost `std::vector<int> data_;`, konstruktor `: data_(n)`.

```start
#include <iostream>

class Seznam {
public:
    explicit Seznam(int n) : data_(new int[n]{}) {}
    ~Seznam() { delete[] data_; }
    void nastav(int i, int x) { data_[i] = x; }
    int get(int i) const { return data_[i]; }

private:
    int* data_;
};

int main() {
    Seznam a(3);
    a.nastav(0, 5);
    Seznam b = a;
    b.nastav(0, 9);
    std::cout << a.get(0) << " " << b.get(0) << "\n";
}
```
```reseni
#include <iostream>
#include <vector>

class Seznam {
public:
    explicit Seznam(int n) : data_(n) {}
    void nastav(int i, int x) { data_[i] = x; }
    int get(int i) const { return data_[i]; }

private:
    std::vector<int> data_;
};

int main() {
    Seznam a(3);
    a.nastav(0, 5);
    Seznam b = a;
    b.nastav(0, 9);
    std::cout << a.get(0) << " " << b.get(0) << "\n";
}
```
```vystup
5 9
```

?? Proč je výchozí kopírování třídy s `int*` nebezpečné?
* Obě kopie ukazují na tutéž paměť a uvolní ji dvakrát
- Je pomalé
- Ukazatel nejde zkopírovat
= Pomůže vlastní kopírování, nebo lépe `std::vector`.

?? Co říká pravidlo nuly?
- Nepoužívej třídy
* Použij hotové kontejnery a vlastní destruktor ani kopírování nepiš
- Začínej číslovat od nuly
= Méně kódu, méně chyb.

?? Proč je `operator<<` mimo třídu?
- Je pomalejší
* Vlevo od operátoru stojí proud, ne tvůj objekt
- Uvnitř třídy to jazyk zakazuje
= Metoda třídy má vlevo vždy svůj objekt.

=== cpp-07-dědičnost-a-polymorfismus 14

```cpp
class Zvire {
public:
    explicit Zvire(std::string jmeno) : jmeno_(std::move(jmeno)) {}
    virtual ~Zvire() = default;

    virtual std::string zvuk() const = 0;
    void predstav() const { std::cout << jmeno_ << " dělá " << zvuk() << "\n"; }

private:
    std::string jmeno_;
};

class Pes : public Zvire {
public:
    using Zvire::Zvire;
    std::string zvuk() const override { return "haf"; }
};

class Kocka : public Zvire {
public:
    using Zvire::Zvire;
    std::string zvuk() const override { return "mňau"; }
};

int main() {
    std::vector<std::unique_ptr<Zvire>> zvirata;
    zvirata.push_back(std::make_unique<Pes>("Rek"));
    zvirata.push_back(std::make_unique<Kocka>("Mína"));
    for (const auto& z : zvirata) {
        z->predstav();
    }
}
```
```vystup
Rek dělá haf
Mína dělá mňau
```

- `: public Zvire` dědí
- `virtual` metodu smí potomek přepsat
- `= 0` čistě virtuální: třída je **abstraktní** a potomek ji musí doplnit
- `override` ohlídá, že opravdu přepisuješ
- `->` volá metodu přes ukazatel
- `using Zvire::Zvire` převezme konstruktory

>! Třída s virtuálními metodami potřebuje **virtuální destruktor**. Jinak se při mazání přes ukazatel na rodiče potomek neuklidí celý.

## Jak to funguje

Třída s virtuálními metodami má **vtable**, tabulku adres svých metod. Každý objekt v sobě nese ukazatel na ni. Volání se podle ní rozhodne za běhu. Bez `virtual` rozhoduje typ ukazatele už při překladu.

## Ořezání

Polymorfismus funguje jen přes ukazatel nebo referenci. Uložíš-li potomka do proměnné typu rodič, odřízne se vše navíc:

```cpp
struct Zaklad {
    virtual ~Zaklad() = default;
    virtual std::string kdo() const { return "základ"; }
};
struct Potomek : Zaklad {
    std::string kdo() const override { return "potomek"; }
};

int main() {
    Potomek p;
    Zaklad kopie = p;
    Zaklad& odkaz = p;
    std::cout << kopie.kdo() << " " << odkaz.kdo() << "\n";
}
```
```vystup
základ potomek
```

!! Tvary

Vytvoř abstraktní `Tvar` s metodou `int obsah() const` a potomky `Ctverec` a `Obdelnik`. Vypiš součet obsahů.

? Nezapomeň `virtual ~Tvar() = default;`.

```start
#include <iostream>
#include <memory>
#include <vector>

int main() {
    std::vector<std::unique_ptr<Tvar>> tvary;
    tvary.push_back(std::make_unique<Ctverec>(3));
    tvary.push_back(std::make_unique<Obdelnik>(2, 5));
    int soucet = 0;
    for (const auto& t : tvary) soucet += t->obsah();
    std::cout << soucet << "\n";
}
```
```reseni
#include <iostream>
#include <memory>
#include <vector>

class Tvar {
public:
    virtual ~Tvar() = default;
    virtual int obsah() const = 0;
};

class Ctverec : public Tvar {
public:
    explicit Ctverec(int a) : a_(a) {}
    int obsah() const override { return a_ * a_; }

private:
    int a_;
};

class Obdelnik : public Tvar {
public:
    Obdelnik(int a, int b) : a_(a), b_(b) {}
    int obsah() const override { return a_ * b_; }

private:
    int a_, b_;
};

int main() {
    std::vector<std::unique_ptr<Tvar>> tvary;
    tvary.push_back(std::make_unique<Ctverec>(3));
    tvary.push_back(std::make_unique<Obdelnik>(2, 5));
    int soucet = 0;
    for (const auto& t : tvary) soucet += t->obsah();
    std::cout << soucet << "\n";
}
```
```vystup
19
```

!! Oprav přepsání

Program má vypsat `Plat: 45000`, ale vypíše 40000. Oprav třídy tak, aby se volala správná metoda.

? U rodiče chybí `virtual`. U potomka přidej `override`.

```start
#include <iostream>

class Zamestnanec {
public:
    int plat() const { return 40000; }
};

class Vedouci : public Zamestnanec {
public:
    int plat() const { return Zamestnanec::plat() + 5000; }
};

void vypis(const Zamestnanec& z) {
    std::cout << "Plat: " << z.plat() << "\n";
}

int main() {
    vypis(Vedouci{});
}
```
```reseni
#include <iostream>

class Zamestnanec {
public:
    virtual ~Zamestnanec() = default;
    virtual int plat() const { return 40000; }
};

class Vedouci : public Zamestnanec {
public:
    int plat() const override { return Zamestnanec::plat() + 5000; }
};

void vypis(const Zamestnanec& z) {
    std::cout << "Plat: " << z.plat() << "\n";
}

int main() {
    vypis(Vedouci{});
}
```
```vystup
Plat: 45000
```

?? Co znamená `= 0` za virtuální metodou?
- Metoda vrací nulu
* Potomek ji musí doplnit a třída je abstraktní
- Metoda je smazaná
= Smazání se píše `= delete`.

?? Proč má mít rodič virtuální destruktor?
* Aby se přes ukazatel na rodiče uklidil celý potomek
- Kvůli rychlosti
- Jinak nejde dědit
= Bez něj je chování nedefinované.

?? Co je ořezání (slicing)?
- Zkrácení textu
* Při kopii do proměnné typu rodič se ztratí část potomka
- Smazání objektu
= Používej ukazatele nebo reference.

@ Šablony a knihovna

=== cpp-08-šablony-templates 14

Jedna funkce pro různé typy:

```cpp
template <typename T>
T vetsi(const T& a, const T& b) {
    return a > b ? a : b;
}

int main() {
    std::cout << vetsi(3, 8) << " " << vetsi(2.5, 1.5) << " "
              << vetsi<std::string>("pes", "kočka") << "\n";
}
```
```vystup
8 2.5 pes
```

Překladač vytvoří pro každý použitý typ vlastní verzi. Za běhu nestojí šablona nic navíc.

>! Šablony patří celé do hlavičky `.h`. V `.cpp` by je ostatní soubory neviděly a spojení programu skončí chybou.

## Šablona třídy

```cpp
template <typename T, int Kapacita = 3>
class Zasobnik {
public:
    bool pridej(const T& x) {
        if (pocet_ == Kapacita) return false;
        data_[pocet_++] = x;
        return true;
    }
    T odeber() { return data_[--pocet_]; }
    int velikost() const { return pocet_; }

private:
    std::array<T, Kapacita> data_{};
    int pocet_ = 0;
};

int main() {
    Zasobnik<std::string, 2> z;
    std::cout << z.pridej("a") << z.pridej("b") << z.pridej("c") << " ";
    std::cout << z.odeber() << " " << z.velikost() << "\n";
}
```
```vystup
110 b 1
```

Parametrem může být i číslo. Stejně funguje `std::vector<int>` nebo `std::array<int, 3>`.

## Omezení typů

Šablona, která nejde pro daný typ použít, dá dlouhou a nečitelnou chybu. **Concepts** z C++20 řeknou předem, co typ musí umět:

```cpp
template <std::integral T>
bool jeSude(T x) {
    return x % 2 == 0;
}

template <typename T>
std::string popis(const T& x) {
    if constexpr (std::is_arithmetic_v<T>) {
        return "číslo " + std::to_string(x);
    } else {
        return "něco dlouhého " + std::to_string(x.size());
    }
}

int main() {
    std::cout << jeSude(10) << " " << popis(5) << ", " << popis(std::string("abc")) << "\n";
}
```
```vystup
1 číslo 5, něco dlouhého 3
```

`if constexpr` rozhodne už při překladu a nevybranou větev vynechá.

Starší kód místo toho používá **SFINAE**: když se do šablony nedá typ dosadit, překladač ji potichu přeskočí a zkusí jinou. Poznáš ho podle `std::enable_if_t`. V novém kódu dej přednost conceptům.

!! Součet čehokoli

Napiš šablonu `soucet(const std::vector<T>& v)`, která sečte prvky libovolného typu s operátorem `+`. Začni hodnotou `T{}`.

? `T s{}; for (const T& x : v) s += x;`

```start
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::cout << soucet(std::vector<int>{1, 2, 3}) << "\n";
    std::cout << soucet(std::vector<double>{0.5, 1.25}) << "\n";
    std::cout << soucet(std::vector<std::string>{"a", "b"}) << "\n";
}
```
```reseni
#include <iostream>
#include <string>
#include <vector>

template <typename T>
T soucet(const std::vector<T>& v) {
    T s{};
    for (const T& x : v) {
        s += x;
    }
    return s;
}

int main() {
    std::cout << soucet(std::vector<int>{1, 2, 3}) << "\n";
    std::cout << soucet(std::vector<double>{0.5, 1.25}) << "\n";
    std::cout << soucet(std::vector<std::string>{"a", "b"}) << "\n";
}
```
```vystup
6
1.75
ab
```

!! Dvojice

Vytvoř šablonu třídy `Dvojice<A, B>` s konstruktorem, metodami `prvni()`, `druhy()` a `prohozena()`, která vrátí `Dvojice<B, A>`.

? `Dvojice<B, A> prohozena() const { return {b_, a_}; }`

```start
#include <iostream>
#include <string>

int main() {
    Dvojice<int, std::string> d(7, "sedm");
    auto p = d.prohozena();
    std::cout << d.prvni() << " " << d.druhy() << " " << p.prvni() << " " << p.druhy() << "\n";
}
```
```reseni
#include <iostream>
#include <string>

template <typename A, typename B>
class Dvojice {
public:
    Dvojice(A a, B b) : a_(a), b_(b) {}

    A prvni() const { return a_; }
    B druhy() const { return b_; }
    Dvojice<B, A> prohozena() const { return {b_, a_}; }

private:
    A a_;
    B b_;
};

int main() {
    Dvojice<int, std::string> d(7, "sedm");
    auto p = d.prohozena();
    std::cout << d.prvni() << " " << d.druhy() << " " << p.prvni() << " " << p.druhy() << "\n";
}
```
```vystup
7 sedm sedm 7
```

?? Kdy vznikne kód pro `vetsi<int>`?
- Při spuštění
* Při překladu
- Při prvním volání
= Proto šablony program nezpomalují.

?? Kam se píše tělo šablony?
* Do hlavičkového souboru
- Do `.cpp`
- Kamkoli
= Překladač ho potřebuje vidět v každém souboru, který šablonu používá.

?? Co přinesly concepts?
- Rychlejší program
* Jasně zapsané požadavky na typ
- Nový kontejner
= Dřív se totéž řešilo přes SFINAE.

=== cpp-09-stl-kontejnery 15

Standardní knihovna má hotové datové struktury. Vlastní téměř nikdy nepíšeš.

## vector: výchozí volba

```cpp
std::vector<int> v = {5, 2, 8};
v.push_back(1);
v.insert(v.begin(), 9);
v.pop_back();
v.erase(v.begin() + 1);
for (int x : v) std::cout << x << " ";
std::cout << "| " << v.size() << " " << v.front() << " " << v.back() << "\n";
```
```vystup
9 2 8 | 3 9 8
```

Přidání na konec je rychlé, vkládání doprostřed posouvá zbytek.

## map a unordered_map

```cpp
std::map<std::string, int> sklad = {{"sesit", 4}, {"pero", 10}};
sklad["pero"] += 2;
sklad["guma"] = 1;
for (const auto& [nazev, kusu] : sklad) {
    std::cout << nazev << "=" << kusu << " ";
}
std::cout << sklad.contains("krida") << " " << sklad.size() << "\n";
if (auto it = sklad.find("guma"); it != sklad.end()) {
    std::cout << it->second << "\n";
}
```
```vystup
guma=1 pero=12 sesit=4 0 3
1
```

`std::map` drží klíče seřazené. `std::unordered_map` ne, ale hledá rychleji.

>! `sklad["neco"]` chybějící klíč **vytvoří** s hodnotou nula. Na dotaz použij `contains` nebo `find`.

## set

```cpp
std::set<int> s = {3, 1, 3, 2};
auto [misto, vlozeno] = s.insert(1);
std::cout << s.size() << " " << vlozeno << " " << *s.begin() << "\n";
```
```vystup
3 0 1
```

## stack, queue, priority_queue

```cpp
std::stack<int> zasobnik;
std::queue<int> fronta;
std::priority_queue<int> halda;
for (int x : {2, 9, 4}) {
    zasobnik.push(x);
    fronta.push(x);
    halda.push(x);
}
std::cout << zasobnik.top() << " " << fronta.front() << " " << halda.top() << "\n";
halda.pop();
std::cout << halda.top() << "\n";
```
```vystup
4 2 9
4
```

- **stack**: poslední dovnitř, první ven
- **queue**: kdo dřív přijde
- **priority_queue**: vždy největší

`pop()` prvek jen odebere a nic nevrací. Hodnotu si předtím přečti.

!! Nejčastější slovo

Spočítej výskyty slov ze vstupního textu a vypiš je podle abecedy jako `slovo: počet`.

? `std::map<std::string, int> pocty; pocty[slovo]++;` Tady se vytvoření nuly hodí.

```start
#include <iostream>
#include <map>
#include <sstream>
#include <string>

int main() {
    std::istringstream text("pes a kocka a pes");
    std::string slovo;
}
```
```reseni
#include <iostream>
#include <map>
#include <sstream>
#include <string>

int main() {
    std::istringstream text("pes a kocka a pes");
    std::string slovo;
    std::map<std::string, int> pocty;
    while (text >> slovo) {
        pocty[slovo]++;
    }
    for (const auto& [s, pocet] : pocty) {
        std::cout << s << ": " << pocet << "\n";
    }
}
```
```vystup
a: 2
kocka: 1
pes: 2
```

!! Závorky

Napiš funkci `spravne(const std::string& s)`, která pomocí zásobníku zjistí, jestli závorky `()` a `[]` správně sedí.

? Otevírací ulož. U zavírací zkontroluj vršek a odeber ho. Nakonec musí být zásobník prázdný.

```start
#include <iostream>
#include <stack>
#include <string>

bool spravne(const std::string& s) {
    return true;
}

int main() {
    for (std::string s : {"([])", "([)]", "((", ")"}) {
        std::cout << s << " " << (spravne(s) ? "ano" : "ne") << "\n";
    }
}
```
```reseni
#include <iostream>
#include <stack>
#include <string>

bool spravne(const std::string& s) {
    std::stack<char> z;
    for (char c : s) {
        if (c == '(' || c == '[') {
            z.push(c);
        } else {
            char ocekavana = c == ')' ? '(' : '[';
            if (z.empty() || z.top() != ocekavana) {
                return false;
            }
            z.pop();
        }
    }
    return z.empty();
}

int main() {
    for (std::string s : {"([])", "([)]", "((", ")"}) {
        std::cout << s << " " << (spravne(s) ? "ano" : "ne") << "\n";
    }
}
```
```vystup
([]) ano
([)] ne
(( ne
) ne
```

?? Co udělá `mapa["novy"]`, když klíč neexistuje?
- Vyhodí výjimku
* Vytvoří ho s výchozí hodnotou
- Vrátí `nullptr`
= Výjimku vyhodí `mapa.at("novy")`.

?? Kterým kontejnerem obvykle začít?
* `std::vector`
- `std::list`
- `std::stack`
= Data má v paměti u sebe, a proto je rychlý.

?? Co vrátí `top()` u `priority_queue<int>`?
- Nejmenší číslo
* Největší číslo
- Naposledy vložené
= Naposledy vložené vrací `stack`.

=== cpp-10-stl-algoritmy 14

Hlavička `<algorithm>` má přes sto hotových algoritmů. Pracují s **iterátory**: `begin()` ukazuje na první prvek, `end()` **za** poslední.

```cpp
std::vector<int> v = {5, 2, 8, 1, 9};
std::sort(v.begin(), v.end());
for (int x : v) std::cout << x << " ";
std::sort(v.begin(), v.end(), std::greater<>());
std::cout << "| " << v[0] << "\n";

std::cout << std::binary_search(v.rbegin(), v.rend(), 8) << " "
          << *std::max_element(v.begin(), v.end()) << " "
          << std::accumulate(v.begin(), v.end(), 0) << "\n";
```
```vystup
1 2 5 8 9 | 9
1 9 25
```

`binary_search` vyžaduje **seřazená** data, zato je rychlý i v milionech prvků. `accumulate` je v `<numeric>`.

## Lambda jako podmínka

```cpp
std::vector<int> v = {5, 2, 8, 1, 9, 4};
int hranice = 4;
auto it = std::find_if(v.begin(), v.end(), [](int x) { return x > 5; });
auto pocet = std::count_if(v.begin(), v.end(), [hranice](int x) { return x > hranice; });
std::cout << *it << " na pozici " << it - v.begin() << ", větších: " << pocet << "\n";
std::cout << std::all_of(v.begin(), v.end(), [](int x) { return x > 0; }) << "\n";
```
```vystup
8 na pozici 2, větších: 3
1
```

V hranatých závorkách je, co si lambda vezme zvenku: `[hranice]` kopii, `[&hranice]` referenci.

>! Když `find` nic nenajde, vrátí `end()`. Před použitím hvězdičky to ověř.

## Změna a mazání

```cpp
std::vector<int> v = {1, 2, 3, 4, 5, 6};
std::vector<int> ctverce;
std::transform(v.begin(), v.end(), std::back_inserter(ctverce), [](int x) { return x * x; });
std::erase_if(ctverce, [](int x) { return x % 2 == 0; });
for (int x : ctverce) std::cout << x << " ";
std::cout << "\n";
```
```vystup
1 9 25
```

`erase_if` je z C++20. Ve starším kódu uvidíš dvojici `erase` a `remove_if`.

## Ranges

C++20 umí předat celý kontejner a kroky řetězit:

```cpp
std::vector<int> v = {5, 2, 8, 1};
std::ranges::sort(v);
for (int x : v | std::views::filter([](int x) { return x > 1; })
               | std::views::transform([](int x) { return x * 10; })) {
    std::cout << x << " ";
}
std::cout << "\n";
```
```vystup
20 50 80
```

!! Seřaď žáky

Seřaď žáky podle bodů sestupně, při shodě podle jména. Vypiš jméno a body.

? Porovnání: `if (a.body != b.body) return a.body > b.body; return a.jmeno < b.jmeno;`

```start
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Zak {
    std::string jmeno;
    int body;
};

int main() {
    std::vector<Zak> zaci = {{"Jan", 80}, {"Eva", 95}, {"Adam", 80}};
    for (const auto& z : zaci) std::cout << z.jmeno << " " << z.body << "\n";
}
```
```reseni
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Zak {
    std::string jmeno;
    int body;
};

int main() {
    std::vector<Zak> zaci = {{"Jan", 80}, {"Eva", 95}, {"Adam", 80}};
    std::sort(zaci.begin(), zaci.end(), [](const Zak& a, const Zak& b) {
        if (a.body != b.body) return a.body > b.body;
        return a.jmeno < b.jmeno;
    });
    for (const auto& z : zaci) std::cout << z.jmeno << " " << z.body << "\n";
}
```
```vystup
Eva 95
Adam 80
Jan 80
```

!! Vyčisti měření

Z měření odstraň záporné hodnoty, seřaď je, odstraň opakování a vypiš je i s počtem.

? Opakování: `v.erase(std::unique(v.begin(), v.end()), v.end());`, funguje jen na seřazených.

```start
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {7, -1, 3, 7, 12, -5, 3};
}
```
```reseni
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {7, -1, 3, 7, 12, -5, 3};
    std::erase_if(v, [](int x) { return x < 0; });
    std::sort(v.begin(), v.end());
    v.erase(std::unique(v.begin(), v.end()), v.end());
    for (int x : v) std::cout << x << " ";
    std::cout << "(" << v.size() << ")\n";
}
```
```vystup
3 7 12 (3)
```

?? Kam ukazuje `v.end()`?
- Na poslední prvek
* Za poslední prvek
- Na první prvek
= Proto ho nesmíš číst.

?? Co potřebuje `binary_search`?
* Seřazená data
- Prázdný vektor
- Aspoň sto prvků
= Na neseřazených datech dá špatný výsledek.

?? Co znamená `[&x]` u lambdy?
- Kopii proměnné `x`
* Přístup k původní proměnné `x`
- Adresu funkce
= Kopii vytvoří `[x]`.

@ Moderní C++

=== cpp-11-smart-pointers 14

Chytré ukazatele uvolní paměť samy, když ji nikdo nepotřebuje. Jsou v hlavičce `<memory>`.

## unique_ptr: jediný vlastník

```cpp
struct Hrac {
    std::string jmeno;
    explicit Hrac(std::string j) : jmeno(std::move(j)) { std::cout << "vznik " << jmeno << "\n"; }
    ~Hrac() { std::cout << "zánik " << jmeno << "\n"; }
};

int main() {
    auto a = std::make_unique<Hrac>("Eva");
    std::cout << a->jmeno << "\n";
    std::unique_ptr<Hrac> b = std::move(a);
    std::cout << (a == nullptr) << " " << b->jmeno << "\n";
}
```
```vystup
vznik Eva
Eva
1 Eva
zánik Eva
```

Zkopírovat ho nejde, jen předat přes `std::move`. Původní pak zůstane prázdný. Tohle je výchozí volba, za běhu nestojí nic navíc.

## shared_ptr: víc vlastníků

Počítá, kolik ukazatelů na objekt vede. Zanikne s posledním:

```cpp
auto a = std::make_shared<int>(42);
{
    auto b = a;
    std::cout << a.use_count() << " ";
}
std::cout << a.use_count() << " " << *a << "\n";
```
```vystup
2 1 42
```

## weak_ptr: jen se dívá

Když na sebe dva objekty ukazují přes `shared_ptr`, drží se navzájem naživu a paměť uniká. Jeden směr proto udělej slabý:

```cpp
std::weak_ptr<int> pozorovatel;
{
    auto data = std::make_shared<int>(7);
    pozorovatel = data;
    if (auto p = pozorovatel.lock()) std::cout << *p << "\n";
}
std::cout << (pozorovatel.expired() ? "už neexistuje" : "žije") << "\n";
```
```vystup
7
už neexistuje
```

`lock()` vrátí `shared_ptr`, nebo prázdný, když už objekt není.

## RAII všude

Stejný princip používají soubory (`std::ofstream` se zavře sám) i zámky (`std::lock_guard`). Získáš v konstruktoru, vrátíš v destruktoru.

>! Do funkce nepředávej chytrý ukazatel, když nemá převzít vlastnictví. Stačí reference: `void vypis(const Hrac& h)` a volání `vypis(*a)`.

!! Bez delete

Přepiš program na `std::unique_ptr` a `std::make_unique`. Nesmí v něm zbýt `new` ani `delete`.

? `auto s = std::make_unique<Senzor>(21);`

```start
#include <iostream>

struct Senzor {
    int hodnota;
    explicit Senzor(int h) : hodnota(h) {}
    ~Senzor() { std::cout << "uklizeno\n"; }
};

int main() {
    Senzor* s = new Senzor(21);
    std::cout << s->hodnota << "\n";
}
```
```reseni
#include <iostream>
#include <memory>

struct Senzor {
    int hodnota;
    explicit Senzor(int h) : hodnota(h) {}
    ~Senzor() { std::cout << "uklizeno\n"; }
};

int main() {
    auto s = std::make_unique<Senzor>(21);
    std::cout << s->hodnota << "\n";
}
```
```vystup
21
uklizeno
```

!! Rozetni kruh

Rodič a dítě na sebe ukazují a nikdy se neuvolní. Změň jeden ukazatel tak, aby program vypsal oba zániky, a vypiš předtím jméno rodiče přes dítě.

? Dítě má mít `std::weak_ptr<Osoba> rodic`. Jméno: `dite->rodic.lock()->jmeno`.

```start
#include <iostream>
#include <memory>
#include <string>

struct Osoba {
    std::string jmeno;
    std::shared_ptr<Osoba> dite;
    std::shared_ptr<Osoba> rodic;
    explicit Osoba(std::string j) : jmeno(std::move(j)) {}
    ~Osoba() { std::cout << "zánik " << jmeno << "\n"; }
};

int main() {
    auto eva = std::make_shared<Osoba>("Eva");
    eva->dite = std::make_shared<Osoba>("Jan");
    eva->dite->rodic = eva;
}
```
```reseni
#include <iostream>
#include <memory>
#include <string>

struct Osoba {
    std::string jmeno;
    std::shared_ptr<Osoba> dite;
    std::weak_ptr<Osoba> rodic;
    explicit Osoba(std::string j) : jmeno(std::move(j)) {}
    ~Osoba() { std::cout << "zánik " << jmeno << "\n"; }
};

int main() {
    auto eva = std::make_shared<Osoba>("Eva");
    eva->dite = std::make_shared<Osoba>("Jan");
    eva->dite->rodic = eva;
    std::cout << eva->dite->rodic.lock()->jmeno << "\n";
}
```
```vystup
Eva
zánik Eva
zánik Jan
```

?? Který chytrý ukazatel zvolit nejdřív?
* `unique_ptr`
- `shared_ptr`
- `weak_ptr`
= Sdílení přidej, až když má objekt opravdu víc vlastníků.

?? Kdy zanikne objekt v `shared_ptr`?
- Na konci programu
* Když zanikne poslední `shared_ptr` na něj
- Po zavolání `delete`
= Počet ukáže `use_count()`.

?? K čemu je `weak_ptr`?
- Zmenšuje paměť
* Sleduje objekt, ale nedrží ho naživu
- Je to rychlejší `unique_ptr`
= Rozetne kruh, ve kterém se objekty drží navzájem.

=== cpp-12-move-sémantika 15

Kopírovat vektor s milionem prvků je drahé. Když původní už nepotřebuješ, stačí **převzít** jeho obsah. Tomu se říká přesun.

```cpp
std::vector<int> a = {1, 2, 3};
std::vector<int> b = std::move(a);
std::cout << a.size() << " " << b.size() << "\n";

std::string jmeno = "Eva";
std::vector<std::string> lide;
lide.push_back(jmeno);            // kopie
lide.push_back(std::move(jmeno)); // přesun
std::cout << lide[0] << " " << lide[1] << "\n";
```
```vystup
0 3
Eva Eva
```

`std::move` nic nepřesouvá. Jen řekne „tenhle objekt už nebudu potřebovat“, a přesouvací konstruktor toho využije.

>! Přesunutý objekt je platný, ale jeho obsah je neurčitý. Smíš do něj přiřadit, číst ho ne.

## lvalue a rvalue

- **lvalue** má jméno a žije dál: `x`, `lide[0]`
- **rvalue** je dočasná: `5`, `a + b`, výsledek funkce

`T&&` je reference na rvalue. Podle ní překladač vybere přesun místo kopie:

```cpp
void zpracuj(const std::string&) { std::cout << "kopíruju\n"; }
void zpracuj(std::string&&) { std::cout << "přebírám\n"; }

int main() {
    std::string s = "text";
    zpracuj(s);
    zpracuj("dočasný");
    zpracuj(std::move(s));
}
```
```vystup
kopíruju
přebírám
přebírám
```

## Vlastní přesun

```cpp
class Buffer {
public:
    explicit Buffer(int n) : n_(n), data_(new int[n]{}) {}
    ~Buffer() { delete[] data_; }

    Buffer(Buffer&& jiny) noexcept
        : n_(std::exchange(jiny.n_, 0)), data_(std::exchange(jiny.data_, nullptr)) {}
    Buffer& operator=(Buffer&& jiny) noexcept {
        std::swap(n_, jiny.n_);
        std::swap(data_, jiny.data_);
        return *this;
    }
    int velikost() const { return n_; }

private:
    int n_;
    int* data_;
};

int main() {
    Buffer a(1000);
    Buffer b = std::move(a);
    std::cout << a.velikost() << " " << b.velikost() << "\n";
}
```
```vystup
0 1000
```

Vezme ukazatel a původnímu nechá `nullptr`. `noexcept` slibuje, že nevyhodí výjimku. Bez něj bude `std::vector` při zvětšování raději kopírovat.

S kopírováním dohromady je to **pravidlo pěti**. A opět platí: použij hotové kontejnery a nemusíš psát nic.

> Z funkce vracej místní proměnnou prostě `return vysledek;`. Překladač kopii odstraní sám a `std::move` by mu v tom jen bránil.

!! Předej text dál

Konstruktor třídy `Clanek` text dvakrát kopíruje. Uprav ho tak, aby parametr do vlastnosti **přesunul**, a při volání přesuň i proměnnou `text`. Vypiš délku uloženého textu.

? `: obsah_(std::move(obsah))` a `Clanek c(std::move(text));`

```start
#include <iostream>
#include <string>
#include <utility>

class Clanek {
public:
    explicit Clanek(std::string obsah) : obsah_(obsah) {}
    std::size_t delka() const { return obsah_.size(); }

private:
    std::string obsah_;
};

int main() {
    std::string text(1000, 'x');
    Clanek c(text);
    std::cout << text.size() << "\n";
}
```
```reseni
#include <iostream>
#include <string>
#include <utility>

class Clanek {
public:
    explicit Clanek(std::string obsah) : obsah_(std::move(obsah)) {}
    std::size_t delka() const { return obsah_.size(); }

private:
    std::string obsah_;
};

int main() {
    std::string text(1000, 'x');
    Clanek c(std::move(text));
    std::cout << c.delka() << "\n";
}
```
```vystup
1000
```

!! Jen přesun

Doplň třídě `Spojeni` přesouvací konstruktor a zakaž kopírování. Přesunuté spojení má id 0 a jeho destruktor nic nevypíše.

? `Spojeni(Spojeni&& s) noexcept : id_(std::exchange(s.id_, 0)) {}` a `Spojeni(const Spojeni&) = delete;`

```start
#include <iostream>
#include <utility>

class Spojeni {
public:
    explicit Spojeni(int id) : id_(id) {}
    ~Spojeni() {
        if (id_ != 0) std::cout << "zavírám " << id_ << "\n";
    }
    int id() const { return id_; }

private:
    int id_;
};

int main() {
    Spojeni a(7);
    Spojeni b = std::move(a);
    std::cout << a.id() << " " << b.id() << "\n";
}
```
```reseni
#include <iostream>
#include <utility>

class Spojeni {
public:
    explicit Spojeni(int id) : id_(id) {}
    ~Spojeni() {
        if (id_ != 0) std::cout << "zavírám " << id_ << "\n";
    }
    Spojeni(const Spojeni&) = delete;
    Spojeni& operator=(const Spojeni&) = delete;
    Spojeni(Spojeni&& s) noexcept : id_(std::exchange(s.id_, 0)) {}
    int id() const { return id_; }

private:
    int id_;
};

int main() {
    Spojeni a(7);
    Spojeni b = std::move(a);
    std::cout << a.id() << " " << b.id() << "\n";
}
```
```vystup
0 7
zavírám 7
```

?? Co udělá samotné `std::move(x)`?
- Přesune data
* Jen označí `x` jako objekt, ze kterého se smí brát
- Smaže `x`
= Práci odvede až přesouvací konstruktor nebo přiřazení.

?? Co smíš s přesunutým objektem?
* Přiřadit mu novou hodnotu
- Spolehnout se na jeho obsah
- Nic, program spadne
= Obsah je neurčitý, i když u vektoru bývá prázdný.

?? Proč psát k přesunu `noexcept`?
- Je to povinné
* `std::vector` ho jinak při zvětšování nepoužije
- Zrychlí překlad
= Kontejner potřebuje jistotu, že přesun uprostřed neselže.

@ Závěrečný projekt

=== cpp-13-malý-projekt 60

Postavíš textovou hru: hrdina, nepřátelé, souboje na kola a předměty.

## Návrh

- `Postava` abstraktní základ: jméno, životy, útok
- `Hrdina` a `Goblin` potomci s vlastním chováním
- `Predmet` co jde použít
- `Souboj` pravidla: kdo je na řadě, kdy je konec

Hrdina vlastní předměty přes `std::unique_ptr`. Souboj postavy jen používá, stačí mu reference.

## Náhoda, kterou jde testovat

```cpp
std::mt19937 generator(42);
std::uniform_int_distribution<int> kostka(1, 6);
bool vporadku = true;
for (int i = 0; i < 100; ++i) {
    int h = kostka(generator);
    if (h < 1 || h > 6) vporadku = false;
}
std::cout << (vporadku ? "hody 1 až 6" : "chyba") << "\n";
```
```vystup
hody 1 až 6
```

Pevné semínko (42) dá pokaždé stejné hody, hodí se na testy. Ve hře použij `std::random_device{}()`.

>! `rand() % 6` nech být. Rozdělení není rovnoměrné a generátor je slabý.

## Kostra hry

```cpp nespoustet
int main() {
    Hrdina hrdina("Eva");
    std::vector<std::unique_ptr<Postava>> nepratele;
    nepratele.push_back(std::make_unique<Goblin>());
    nepratele.push_back(std::make_unique<Drak>());

    for (auto& nepritel : nepratele) {
        if (!souboj(hrdina, *nepritel)) {
            std::cout << "Konec hry\n";
            return 0;
        }
    }
    std::cout << "Vyhrál jsi!\n";
}
```

## Postup

1. Postavy a souboj (první cvičení).
2. Inventář (druhé cvičení).
3. Volba hráče přes `std::cin`: útok, předmět, útěk.
4. Mapa: místnosti ve `std::map<std::string, Mistnost>` a východy mezi nimi.
5. Uložení hry do souboru přes `std::ofstream`.

!! 1. Souboj

Doplň abstraktní třídu `Postava` (jméno, životy, `virtual int utok() const = 0`, `zasah(int)`, `zije()`) a funkci `souboj`. Začíná `a`, útočí se střídavě, po každém zásahu se vypíše `X → Y (zbývá Z)`. Životy neklesnou pod nulu. Vrátí `true`, když vyhraje `a`.

? Ve smyčce útočí `utocnik` na `obrance`, pak je prohoď. Ukazatele: `Postava* utocnik = &a;`

```start
#include <algorithm>
#include <iostream>
#include <string>
#include <utility>

class Hrdina : public Postava {
public:
    Hrdina() : Postava("Eva", 20) {}
    int utok() const override { return 6; }
};

class Goblin : public Postava {
public:
    Goblin() : Postava("Goblin", 11) {}
    int utok() const override { return 4; }
};

int main() {
    Hrdina h;
    Goblin g;
    std::cout << (souboj(h, g) ? "výhra" : "prohra") << "\n";
}
```
```reseni
#include <algorithm>
#include <iostream>
#include <string>
#include <utility>

class Postava {
public:
    Postava(std::string jmeno, int zivoty) : jmeno_(std::move(jmeno)), zivoty_(zivoty) {}
    virtual ~Postava() = default;

    virtual int utok() const = 0;
    void zasah(int sila) { zivoty_ = std::max(0, zivoty_ - sila); }
    bool zije() const { return zivoty_ > 0; }
    int zivoty() const { return zivoty_; }
    const std::string& jmeno() const { return jmeno_; }

private:
    std::string jmeno_;
    int zivoty_;
};

bool souboj(Postava& a, Postava& b) {
    Postava* utocnik = &a;
    Postava* obrance = &b;
    while (a.zije() && b.zije()) {
        obrance->zasah(utocnik->utok());
        std::cout << utocnik->jmeno() << " → " << obrance->jmeno()
                  << " (zbývá " << obrance->zivoty() << ")\n";
        std::swap(utocnik, obrance);
    }
    return a.zije();
}

class Hrdina : public Postava {
public:
    Hrdina() : Postava("Eva", 20) {}
    int utok() const override { return 6; }
};

class Goblin : public Postava {
public:
    Goblin() : Postava("Goblin", 11) {}
    int utok() const override { return 4; }
};

int main() {
    Hrdina h;
    Goblin g;
    std::cout << (souboj(h, g) ? "výhra" : "prohra") << "\n";
}
```
```vystup
Eva → Goblin (zbývá 5)
Goblin → Eva (zbývá 16)
Eva → Goblin (zbývá 0)
výhra
```

!! 2. Inventář

Napiš třídu `Inventar`, která vlastní předměty. `pridej` předmět převezme, `pouzij(nazev, zivoty)` ho použije na životy, odebere a vrátí `true`. Neznámý název vrátí `false`.

? `std::find_if` podle názvu, potom `(*it)->pouzij(zivoty)` a `erase(it)`.

```start
#include <algorithm>
#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Predmet {
public:
    virtual ~Predmet() = default;
    virtual std::string nazev() const = 0;
    virtual void pouzij(int& zivoty) = 0;
};

class Lektvar : public Predmet {
public:
    std::string nazev() const override { return "lektvar"; }
    void pouzij(int& zivoty) override { zivoty += 10; }
};

class Inventar {
};

int main() {
    Inventar inv;
    inv.pridej(std::make_unique<Lektvar>());
    int zivoty = 5;
    std::cout << inv.pouzij("lektvar", zivoty) << inv.pouzij("lektvar", zivoty) << " " << zivoty << "\n";
}
```
```reseni
#include <algorithm>
#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Predmet {
public:
    virtual ~Predmet() = default;
    virtual std::string nazev() const = 0;
    virtual void pouzij(int& zivoty) = 0;
};

class Lektvar : public Predmet {
public:
    std::string nazev() const override { return "lektvar"; }
    void pouzij(int& zivoty) override { zivoty += 10; }
};

class Inventar {
public:
    void pridej(std::unique_ptr<Predmet> p) { predmety_.push_back(std::move(p)); }

    bool pouzij(const std::string& nazev, int& zivoty) {
        auto it = std::find_if(predmety_.begin(), predmety_.end(),
                               [&](const auto& p) { return p->nazev() == nazev; });
        if (it == predmety_.end()) {
            return false;
        }
        (*it)->pouzij(zivoty);
        predmety_.erase(it);
        return true;
    }

private:
    std::vector<std::unique_ptr<Predmet>> predmety_;
};

int main() {
    Inventar inv;
    inv.pridej(std::make_unique<Lektvar>());
    int zivoty = 5;
    std::cout << inv.pouzij("lektvar", zivoty) << inv.pouzij("lektvar", zivoty) << " " << zivoty << "\n";
}
```
```vystup
10 15
```

?? Proč souboj bere postavy jako referenci?
* Jen je používá, nevlastní je, a zůstane polymorfismus
- Je to kratší
- Kopie by byla přesnější
= Kopie do typu `Postava` by navíc potomka ořezala.

?? K čemu je pevné semínko náhody?
- Zrychlí hru
* Hody jsou pokaždé stejné, takže jde psát testy
- Hody jsou spravedlivější
= Ve skutečné hře použij `std::random_device`.

?? Kdo vlastní předmět po `pridej(std::move(p))`?
- Volající
* Inventář
- Nikdo
= Původní `unique_ptr` je po přesunu prázdný.
