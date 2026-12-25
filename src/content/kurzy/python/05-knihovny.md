@ Standardní knihovna v praxi

=== python-34-práce-s-datem-a-časem 15

Modul `datetime` má čtyři hlavní typy: `date` (den), `time` (čas), `datetime` (obojí) a `timedelta` (doba).

```python
from datetime import date, datetime, timedelta

vanoce = date(2027, 12, 24)
prazdniny = date(2027, 7, 1)
print((vanoce - prazdniny).days, "dní")
print(vanoce + timedelta(weeks=1))
print(vanoce.weekday(), vanoce.isoweekday())
```
```vystup
176 dní
2027-12-31
4 5
```

Odečtením dvou dat vznikne `timedelta`, její přičtení dá nové datum. Python sám ví o přestupných rocích i délkách měsíců. `weekday()` čísluje od nuly (pondělí), `isoweekday()` od jedničky.

Dnešek vrátí `date.today()`, přesný čas `datetime.now()`.

## Text na datum a zpět

- `strftime` z data udělá text
- `strptime` z textu udělá datum

Značky: `%d` den, `%m` měsíc, `%Y` rok, `%H` hodina, `%M` minuta.

```python
from datetime import datetime

start = datetime.strptime("15.09.2027 08:30", "%d.%m.%Y %H:%M")
print(start)
print(start.strftime("%H:%M dne %d. %m."))
print(start.isoformat())
```
```vystup
2027-09-15 08:30:00
08:30 dne 15. 09.
2027-09-15T08:30:00
```

Pro ukládání používej formát ISO (`2027-09-15`). Je jednoznačný a jako text se řadí správně.

>! Datum a čas bez časového pásma jsou nejednoznačné. Když program používají lidé v různých zemích nebo ho pouštíš na serveru, přidej pásmo: `datetime.now(ZoneInfo("Europe/Prague"))` z modulu `zoneinfo`.

!! Kolik dní zbývá

Napiš `zbyva(dnes, cil)`, která dostane dvě data jako text ve tvaru `24.12.2027` a vrátí počet dní do cíle. Když už cíl minul, vrátí 0.

? Oba texty převeď přes `datetime.strptime(text, "%d.%m.%Y")`, odečti je a vezmi `.days`. Zápornou hodnotu ošetří `max(0, …)`.

```start
from datetime import datetime

def zbyva(dnes, cil):
    return 0
```
```reseni
from datetime import datetime

def zbyva(dnes, cil):
    vzor = "%d.%m.%Y"
    rozdil = datetime.strptime(cil, vzor) - datetime.strptime(dnes, vzor)
    return max(0, rozdil.days)
```
```testy
# test: Do Vánoc od 1. 12. zbývá 23 dní
assert zbyva("1.12.2027", "24.12.2027") == 23
# test: Přestupný únor má 29 dní
assert zbyva("28.2.2028", "1.3.2028") == 2
# test: Minulé datum dá 0
assert zbyva("2.1.2027", "1.1.2027") == 0
```

!! Nejbližší pátek

Napiš `patek(den)`, která k datu vrátí nejbližší pátek. Když je zadaný den pátek, vrátí ho.

? Pátek má `weekday()` rovno 4. Počet dní dopředu je `(4 - den.weekday()) % 7`.

```start
from datetime import date, timedelta

def patek(den):
    return den
```
```reseni
from datetime import date, timedelta

def patek(den):
    return den + timedelta(days=(4 - den.weekday()) % 7)
```
```testy
# test: Z pondělí 6. 9. 2027 je to 10. 9.
from datetime import date
assert patek(date(2027, 9, 6)) == date(2027, 9, 10)
# test: Pátek zůstane pátkem
assert patek(date(2027, 9, 10)) == date(2027, 9, 10)
# test: Ze soboty se jde na další týden
assert patek(date(2027, 9, 11)) == date(2027, 9, 17)
```

?? Co vznikne odečtením dvou `date`?
- Číslo
* `timedelta`
- Další `date`
= Počet dní z ní dostaneš přes `.days`.

?? Která funkce udělá z textu datum?
- `strftime`
* `strptime`
- `isoformat`
= P jako parse, tedy rozebrat text. F jako format, tedy vytvořit text.

?? Proč ukládat datum jako `2027-09-15`?
* Je jednoznačné a jako text se řadí správně
- Zabírá nejméně místa
- Jiný formát Python neumí
= Zápis `03/04/2027` v USA znamená 4. března, u nás 3. dubna.

=== python-35-náhodná-čísla 13

Modul `random` umí víc než hodit kostkou.

```python
import random

random.seed(1)
kostka = random.randint(1, 6)       # obě meze včetně
karta = random.choice(["♠", "♥", "♦", "♣"])
tri = random.sample(range(1, 50), 3)  # bez opakování
balicek = [1, 2, 3, 4]
random.shuffle(balicek)             # zamíchá na místě
print(1 <= kostka <= 6, len(set(tri)) == 3, sorted(balicek))
```
```vystup
True True [1, 2, 3, 4]
```

`choice` bere jeden prvek, `choices(s, k=5)` víc prvků s opakováním, `sample` bez opakování. `choices` umí i váhy: `choices(["nic", "poklad"], weights=[95, 5])`.

## Semínko

Počítač náhodu jen předstírá. Čísla počítá z počáteční hodnoty zvané semínko (seed). Se stejným semínkem dostaneš vždy stejnou řadu, což se hodí v testech a hrách, kde má být svět opakovatelný.

```python
import random

random.seed(42)
a = [random.random() for _ in range(3)]
random.seed(42)
b = [random.random() for _ in range(3)]
print(a == b)
```
```vystup
True
```

## Hesla patří do secrets

Z několika výstupů modulu `random` jde další hodnoty dopočítat. Na hesla, tokeny a cokoli bezpečnostního použij `secrets`.

```python
import secrets
import string

znaky = string.ascii_letters + string.digits
heslo = "".join(secrets.choice(znaky) for _ in range(16))
print(len(heslo), all(z in znaky for z in heslo))
```
```vystup
16 True
```

> Než náhodě uvěříš, spočítej si to. Hoď virtuální kostkou desettisíckrát a podívej se, jestli každé číslo padlo zhruba v šestině případů.

!! Generátor hesel

Napiš `heslo(delka)`, která vrátí heslo z písmen a číslic. Musí obsahovat aspoň jednu číslici a aspoň jedno velké písmeno. Použij modul `secrets`.

? Generuj hesla ve smyčce `while True`, dokud nesplní obě podmínky. Ověříš je přes `any(z.isdigit() for z in h)`.

```start
import secrets
import string

def heslo(delka):
    return "a" * delka
```
```reseni
import secrets
import string

def heslo(delka):
    znaky = string.ascii_letters + string.digits
    while True:
        h = "".join(secrets.choice(znaky) for _ in range(delka))
        if any(z.isdigit() for z in h) and any(z.isupper() for z in h):
            return h
```
```testy
# test: Délka sedí
assert len(heslo(12)) == 12 and len(heslo(20)) == 20
# test: Dvě stě hesel splňuje podmínky
for _ in range(200):
    h = heslo(8)
    assert any(z.isdigit() for z in h) and any(z.isupper() for z in h), h
# test: Hesla se neopakují
assert len({heslo(12) for _ in range(50)}) == 50
# test: Používá `secrets`
assert "secrets." in kod and "random." not in kod
```

!! Sportka

Napiš `losuj()`, která vrátí seřazený seznam šesti **různých** čísel od 1 do 49, a `uhodnuto(tiket, tah)`, která vrátí počet shodných čísel.

? Různá čísla vybere `random.sample(range(1, 50), 6)`. Shodu spočítá průnik množin.

```start
import random

def losuj():
    return []

def uhodnuto(tiket, tah):
    return 0
```
```reseni
import random

def losuj():
    return sorted(random.sample(range(1, 50), 6))

def uhodnuto(tiket, tah):
    return len(set(tiket) & set(tah))
```
```testy
# test: Šest různých čísel v rozsahu
for _ in range(300):
    t = losuj()
    assert len(set(t)) == 6 and min(t) >= 1 and max(t) <= 49 and t == sorted(t), t
# test: Losuje i krajní čísla
v = {c for _ in range(1500) for c in losuj()}
assert 1 in v and 49 in v, "V rozsahu chybí 1 nebo 49."
# test: Počítá shody
assert uhodnuto([1, 2, 3, 4, 5, 6], [4, 5, 6, 7, 8, 9]) == 3
```

?? Která čísla může vrátit `random.randint(1, 6)`?
* 1 až 6
- 1 až 5
- 0 až 6
= Na rozdíl od `range()` jsou obě meze včetně.

?? Proč na hesla nepoužít `random`?
- Umí jen čísla
* Jeho výstup jde předpovědět
- Je pomalý
= Pro bezpečnost je modul `secrets`, který bere náhodu z operačního systému.

?? K čemu je `random.seed(42)`?
- Zaručí skutečnou náhodu
* Zajistí stejnou řadu čísel při každém spuštění
- Omezí čísla na 42
= Hodí se v testech, kde potřebuješ opakovatelný výsledek.

=== python-36-regulární-výrazy 18

Regulární výraz je vzor, který popisuje, jak text vypadá. Hodí se, když `find()` a `split()` nestačí: najdi všechna telefonní čísla, ověř tvar SPZ.

```python
import re

text = "Schůzka 15.3. v 9:30, další 7.11. ve 14:05."
print(re.findall(r"\d+\.\d+\.", text))
print(re.findall(r"\d{1,2}:\d{2}", text))
```
```vystup
['15.3.', '7.11.']
['9:30', '14:05']
```

Vzor piš do řetězce s `r` na začátku, aby si Python nevykládal zpětná lomítka po svém.

## Stavební kameny

- `\d` číslice, `\w` písmeno, číslice nebo podtržítko, `\s` mezera; velké písmeno znamená opak
- `.` jakýkoli znak, `[abc]` jeden z uvedených, `[^abc]` jiný než uvedené
- `+` jednou a víc, `*` nula a víc, `?` nejvýš jednou, `{2,4}` dvakrát až čtyřikrát
- `^` začátek, `$` konec textu
- `|` nebo, `( )` skupina

Tečka je speciální znak. Skutečnou tečku zapíšeš `\.`.

## Funkce

- `re.search` najde první výskyt kdekoli
- `re.fullmatch` ověří, že vzoru odpovídá **celý** text
- `re.findall` vrátí všechny výskyty
- `re.sub` nahradí

```python
import re

print(bool(re.fullmatch(r"\d{3} ?\d{2}", "602 00")))
print(bool(re.fullmatch(r"\d{3} ?\d{2}", "602 000")))
print(re.sub(r"\d", "*", "PIN 1234"))
```
```vystup
True
False
PIN ****
```

## Skupiny

Závorky z nálezu vytáhnou část. Skupinu jde i pojmenovat.

```python
import re

m = re.search(r"(?P<jmeno>\w+)@(?P<domena>[\w.]+)", "Piš na eva@skola.cz")
if m:
    print(m.group(0), m["jmeno"], m["domena"])
```
```vystup
eva@skola.cz eva skola.cz
```

>! `+` a `*` jsou hladové, berou co nejvíc. Na textu `<b>a</b>` najde `<.+>` celý text. Nejkratší shodu chce `<.+?>`.

> Vzor si zkoušej na webu regex101.com. Vysvětlí ti každý znak. Celé HTML ale regulárními výrazy nerozebírej, na to jsou knihovny.

!! Kontakty z textu

Do `emaily` ulož všechny e-maily z textu a do `telefony` všechna telefonní čísla ve tvaru `601 234 567`.

? E-mail: `[\w.]+@[\w.]+\.\w+`. Telefon: třikrát tři číslice oddělené mezerou.

```start
import re

text = "Eva (eva.mala@skola.cz, 601 234 567) a Jan: jan@firma.eu, tel. 777 111 222."
emaily = []
telefony = []
```
```reseni
import re

text = "Eva (eva.mala@skola.cz, 601 234 567) a Jan: jan@firma.eu, tel. 777 111 222."
emaily = re.findall(r"[\w.]+@[\w.]+\.\w+", text)
telefony = re.findall(r"\d{3} \d{3} \d{3}", text)
print(emaily, telefony)
```
```testy
# test: Dva e-maily
assert emaily == ["eva.mala@skola.cz", "jan@firma.eu"], emaily
# test: Dva telefony
assert telefony == ["601 234 567", "777 111 222"], telefony
# test: Hledá vzorem
assert "re.findall" in kod or "re.finditer" in kod
```

!! Ověření času

Napiš `je_cas(text)`, která vrátí `True` jen pro platný čas `HH:MM` od `00:00` do `23:59`.

? Hodiny jsou `([01]\d|2[0-3])`, minuty `[0-5]\d`. Použij `re.fullmatch` a výsledek převeď na `bool`.

```start
import re

def je_cas(text):
    return ":" in text
```
```reseni
import re

def je_cas(text):
    return bool(re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", text))
```
```testy
# test: Platné časy
assert all(je_cas(t) is True for t in ["00:00", "09:30", "19:05", "23:59"])
# test: Neplatné časy
for t in ["24:00", "12:60", "9:30", "12:5", "12:300", "x12:30"]:
    assert je_cas(t) is False, f"{t} neplatí."
```

?? Co znamená `\d{2,4}`?
- Číslo 2 nebo 4
* Dvě až čtyři číslice za sebou
- Číslice opakovaná 24×
= Složené závorky určují počet opakování.

?? Která funkce ověří, že vzoru odpovídá celý text?
- `re.search`
* `re.fullmatch`
- `re.findall`
= `search` by byl spokojený i s výskytem uprostřed delšího textu.

?? Jak ve vzoru zapíšeš skutečnou tečku?
- `.`
* `\.`
- `(.)`
= Samotná tečka znamená jakýkoli znak.

=== python-37-práce-s-http 16

Prohlížeč, mobilní aplikace i tvůj program si s webovými službami povídají stejně: pošlou **požadavek** a dostanou **odpověď**.

- Metoda říká, co chceš: `GET` čte, `POST` vytváří, `PUT` a `PATCH` mění, `DELETE` maže.
- Stavový kód říká, jak to dopadlo: 2xx v pořádku, 3xx přesměrování, 4xx chyba na tvé straně (404 nenalezeno, 401 nepřihlášen), 5xx chyba serveru.
- Hlavičky nesou doplňující údaje, tělo samotná data, nejčastěji JSON.

Nejoblíbenější knihovna je `requests`. Není součástí Pythonu, nainstaluješ ji příkazem `python -m pip install requests`. Tento příklad si spusť u sebe:

```python nespoustet
import requests

r = requests.get(
    "https://api.github.com/repos/python/cpython",
    timeout=10,
)
r.raise_for_status()
data = r.json()
print(data["full_name"], data["stargazers_count"])
```

- `timeout` nastav vždy. Bez něj může program čekat navěky.
- `raise_for_status()` vyhodí výjimku při kódu 4xx a 5xx.
- `r.json()` převede tělo na slovníky a seznamy.

## Parametry a odesílání dat

```python nespoustet
requests.get("https://httpbin.org/get", params={"q": "žlutý kůň"}, timeout=10)
requests.post("https://httpbin.org/post", json={"jmeno": "Eva"}, timeout=10)
```

`params` se postará o správné zakódování mezer a diakritiky v adrese. Jak to vypadá, uvidíš i bez internetu:

```python
from urllib.parse import urlencode, urlsplit, parse_qs

adresa = "https://example.com/hledej?" + urlencode({"q": "žlutý kůň", "strana": 2})
print(adresa)
print(parse_qs(urlsplit(adresa).query))
```
```vystup
https://example.com/hledej?q=%C5%BElut%C3%BD+k%C5%AF%C5%88&strana=2
{'q': ['žlutý kůň'], 'strana': ['2']}
```

>! Klíče k API nepatří do kódu, kde je uvidí každý, kdo ho dostane do ruky. Ulož je do proměnné prostředí a čti přes `os.environ["API_KLIC"]`.

Každá služba má omezení, kolik požadavků za hodinu snese. Přečti si její dokumentaci a mezi požadavky dělej pauzy.

!! Zpracuj odpověď

Napiš `zpracuj(kod, telo)`. Dostane stavový kód a tělo odpovědi jako text. Pro 2xx vrátí data z JSON, pro 404 vrátí `None`, pro ostatní kódy vyhodí `RuntimeError` s kódem v textu.

? 2xx poznáš jako `200 <= kod < 300`. Text převede `json.loads(telo)`.

```start
import json

def zpracuj(kod, telo):
    return telo
```
```reseni
import json

def zpracuj(kod, telo):
    if 200 <= kod < 300:
        return json.loads(telo)
    if kod == 404:
        return None
    raise RuntimeError(f"Server vrátil {kod}")
```
```testy
# test: Úspěch vrátí data
assert zpracuj(200, '{"a": [1, 2]}') == {"a": [1, 2]} and zpracuj(201, "5") == 5
# test: 404 vrátí None
assert zpracuj(404, "nenalezeno") is None
# test: 500 vyhodí chybu s kódem
try:
    zpracuj(500, "")
except RuntimeError as e:
    assert "500" in str(e), "V textu chyby má být kód."
else:
    raise AssertionError("Čekám RuntimeError.")
```

!! Sestav adresu

Napiš `adresa(zaklad, **parametry)`, která k základní adrese připojí parametry za otazník. Parametry s hodnotou `None` vynech. Bez parametrů vrátí jen základ.

? Nejdřív parametry vyfiltruj přes dict comprehension, pak použij `urlencode`.

```start
from urllib.parse import urlencode

def adresa(zaklad, **parametry):
    return zaklad
```
```reseni
from urllib.parse import urlencode

def adresa(zaklad, **parametry):
    p = {k: v for k, v in parametry.items() if v is not None}
    return f"{zaklad}?{urlencode(p)}" if p else zaklad
```
```testy
# test: Připojí parametry
assert adresa("https://a.cz/x", q="pes", strana=2) == "https://a.cz/x?q=pes&strana=2"
# test: Zakóduje diakritiku a mezery
assert adresa("https://a.cz", q="kůň a") == "https://a.cz?q=k%C5%AF%C5%88+a"
# test: None vynechá
assert adresa("https://a.cz", q=None) == "https://a.cz"
```

?? Co znamená stavový kód 404?
- Chyba serveru
* Zadaná adresa neexistuje
- Požadavek byl úspěšný
= Kódy 4xx značí problém na straně toho, kdo se ptá.

?? Proč nastavovat `timeout`?
* Aby program nečekal navěky na server, který neodpovídá
- Aby byl požadavek rychlejší
- Je to povinný parametr
= Knihovna `requests` sama žádný limit nemá.

?? Kterou metodou se data jen čtou?
- `POST`
- `DELETE`
* `GET`
= `GET` nemá na serveru nic měnit, takže ho jde bez obav zopakovat.

=== python-38-web-scraping-základy 16

Když web nenabízí API, jde data přečíst přímo z jeho HTML. Říká se tomu scraping. Nejdřív ale zkontroluj, jestli to smíš:

1. Nemá web API nebo data ke stažení? Pak je použij.
2. Co říkají podmínky použití a soubor `/robots.txt`?
3. Nestahuj osobní údaje a mezi požadavky dělej pauzy.

HTML je strom značek. Prvky poznáš podle značky (`h2`), třídy (`class="cena"`) nebo identifikátoru (`id="menu"`). Podle toho je hledají **selektory**: `h2`, `.cena`, `#menu`, `div.karta a`.

## BeautifulSoup

Knihovnu nainstaluješ přes `python -m pip install beautifulsoup4`. Příklad pro tvůj počítač:

```python nespoustet
import requests
from bs4 import BeautifulSoup

html = requests.get("https://books.toscrape.com/", timeout=10).text
stranka = BeautifulSoup(html, "html.parser")
for kniha in stranka.select("article.product_pod")[:5]:
    nazev = kniha.select_one("h3 a")["title"]
    cena = kniha.select_one(".price_color").get_text(strip=True)
    print(nazev, cena)
```

Web books.toscrape.com vznikl přímo pro nácvik scrapingu.

- `select("selektor")` vrátí všechny odpovídající prvky, `select_one` první
- `prvek["href"]` je hodnota atributu, `get_text(strip=True)` text uvnitř

## Bez knihovny

Standardní modul `html.parser` prochází značky jednu po druhé a volá tvoje metody.

```python
from html.parser import HTMLParser

class Odkazy(HTMLParser):
    def __init__(self):
        super().__init__()
        self.nalezene = []
    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.nalezene.append(dict(attrs).get("href"))

p = Odkazy()
p.feed('<p><a href="/kurzy">Kurzy</a> a <a href="/blog">Blog</a></p>')
print(p.nalezene)
```
```vystup
['/kurzy', '/blog']
```

>! Scraper je křehký. Jakmile web změní vzhled, selektory přestanou sedět. Vždy počítej s tím, že prvek na stránce nebude.

!! Nadpisy ze stránky

Pomocí `HTMLParser` ulož do `nadpisy` texty všech značek `h2` ze stránky v proměnné `html`.

? Veď si příznak `self.v_nadpisu`. Zapne ho `handle_starttag` u `h2`, vypne `handle_endtag`. Text přichází do metody `handle_data(self, data)`.

```start
from html.parser import HTMLParser

html = """
<h1>Kurzy</h1>
<div><h2>Python</h2><p>47 lekcí</p></div>
<div><h2>SQL</h2><p>19 lekcí</p></div>
"""
nadpisy = []
```
```reseni
from html.parser import HTMLParser

html = """
<h1>Kurzy</h1>
<div><h2>Python</h2><p>47 lekcí</p></div>
<div><h2>SQL</h2><p>19 lekcí</p></div>
"""

class Nadpisy(HTMLParser):
    def __init__(self):
        super().__init__()
        self.v_nadpisu = False
        self.nalezene = []

    def handle_starttag(self, tag, attrs):
        if tag == "h2":
            self.v_nadpisu = True

    def handle_endtag(self, tag):
        if tag == "h2":
            self.v_nadpisu = False

    def handle_data(self, data):
        if self.v_nadpisu:
            self.nalezene.append(data.strip())

p = Nadpisy()
p.feed(html)
nadpisy = p.nalezene
print(nadpisy)
```
```testy
# test: Nadpisy jsou Python a SQL
assert nadpisy == ["Python", "SQL"], nadpisy
# test: Čte je z HTML
assert "HTMLParser)" in kod
```

!![fill] Selektor

Stránka obsahuje tento kus HTML:

`<div class="karta"><span class="cena">99 Kč</span></div>`

Napiš CSS selektor, který vybere prvky s třídou `cena` jen uvnitř prvků s třídou `karta`.

? Třída se zapisuje tečkou, „uvnitř“ vyjádří mezera.

```reseni
.karta .cena
```
```prijmi
/(div)?\.karta (> ?)?(span)?\.cena/
/(div)?\.karta ?> ?(span)?\.cena/
```

?? Co je první krok před scrapingem?
- Napsat selektory
* Zjistit, jestli web nemá API a co dovolují podmínky
- Stáhnout celý web
= API je spolehlivější a podmínky mohou stahování zakazovat.

?? Co vybere selektor `#menu`?
- Všechny prvky s třídou `menu`
* Prvek s `id="menu"`
- Značku `<menu>`
= Mřížka znamená identifikátor, tečka třídu.

?? Proč scraper časem přestane fungovat?
- Python zastará
* Web změní strukturu HTML
- Selektory vyprší
= Selektory popisují konkrétní podobu stránky.
