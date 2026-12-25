@ První kroky

=== bash-01-úvod-do-terminálu 10

Terminál je okno, do kterého píšeš příkazy. **Shell** je program, který jim rozumí a spouští je. Nejrozšířenější je Bash, na Macu je výchozí velmi podobný Zsh.

Proč se ho učit? Servery obvykle žádná okna nemají, příkazy jdou zapsat do skriptu a zopakovat tisíckrát a spousta nástrojů pro vývojáře jiné ovládání nenabízí.

## Kde ho najdeš

- **Linux, Mac**: aplikace Terminál
- **Windows**: nainstaluj WSL příkazem `wsl --install` v PowerShellu, nebo použij Git Bash

## Příkaz

Řádek jako `eva@pc:~$` je **prompt**: kdo jsi, na jakém počítači a v jaké složce. Znak `$` nepíšeš, jen ukazuje, že terminál čeká.

```bash
echo "Ahoj, světe"
echo -n "bez odřádkování"
```
```vystup
Ahoj, světe
bez odřádkování
```

Příkaz má tvar **jméno, přepínače, argumenty**. V `ls -l dokumenty` je `ls` jméno, `-l` přepínač a `dokumenty` argument. Části odděluje mezera, proto text s mezerami patří do uvozovek.

## Nápověda

- `man ls` otevře příručku, ukončíš ji klávesou `q`
- `ls --help` vypíše krátký přehled

## Klávesy, které ušetří hodiny

- **Tab** doplní název příkazu nebo souboru
- **šipka nahoru** vrátí předchozí příkaz
- **Ctrl+R** hledá v historii
- **Ctrl+C** ukončí běžící program
- **Ctrl+L** vyčistí obrazovku

>! Nikdy nespouštěj příkaz z internetu, kterému nerozumíš. Terminál se neptá „opravdu?“ a nemá koš.

!! První skript

Vytvoř soubor `ahoj.sh` s příkazy, které vypíšou na první řádek `Učím se Bash` a na druhý `3 + 4 = 7`. Součet nech spočítat shell. Spusť ho přes `bash ahoj.sh` a vlož výstup.

? Výpočet se píše do `$(( … ))`, třeba `echo "3 + 4 = $((3 + 4))"`.

```start
echo "Učím se Bash"
```
```reseni
echo "Učím se Bash"
echo "3 + 4 = $((3 + 4))"
```
```vystup
Učím se Bash
3 + 4 = 7
```

!![fill] Nápověda k příkazu

Napiš příkaz, který otevře příručku k programu `grep`.

? Příručka je anglicky manual.

```reseni
man grep
```

?? Co je shell?
- Okno terminálu
* Program, který čte a spouští příkazy
- Druh souboru
= Terminál je okno, shell běží uvnitř.

?? Jak ukončíš program, který běží v terminálu?
* Ctrl+C
- Ctrl+S
- Ctrl+Z ho vždy ukončí
= Ctrl+Z ho jen pozastaví.

?? Co je `-l` v příkazu `ls -l`?
- Argument
* Přepínač
- Jméno souboru
= Přepínače mění chování příkazu a obvykle začínají pomlčkou.

=== bash-02-navigace-souborů 11

Soubory tvoří strom, který začíná v kořenu `/`. Vždy se nacházíš v některé složce, té se říká **pracovní**.

- `pwd` vypíše, kde jsi
- `ls` vypíše obsah složky
- `cd složka` přejde jinam

```bash
mkdir -p projekt/src projekt/docs
cd projekt
touch src/app.js docs/navod.md .env
ls
ls -A
ls src
```
```vystup
docs
src
.env
docs
src
app.js
```

Soubory začínající tečkou jsou skryté, ukáže je `ls -A`. Podrobnosti s velikostí a datem vypíše `ls -l`, čitelné velikosti `ls -lh`.

## Cesty

**Absolutní** cesta začíná lomítkem a platí odkudkoli: `/home/eva/projekt`. **Relativní** se počítá od pracovní složky: `src/app.js`.

- `.` tato složka
- `..` nadřazená složka
- `~` domovská složka
- `-` předchozí složka, jen u `cd -`

```bash
mkdir -p a/b/c
cd a/b/c
cd ../..
basename "$PWD"
cd b && basename "$PWD"
```
```vystup
a
b
```

Samotné `cd` tě vrátí domů.

## Strom

Příkaz `tree` nakreslí celou strukturu. Bývá potřeba doinstalovat. Bez něj pomůže `ls -R` nebo `find .`.

>! Linux rozlišuje velikost písmen: `Fotky` a `fotky` jsou dvě složky. Mezerám v názvech se vyhýbej. Když tam jsou, dej název do uvozovek: `cd "Moje fotky"`.

!![fill] O dvě patra výš

Jsi ve složce `/home/eva/projekt/src/lib`. Napiš jeden příkaz s **relativní** cestou, který tě přesune do `/home/eva/projekt`.

? Dvě tečky znamenají o složku výš a jdou spojovat lomítkem.

```reseni
cd ../..
```
```prijmi
cd ../..
cd ../../
```

!! Struktura webu

Skriptem vytvoř složku `web` a v ní `css`, `js` a `obrazky/male`. Přejdi do `web` a vypiš všechny složky příkazem `find . -type d | sort`. Vlož výstup.

? `mkdir -p` vytvoří i chybějící nadřazené složky a zvládne víc cest najednou.

```start
mkdir web
cd web
```
```reseni
mkdir -p web/css web/js web/obrazky/male
cd web
find . -type d | sort
```
```vystup
.
./css
./js
./obrazky
./obrazky/male
```

?? Která cesta je absolutní?
- `src/app.js`
- `../docs`
* `/etc/hosts`
= Začíná lomítkem, tedy v kořenu.

?? Co znamená `~`?
* Domovskou složku
- Kořen disku
- Předchozí složku
= Předchozí složka je `cd -`.

?? Jak uvidíš soubor `.env`?
- `ls`
* `ls -A`
- `ls -l`
= Soubory s tečkou na začátku `ls` normálně nevypíše.

=== bash-03-manipulace-souborů 12

```bash
mkdir cviceni && cd cviceni
touch poznamky.txt
cp poznamky.txt zaloha.txt
mv poznamky.txt denik.txt
mkdir stare
mv zaloha.txt stare/
ls
ls stare
```
```vystup
denik.txt
stare
zaloha.txt
```

- `touch` vytvoří prázdný soubor, u existujícího změní datum
- `mkdir -p a/b/c` vytvoří celou cestu
- `cp zdroj cíl` kopíruje, složku s obsahem `cp -r`
- `mv zdroj cíl` přesune, nebo přejmenuje. Je to totéž.

## Mazání

- `rm soubor` smaže soubor
- `rm -r složka` smaže složku s obsahem
- `rmdir složka` smaže jen prázdnou

>! `rm` nemá koš. Co smažeš, je pryč. Před `rm -r` si obsah vypiš přes `ls` a cestu zkontroluj dvakrát. Mezera navíc v `rm -r projekt /` umí smazat celý disk.

Přepínač `-i` se u každého souboru zeptá. `cp` a `mv` cílový soubor bez ptaní přepíšou, i tam pomůže `-i`.

## Hvězdička

Shell umí doplnit názvy sám:

```bash
mkdir w && cd w
touch a1.txt a2.txt b1.txt foto.png
echo *.txt
echo a?.txt
touch cast-{1..3}.md
ls *.md
```
```vystup
a1.txt a2.txt b1.txt
a1.txt a2.txt
cast-1.md
cast-2.md
cast-3.md
```

`*` je cokoli, `?` jeden znak, `{1..3}` vyrobí řadu. Doplní se ještě **před** spuštěním příkazu. Proto si vzor nejdřív vyzkoušej s `echo` a teprve pak ho dej do `rm`.

!! Roztřiď soubory

Ve skriptu vytvoř složku `trideni` a v ní soubory `a.jpg b.jpg c.txt d.txt e.txt`. Obrázky přesuň do podsložky `foto`, texty do `texty` a nakonec vypiš `ls foto texty`.

? `mkdir foto texty`, potom `mv *.jpg foto/`.

```start
mkdir trideni && cd trideni
touch a.jpg b.jpg c.txt d.txt e.txt
```
```reseni
mkdir trideni && cd trideni
touch a.jpg b.jpg c.txt d.txt e.txt
mkdir foto texty
mv *.jpg foto/
mv *.txt texty/
ls foto texty
```
```vystup
foto:
a.jpg
b.jpg

texty:
c.txt
d.txt
e.txt
```

!![fill] Kopie složky

Zkopíruj složku `projekt` i s obsahem do nové složky `projekt-zaloha`.

? Na složky potřebuje `cp` přepínač `-r`.

```reseni
cp -r projekt projekt-zaloha
```
```prijmi
/cp -(r|R|a|rp|pr) projekt\/? projekt-zaloha\/?/
cp --recursive projekt projekt-zaloha
```

?? Jak přejmenuješ soubor?
- `rename a b`
* `mv a b`
- `cp a b`
= Přejmenování je přesun na jiné jméno.

?? Kam se přesune soubor smazaný přes `rm`?
- Do koše
* Nikam, je pryč
- Do `/tmp`
= Vrátit ho jde jen ze zálohy.

?? Co vypíše `echo *.txt`?
* Názvy souborů s příponou txt
- Obsah souborů
- Text `*.txt` pokaždé
= Hvězdičku nahradí shell, ještě než `echo` spustí.

=== bash-04-prohlížení-obsahu 11

```bash
printf 'první\ndruhý\ntřetí\nčtvrtý\npátý\n' > radky.txt
cat radky.txt
echo "--- první dva"
head -n 2 radky.txt
echo "--- poslední"
tail -n 1 radky.txt
```
```vystup
první
druhý
třetí
čtvrtý
pátý
--- první dva
první
druhý
--- poslední
pátý
```

- `cat` vypíše celý soubor, i několik za sebou
- `head -n 5` prvních pět řádků, `tail -n 5` posledních pět
- `tail -n +3` vše od třetího řádku

## Dlouhé soubory

`less soubor` otevře prohlížeč. Mezerník posune o stránku, `/slovo` hledá, `n` přejde na další výskyt, `G` na konec a `q` ho zavře.

Záznamy programů (logy) sleduj živě přes `tail -f server.log`. Nové řádky se objevují samy, ukončíš ho Ctrl+C.

## Čísla řádků a počty

```bash
printf 'jablko\nhruška\nšvestka\n' > ovoce.txt
nl ovoce.txt
wc -l ovoce.txt
wc -w < ovoce.txt
```
```vystup
     1	jablko
     2	hruška
     3	švestka
3 ovoce.txt
3
```

`wc` počítá: `-l` řádky, `-w` slova, `-c` bajty.

## Kousek zprostředka

```bash
seq 1 100 > cisla.txt
head -n 52 cisla.txt | tail -n 3
```
```vystup
50
51
52
```

Svislá čára předá výstup prvního příkazu druhému, víc o ní za dvě lekce.

>! `cat` na obrázek nebo program vypíše nesmysly a může rozhodit terminál. Spraví ho příkaz `reset`.

!! Prostřední řádky

Příkazem `seq 10 10 200 > data.txt` vytvoř soubor. Vypiš z něj řádky 5 až 7 a potom počet řádků (`wc -l < data.txt`).

? Prvních sedm řádků a z nich poslední tři.

```start
seq 10 10 200 > data.txt
```
```reseni
seq 10 10 200 > data.txt
head -n 7 data.txt | tail -n 3
wc -l < data.txt
```
```vystup
50
60
70
20
```

!![fill] Sleduj log

Napiš příkaz, který bude průběžně ukazovat nové řádky souboru `server.log`.

? `tail` s přepínačem od slova follow.

```reseni
tail -f server.log
```
```prijmi
/tail (-n ?\d+ )?(-f|-F|--follow)( -n ?\d+)? server\.log/
```

?? Čím otevřeš dlouhý soubor po stránkách?
- `cat`
* `less`
- `head`
= Ukončíš ho klávesou `q`.

?? Co vypíše `wc -l soubor`?
* Počet řádků
- Poslední řádek
- Délku názvu
= Písmeno `l` znamená lines.

?? Co udělá `tail -n +3`?
- Vypíše poslední tři řádky
* Vypíše vše od třetího řádku dál
- Přeskočí poslední tři
= Plus znamená číslo řádku od začátku.

=== bash-05-hledání 13

## Hledání v textu

`grep` vypíše řádky, které obsahují vzor.

```bash
printf 'INFO start\nERROR disk\nINFO konec\nerror sit\n' > log.txt
grep ERROR log.txt
echo "---"
grep -i -n error log.txt
echo "---"
grep -c INFO log.txt
```
```vystup
ERROR disk
---
2:ERROR disk
4:error sit
---
2
```

- `-i` nerozlišuje velikost písmen
- `-n` čísla řádků, `-c` jen počet
- `-v` řádky, které vzor **neobsahují**
- `-r` prohledá celou složku
- `-l` jen názvy souborů
- `-E` rozšířené regulární výrazy: `grep -E 'chyba|varování'`

## Hledání souborů

`find` projde složku i podsložky:

```bash
mkdir -p p/src p/test && cd p
touch src/a.js src/b.css test/a.test.js README.md
find . -name "*.js" | sort
echo "---"
find . -type d | sort
```
```vystup
./src/a.js
./test/a.test.js
---
.
./src
./test
```

- `-name "*.js"` podle jména, `-iname` bez ohledu na velikost písmen
- `-type f` soubory, `-type d` složky
- `-size +10M` větší než 10 MB
- `-mtime -7` změněné za posledních 7 dní

>! Vzor u `find` dej vždy do uvozovek. Jinak ho shell nahradí názvy z aktuální složky.

S nalezenými soubory jde rovnou něco udělat:

```bash
mkdir f && cd f
echo "ahoj" > a.txt; echo "nazdar" > b.txt
find . -name "*.txt" -exec wc -c {} + | sort
```
```vystup
 5 ./a.txt
 7 ./b.txt
12 total
```

## Kde je program

`which node` nebo `command -v node` ukáže cestu k programu. `locate jmeno` hledá soubory v předem připraveném seznamu, je rychlý, ale nemusí znát nové soubory.

!! Najdi TODO

Vytvoř složku `kod` se soubory `a.js` (řádky `let x = 1;` a `// TODO opravit`), `b.js` (`let y = 2;`) a `c.js` (`// TODO smazat`). Přejdi do ní a vypiš názvy souborů, které obsahují `TODO`, seřazené.

? `grep -l TODO *.js`

```start
mkdir kod && cd kod
printf 'let x = 1;\n// TODO opravit\n' > a.js
echo 'let y = 2;' > b.js
echo '// TODO smazat' > c.js
```
```reseni
mkdir kod && cd kod
printf 'let x = 1;\n// TODO opravit\n' > a.js
echo 'let y = 2;' > b.js
echo '// TODO smazat' > c.js
grep -l TODO *.js
```
```vystup
a.js
c.js
```

!![fill] Velké soubory

Napiš příkaz, který v aktuální složce a podsložkách najde **soubory** větší než 100 MB.

? `find . -type f -size …`

```reseni
find . -type f -size +100M
```
```prijmi
/find (\. )?(-type f -size \+100M|-size \+100M -type f)( -print)?/
```

?? Čím hledáš text uvnitř souborů?
* `grep`
- `find`
- `which`
= `find` hledá soubory podle jména, velikosti nebo data.

?? Co dělá `grep -v chyba`?
- Vypíše jen řádky s chybou
* Vypíše řádky bez slova chyba
- Vypíše verzi programu
= Přepínač výběr obrací.

?? Proč psát `find . -name "*.js"` s uvozovkami?
- Kvůli mezerám
* Aby hvězdičku nenahradil shell
- Uvozovky jsou povinné vždy
= Vzor má dostat až program `find`.

=== bash-06-redirekce-a-pipy 13

Každý program má tři proudy: **vstup** (0), **výstup** (1) a **chybový výstup** (2). Normálně vedou na obrazovku a z klávesnice, dají se ale přesměrovat.

```bash
echo "první" > soubor.txt
echo "druhý" >> soubor.txt
cat soubor.txt
sort -r < soubor.txt
```
```vystup
první
druhý
první
druhý
```

- `>` zapíše do souboru a původní obsah **přepíše**
- `>>` přidá na konec
- `<` vezme vstup ze souboru

## Chyby zvlášť

```bash
ls neexistuje 2> chyby.txt
wc -l < chyby.txt
ls neexistuje 2> /dev/null || echo "nenalezeno"
```
```vystup
1
nenalezeno
```

`2>` přesměruje jen chyby. `/dev/null` je černá díra, co do ní pošleš, zmizí. Obojí do jednoho souboru: `prikaz > vse.log 2>&1`, v Bashi zkráceně `&> vse.log`.

## Roura

Svislítko `|` pošle výstup jednoho programu na vstup dalšího. Malé programy tak skládáš do velkých:

```bash
printf 'Eva\nJan\nEva\nIva\nEva\nJan\n' | sort | uniq -c | sort -rn | head -n 2
```
```vystup
      3 Eva
      2 Jan
```

Čti zleva: seřaď jména, spočítej stejná za sebou, seřaď podle počtu, vezmi dvě.

`tee` výstup zapíše do souboru a zároveň pošle dál:

```bash
echo "test ok" | tee zaznam.log | tr a-z A-Z
cat zaznam.log
```
```vystup
TEST OK
test ok
```

>! `sort data.txt > data.txt` soubor vymaže. Shell ho vyprázdní dřív, než ho `sort` stihne přečíst. Zapiš do jiného souboru, nebo použij `sort -o data.txt data.txt`.

!! Nejčastější slova

Vytvoř `text.txt` příkazem ze začátku a vypiš dvě nejčastější slova s počty. Pro přehlednost výsledek uprav přes `awk '{print $1, $2}'`.

? `tr ' ' '\n'` dá každé slovo na vlastní řádek. Pak `sort | uniq -c | sort -rn | head -n 2`.

```start
echo "pes kočka pes myš pes kočka" > text.txt
```
```reseni
echo "pes kočka pes myš pes kočka" > text.txt
tr ' ' '\n' < text.txt | sort | uniq -c | sort -rn | head -n 2 | awk '{print $1, $2}'
```
```vystup
3 pes
2 kočka
```

!![fill] Zahoď chyby

Spusť `find / -name nginx.conf` tak, aby se chybová hlášení nezobrazila.

? Chybový výstup má číslo 2 a zahazuje se do `/dev/null`.

```reseni
find / -name nginx.conf 2> /dev/null
```
```prijmi
/find \/ -name ["']?nginx\.conf["']? 2> ?\/dev\/null/
```

?? Čím se liší `>` a `>>`?
* `>` soubor přepíše, `>>` přidá na konec
- `>>` je rychlejší
- `>>` přesměruje chyby
= Omylem použité `>` je častý způsob, jak přijít o data.

?? Co dělá `|`?
- Spustí příkazy po sobě
* Výstup prvního předá na vstup druhého
- Zapíše do souboru
= Po sobě se příkazy spouští středníkem nebo `&&`.

?? Co znamená `2>&1`?
- Spustí příkaz dvakrát
* Chyby pošle stejnou cestou jako běžný výstup
- Zahodí chyby
= Zahodil by je zápis `2> /dev/null`.

@ Systém

=== bash-07-práva-a-vlastnictví 13

U každého souboru systém ví, kdo ho smí číst (**r**), měnit (**w**) a spouštět (**x**). Práva platí zvlášť pro vlastníka, skupinu a ostatní.

```bash
touch skript.sh
chmod 754 skript.sh
stat -c '%A %a %n' skript.sh
```
```vystup
-rwxr-xr-- 754 skript.sh
```

`-rwxr-xr--` čti po částech: první znak je druh (`-` soubor, `d` složka), pak tři trojice.

- vlastník `rwx`: vše
- skupina `r-x`: číst a spouštět
- ostatní `r--`: jen číst

## Čísla

Každé právo má hodnotu: r = 4, w = 2, x = 1. Sečti je pro každou trojici: `rwx` je 7, `r-x` je 5, `r--` je 4.

- `644` běžný soubor
- `755` program nebo složka
- `600` tajný soubor, třeba klíč

## Slovy

```bash
touch a.sh && chmod 644 a.sh
chmod u+x a.sh && stat -c %a a.sh
chmod go-r a.sh && stat -c %a a.sh
chmod a+r a.sh && stat -c %a a.sh
```
```vystup
744
700
744
```

`u` vlastník, `g` skupina, `o` ostatní, `a` všichni. `+` přidá, `-` odebere.

U složky znamená `x` právo do ní vstoupit a `w` právo v ní vytvářet a mazat soubory.

## Vlastník a sudo

`chown eva:vyvojari soubor` změní vlastníka a skupinu. Potřebuje práva správce, která na jeden příkaz získáš přes `sudo`.

>! `chmod 777` není řešení. Dovolí měnit soubor úplně všem. Hledej, který uživatel práva skutečně potřebuje.

!! Tajný klíč

Vytvoř soubor `klic.txt`, nastav práva tak, aby ho mohl číst a měnit jen vlastník, a vypiš je přes `stat -c '%a %A' klic.txt` (na Macu `stat -f '%Lp %Sp' klic.txt`).

? Vlastník 4 + 2, ostatní nic.

```start
touch klic.txt
```
```reseni
touch klic.txt
chmod 600 klic.txt
stat -c '%a %A' klic.txt
```
```vystup
600 -rw-------
```

!![fill] Spustitelný skript

Přidej vlastníkovi právo spouštět soubor `deploy.sh`. Ostatní práva neměň.

? Zápis slovy: `u+…`

```reseni
chmod u+x deploy.sh
```
```prijmi
/chmod (u\+x|\+x|a\+x) (\.\/)?deploy\.sh/
```

?? Která číselná hodnota odpovídá `rw-r--r--`?
- 755
* 644
- 600
= Vlastník 4 + 2, skupina 4, ostatní 4.

?? Co znamená `x` u složky?
- Složka je program
* Do složky jde vstoupit
- Složku nejde smazat
= Vypsat její obsah dovoluje právo `r`.

?? Proč nepoužívat `chmod 777`?
* Soubor pak může kdokoli změnit
- Soubor přestane fungovat
- Je to pomalé
= Práva mají být co nejmenší, která ještě stačí.

=== bash-08-procesy 12

Každý spuštěný program je **proces** a má číslo, PID.

- `ps aux` vypíše všechny procesy
- `ps aux | grep node` najde konkrétní
- `top` ukazuje živě, co zatěžuje počítač, končí klávesou `q`. Přehlednější je `htop`.

## Na pozadí

Znak `&` na konci spustí program na pozadí a terminál zůstane volný.

```bash
sleep 0.2 &
echo "pokračuju"
wait
echo "hotovo"
```
```vystup
pokračuju
hotovo
```

`$!` je PID posledního procesu na pozadí, `wait` počká na jeho konec. Běžící program přesuneš do pozadí takhle: Ctrl+Z ho pozastaví, `bg` pustí dál, `fg` vrátí do popředí, `jobs` vypíše seznam.

## Ukončení

```bash
sleep 100 &
pid=$!
kill "$pid"
wait "$pid" 2> /dev/null
echo "kód ukončení: $?"
```
```vystup
kód ukončení: 143
```

`kill PID` program slušně požádá, aby skončil (signál TERM). Stihne si uložit data. `kill -9 PID` ho utne hned, použij to až jako poslední možnost. `pkill node` ukončuje podle jména.

Kód 143 je 128 + 15, kde 15 je číslo signálu TERM.

## Po odhlášení

Program spuštěný přes SSH skončí s odpojením. `nohup ./skript.sh &` ho nechá běžet dál. Pohodlnější je `tmux`, ke kterému se můžeš vrátit.

> Port je obsazený? `ss -ltnp` nebo `lsof -i :3000` ukáže, který proces ho drží.

!! Dva úkoly naráz

Spusť na pozadí dva příkazy: první po 0.4 s vypíše `pomalý`, druhý po 0.1 s `rychlý`. Hned potom vypiš `čekám`, počkej na oba a vypiš `konec`.

? Skupina příkazů na pozadí: `(sleep 0.4; echo "pomalý") &`

```start
(sleep 0.4; echo "pomalý")
echo "čekám"
```
```reseni
(sleep 0.4; echo "pomalý") &
(sleep 0.1; echo "rychlý") &
echo "čekám"
wait
echo "konec"
```
```vystup
čekám
rychlý
pomalý
konec
```

!![fill] Slušné ukončení

Proces s číslem 4321 neodpovídá. Napiš příkaz, který ho **slušně** požádá o ukončení.

? Bez přepínače pošle `kill` signál TERM.

```reseni
kill 4321
```
```prijmi
kill 4321
/kill (-15|-TERM|-SIGTERM|-s TERM) 4321/
```

?? Co je PID?
- Název programu
* Číslo procesu
- Velikost paměti
= Podle něj se na proces odkazuješ, třeba v `kill`.

?? Kdy použít `kill -9`?
- Vždy
* Až když na obyčejný `kill` program nereaguje
- Nikdy nejde použít
= Program nedostane šanci uložit data.

?? Co udělá `&` na konci příkazu?
* Spustí ho na pozadí
- Spustí ho jako správce
- Spojí ho s dalším příkazem
= Spojení „když se povede, pokračuj“ je `&&`.

=== bash-09-proměnné-prostředí 12

Proměnná se nastaví bez mezer kolem `=` a čte se s dolarem.

```bash
jmeno="Eva"
echo "Ahoj, $jmeno"
echo 'Ahoj, $jmeno'
echo "${jmeno}nka"
```
```vystup
Ahoj, Eva
Ahoj, $jmeno
Evanka
```

V dvojitých uvozovkách se proměnná doplní, v jednoduchých ne. Složené závorky ukážou, kde jméno končí.

## Export

Obyčejnou proměnnou zná jen tento shell. Programům, které z něj spustíš, ji předá `export`:

```bash
A="jen tady"
export B="i pro ostatní"
bash -c 'echo "A=[$A] B=[$B]"'
C=jednou bash -c 'echo "C=$C"'
echo "C=[$C]"
```
```vystup
A=[] B=[i pro ostatní]
C=jednou
C=[]
```

Poslední zápis nastaví proměnnou jen pro ten jeden příkaz. Uvidíš ho často: `PORT=4000 npm start`.

Všechny proměnné prostředí vypíše `env`. Běžně narazíš na `HOME`, `USER`, `SHELL` a `PATH`.

## PATH

Seznam složek oddělených dvojtečkou, ve kterých shell hledá programy. Chyba `command not found` znamená, že program v žádné z nich není.

```bash
mkdir -p bin
printf '#!/bin/bash\necho "můj program"\n' > bin/pozdrav
chmod +x bin/pozdrav
export PATH="$PWD/bin:$PATH"
pozdrav
```
```vystup
můj program
```

## Natrvalo

Nastavení zmizí se zavřením okna. Aby zůstalo, zapiš ho do `~/.bashrc` (na Macu `~/.zshrc`). Načte se při otevření nového okna, nebo hned přes `source ~/.bashrc`. Patří tam i zkratky: `alias gs="git status"`.

>! Hesla a klíče k API ukládej do proměnných prostředí nebo do souboru `.env`, ne do kódu. A `.env` nikdy nedávej do gitu.

!! Pozdrav s výchozí hodnotou

Skript vypíše `Ahoj, Evo!`, když je nastavená proměnná `JMENO=Evo`, jinak `Ahoj, světe!`. Ulož ho jako `pozdrav.sh` pomocí připraveného začátku a spusť oba způsoby.

? `${JMENO:-světe}` vrátí náhradní hodnotu, když je proměnná prázdná.

```start
cat > pozdrav.sh << 'KONEC'
echo "Ahoj, $JMENO!"
KONEC
bash pozdrav.sh
JMENO=Evo bash pozdrav.sh
```
```reseni
cat > pozdrav.sh << 'KONEC'
echo "Ahoj, ${JMENO:-světe}!"
KONEC
bash pozdrav.sh
JMENO=Evo bash pozdrav.sh
```
```vystup
Ahoj, světe!
Ahoj, Evo!
```

!![fill] Rozšíř PATH

Přidej složku `$HOME/bin` na **začátek** proměnné `PATH` tak, aby ji viděly i spuštěné programy.

? `export PATH="nová složka:$PATH"`

```reseni
export PATH="$HOME/bin:$PATH"
```
```prijmi
/export PATH="?(\$HOME|\$\{HOME\}|~)\/bin:(\$PATH|\$\{PATH\})"?/
```

?? Co je špatně na `jmeno = "Eva"`?
* Kolem rovnítka nesmí být mezery
- Chybí dolar
- Text musí být v jednoduchých uvozovkách
= Shell by hledal program jménem `jmeno`.

?? Co udělá `export`?
- Uloží proměnnou do souboru
* Předá proměnnou i spuštěným programům
- Vypíše proměnnou
= Bez něj zůstane jen v aktuálním shellu.

?? Co znamená `command not found`?
- Program má chybu
* Shell ho nenašel v žádné složce z `PATH`
- Chybí práva
= Buď není nainstalovaný, nebo jeho složka v `PATH` chybí.

@ Skripty

=== bash-10-bash-skripty-základy 14

Skript je soubor s příkazy. První řádek, **shebang**, říká, kdo ho má spustit.

```bash
#!/usr/bin/env bash
set -euo pipefail

jmeno="${1:-světe}"
dnes_je="pondělí"
echo "Ahoj, $jmeno, je $dnes_je"
echo "Soubor má $(printf 'a\nb\n' | wc -l) řádky"
```
```vystup
Ahoj, světe, je pondělí
Soubor má 2 řádky
```

- `$1`, `$2` jsou argumenty, `$#` jejich počet, `"$@"` všechny
- `$(příkaz)` vloží výstup příkazu
- `set -euo pipefail` skript ukončí při první chybě nebo neznámé proměnné. Bez něj po chybě klidně pokračuje.

Spuštění: `bash skript.sh`, nebo `chmod +x skript.sh` a `./skript.sh`.

## Podmínky

```bash
vek=17
if [[ $vek -ge 18 ]]; then
  echo "dospělý"
elif [[ $vek -ge 15 ]]; then
  echo "skoro"
else
  echo "dítě"
fi
```
```vystup
skoro
```

- čísla: `-eq`, `-ne`, `-lt`, `-le`, `-gt`, `-ge`, nebo `(( vek >= 18 ))`
- texty: `==`, `!=`, `-z` je prázdný, `-n` není prázdný
- soubory: `-f` je soubor, `-d` je složka, `-e` existuje

Uvnitř `[[ … ]]` musí být kolem všeho mezery.

## Návratový kód

Každý příkaz vrátí číslo: 0 znamená úspěch, jiné chybu. Přečteš ho v `$?`. Podle něj se rozhoduje `if`, `&&` i `||`:

```bash
echo "a b" > data.txt
if grep -q b data.txt; then echo "našel jsem"; fi
grep -q x data.txt && echo "je tam x" || echo "není tam x"
```
```vystup
našel jsem
není tam x
```

Vlastní skript ukončíš kódem přes `exit 1`.

>! Proměnné vždy dávej do uvozovek: `"$soubor"`. Bez nich se název s mezerou rozpadne na dva a `rm $soubor` smaže něco jiného.

!! Kontrola souboru

Napiš skript `kontrola.sh`, který pro argument vypíše `JMÉNO: soubor`, `JMÉNO: složka`, nebo `JMÉNO: neexistuje`. Spuštění na konci začátku ponech.

? `if [[ -f "$1" ]]; then … elif [[ -d "$1" ]]; then …`

```start
cat > kontrola.sh << 'KONEC'
#!/usr/bin/env bash
echo "$1: neexistuje"
KONEC
touch "muj soubor.txt"; mkdir data
bash kontrola.sh "muj soubor.txt"
bash kontrola.sh data
bash kontrola.sh nic
```
```reseni
cat > kontrola.sh << 'KONEC'
#!/usr/bin/env bash
if [[ -f "$1" ]]; then
  echo "$1: soubor"
elif [[ -d "$1" ]]; then
  echo "$1: složka"
else
  echo "$1: neexistuje"
fi
KONEC
touch "muj soubor.txt"; mkdir data
bash kontrola.sh "muj soubor.txt"
bash kontrola.sh data
bash kontrola.sh nic
```
```vystup
muj soubor.txt: soubor
data: složka
nic: neexistuje
```

!! Správný počet argumentů

Skript `soucet.sh` má sečíst dva argumenty. Když jich nedostane přesně dva, vypíše `Použití: soucet.sh A B` a skončí kódem 2.

? Počet je v `$#`. `(( $# != 2 ))`, potom `exit 2`.

```start
cat > soucet.sh << 'KONEC'
#!/usr/bin/env bash
echo $(($1 + $2))
KONEC
bash soucet.sh 5 7; echo "kód $?"
bash soucet.sh 5; echo "kód $?"
```
```reseni
cat > soucet.sh << 'KONEC'
#!/usr/bin/env bash
if (( $# != 2 )); then
  echo "Použití: soucet.sh A B"
  exit 2
fi
echo $(($1 + $2))
KONEC
bash soucet.sh 5 7; echo "kód $?"
bash soucet.sh 5; echo "kód $?"
```
```vystup
12
kód 0
Použití: soucet.sh A B
kód 2
```

?? K čemu je shebang?
- Je to komentář s autorem
* Určuje program, který skript spustí
- Zapíná práva správce
= Například `#!/usr/bin/env bash`.

?? Který návratový kód znamená úspěch?
* 0
- 1
- -1
= Každé jiné číslo znamená druh chyby.

?? Proč psát `"$soubor"` s uvozovkami?
- Kvůli barvám
* Název s mezerou by se rozpadl na víc argumentů
- Bez nich proměnná nefunguje
= Totéž platí pro `"$@"`.

=== bash-11-skripty-smyčky 13

```bash
for ovoce in jablko hruška švestka; do
  echo "- $ovoce"
done

for i in {1..3}; do
  echo -n "$i "
done
echo
```
```vystup
- jablko
- hruška
- švestka
1 2 3
```

## Přes soubory

```bash
mkdir s && cd s
touch "a.txt" "dva slova.txt" "c.txt"
for soubor in *.txt; do
  echo "[$soubor] → ${soubor%.txt}.md"
done
```
```vystup
[a.txt] → a.md
[c.txt] → c.md
[dva slova.txt] → dva slova.md
```

`${soubor%.txt}` odřízne příponu. Uvnitř smyčky by následovalo `mv "$soubor" "${soubor%.txt}.md"`.

>! Nepoužívej `for f in $(ls)`. Názvy s mezerou se rozpadnou. Vzor `*.txt` je kratší a funguje správně.

## while a until

```bash
n=3
while (( n > 0 )); do
  echo "odpočet $n"
  n=$((n - 1))
done

until (( n == 2 )); do
  n=$((n + 1))
done
echo "n je $n"
```
```vystup
odpočet 3
odpočet 2
odpočet 1
n je 2
```

`while` běží, dokud podmínka platí, `until`, dokud **neplatí**. `break` smyčku ukončí, `continue` přeskočí na další kolo.

## Řádek po řádku

```bash
printf 'Eva;12\nJan;9\n' > body.csv
while IFS=';' read -r jmeno body; do
  echo "$jmeno má $body bodů"
done < body.csv
```
```vystup
Eva má 12 bodů
Jan má 9 bodů
```

`IFS` je oddělovač, `-r` ponechá zpětná lomítka.

!! Hromadné přejmenování

Ve složce `fotky` jsou soubory `IMG 1.jpeg`, `IMG 2.jpeg` a `mapa.png`. Všem `.jpeg` změň příponu na `.jpg` a vypiš obsah přes `ls -1`.

? `mv "$f" "${f%.jpeg}.jpg"`, uvozovky jsou kvůli mezerám.

```start
mkdir fotky && cd fotky
touch "IMG 1.jpeg" "IMG 2.jpeg" mapa.png
```
```reseni
mkdir fotky && cd fotky
touch "IMG 1.jpeg" "IMG 2.jpeg" mapa.png
for f in *.jpeg; do
  mv "$f" "${f%.jpeg}.jpg"
done
ls -1
```
```vystup
IMG 1.jpg
IMG 2.jpg
mapa.png
```

!! FizzBuzz

Pro čísla 1 až 15 vypiš `Fizz` u násobků 3, `Buzz` u násobků 5, `FizzBuzz` u násobků obou, jinak číslo.

? Zbytek po dělení: `(( i % 15 == 0 ))`. Nejpřísnější podmínku dej první.

```start
for i in {1..15}; do
  echo "$i"
done
```
```reseni
for i in {1..15}; do
  if (( i % 15 == 0 )); then
    echo "FizzBuzz"
  elif (( i % 3 == 0 )); then
    echo "Fizz"
  elif (( i % 5 == 0 )); then
    echo "Buzz"
  else
    echo "$i"
  fi
done
```
```vystup
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

?? Jak projdeš všechny soubory `.log`?
* `for f in *.log; do …; done`
- `for f in $(ls *.log)`
- `while *.log`
= Zápis s `ls` se rozbije na názvech s mezerou.

?? Kdy skončí smyčka `until`?
- Když podmínka přestane platit
* Když podmínka začne platit
- Po deseti kolech
= Je to opak `while`.

?? Co udělá `continue`?
- Ukončí smyčku
* Přeskočí na další kolo
- Ukončí skript
= Smyčku ukončuje `break`, skript `exit`.

=== bash-12-skripty-funkce 13

```bash
pozdrav() {
  local jmeno="$1"
  echo "Ahoj, $jmeno"
}
pozdrav "Evo"
pozdrav "Jane"
```
```vystup
Ahoj, Evo
Ahoj, Jane
```

Parametry uvnitř funkce čteš stejně jako argumenty skriptu: `$1`, `$2`, `$#`, `"$@"`. V závorkách za jménem nikdy nic není.

>! Bez `local` je proměnná vidět v celém skriptu a funkce může přepsat cizí hodnotu.

## Vrácení hodnoty

`return` vrací jen kód 0 až 255, tedy úspěch nebo chybu. Text vrať přes `echo` a zachyť ho:

```bash
secti() {
  echo $(($1 + $2))
}
vysledek=$(secti 20 22)
echo "Výsledek: $vysledek"
```
```vystup
Výsledek: 42
```

Funkce, která odpovídá ano nebo ne, jde rovnou do `if`:

```bash
je_sude() {
  (( $1 % 2 == 0 ))
}
for n in 3 4; do
  if je_sude "$n"; then echo "$n je sudé"; else echo "$n je liché"; fi
done
```
```vystup
3 je liché
4 je sudé
```

Návratový kód funkce je kód jejího posledního příkazu.

## Chybová hlášení

Hlášení posílej na chybový výstup, aby se nepletla do výsledku:

```bash
chyba() {
  echo "Chyba: $*" >&2
  return 1
}
obsah=$(chyba "soubor chybí" 2> /dev/null) || echo "funkce selhala, obsah je [$obsah]"
```
```vystup
funkce selhala, obsah je []
```

> Skript delší než sto řádků nebo s poli a výpočty už raději napiš v Pythonu.

!! Větší ze dvou

Napiš funkci `max`, která vypíše větší ze dvou čísel, a s její pomocí najdi největší z čísel 7, 31, 12, 5.

? Průběžné maximum: `nejvic=$(max "$nejvic" "$n")`.

```start
max() {
  echo "$1"
}
nejvic=0
for n in 7 31 12 5; do
  nejvic=$n
done
echo "Největší: $nejvic"
```
```reseni
max() {
  if (( $1 > $2 )); then echo "$1"; else echo "$2"; fi
}
nejvic=0
for n in 7 31 12 5; do
  nejvic=$(max "$nejvic" "$n")
done
echo "Největší: $nejvic"
```
```vystup
Největší: 31
```

!! Záloha s kontrolou

Napiš funkci `zalohuj`, která soubor zkopíruje do `JMENO.bak` a vypíše `Záloha: JMENO.bak`. Když soubor neexistuje, vypíše na chybový výstup `Není: JMENO` a vrátí 1.

? `[[ -f "$1" ]] || { echo "Není: $1" >&2; return 1; }`

```start
zalohuj() {
  cp "$1" "$1.bak"
}
echo "data" > a.txt
zalohuj a.txt 2>&1; echo "kód $?"
zalohuj b.txt 2>&1; echo "kód $?"
cat a.txt.bak
```
```reseni
zalohuj() {
  [[ -f "$1" ]] || { echo "Není: $1" >&2; return 1; }
  cp "$1" "$1.bak"
  echo "Záloha: $1.bak"
}
echo "data" > a.txt
zalohuj a.txt 2>&1; echo "kód $?"
zalohuj b.txt 2>&1; echo "kód $?"
cat a.txt.bak
```
```vystup
Záloha: a.txt.bak
kód 0
Není: b.txt
kód 1
data
```

?? Jak funkce v Bashi vrátí text?
- `return "text"`
* Vypíše ho a volající ho zachytí přes `$(…)`
- Nejde to
= `return` umí jen číslo od 0 do 255.

?? K čemu je `local`?
* Proměnná platí jen uvnitř funkce
- Uloží proměnnou na disk
- Zrychlí funkci
= Bez něj by se změnila i mimo funkci.

?? Kam patří chybová hlášení?
- Na běžný výstup
* Na chybový výstup přes `>&2`
- Do `/dev/null`
= Výsledek pak jde bezpečně zachytit nebo poslat rourou dál.

@ Užitečné nástroje

=== bash-13-textové-nástroje 15

Data ve sloupcích, logy a exporty z Excelu často vyřešíš jedním řádkem.

## cut, sort, uniq

```bash
printf 'Eva;Brno;12\nJan;Praha;9\nIva;Brno;15\n' > lide.csv
cut -d';' -f1,3 lide.csv
echo "---"
sort -t';' -k3 -rn lide.csv | head -n 1
echo "---"
cut -d';' -f2 lide.csv | sort | uniq -c | awk '{print $2 ": " $1}'
```
```vystup
Eva;12
Jan;9
Iva;15
---
Iva;Brno;15
---
Brno: 2
Praha: 1
```

- `cut -d';' -f1` vybere sloupec
- `sort`: `-n` jako čísla, `-r` obráceně, `-k3` podle třetího sloupce, `-t` oddělovač, `-u` bez opakování
- `uniq` slučuje jen řádky **za sebou**, proto před ním bývá `sort`

## sed: nahrazování

```bash
echo "kočka a kočka" | sed 's/kočka/pes/'
echo "kočka a kočka" | sed 's/kočka/pes/g'
printf 'a\n# poznámka\nb\n' | sed '/^#/d'
seq 1 10 | sed -n '4,6p'
```
```vystup
pes a kočka
pes a pes
a
b
4
5
6
```

`s/co/čím/g` nahradí všechny výskyty na řádku, `/vzor/d` řádky smaže, `-n '4,6p'` vypíše jen čtvrtý až šestý. Přímo v souboru mění `sed -i`.

>! `sed -i` přepisuje soubor. Nejdřív příkaz spusť bez `-i` a prohlédni si výsledek. Na Macu se píše `sed -i ''`.

## awk: počítání se sloupci

```bash
printf 'Eva 12\nJan 9\nIva 15\n' > b.txt
awk '$2 > 10 {print $1}' b.txt
awk '{s += $2} END {print "součet", s, "průměr", s / NR}' b.txt
```
```vystup
Eva
Iva
součet 36 průměr 12
```

`$1` je první sloupec, `$0` celý řádek, `NR` číslo řádku. `END` se provede nakonec. Oddělovač nastaví `-F';'`.

!! Útrata podle kategorie

Ze souboru `utrata.csv` spočítej součet za kategorii `jídlo` a vypiš `jídlo: SOUČET`.

? `awk -F';' '$1 == "jídlo" {s += $2} END {print "jídlo: " s}'`

```start
printf 'jídlo;120\ndoprava;40\njídlo;85\nkino;200\njídlo;60\n' > utrata.csv
```
```reseni
printf 'jídlo;120\ndoprava;40\njídlo;85\nkino;200\njídlo;60\n' > utrata.csv
awk -F';' '$1 == "jídlo" {s += $2} END {print "jídlo: " s}' utrata.csv
```
```vystup
jídlo: 265
```

!! Nejčastější adresy v logu

Z logu vypiš dvě IP adresy s nejvíce požadavky ve tvaru `ADRESA POČET`.

? První sloupec, `sort | uniq -c | sort -rn | head -n 2` a prohození sloupců přes `awk`.

```start
cat > access.log << 'KONEC'
10.0.0.1 GET /
10.0.0.2 GET /kurzy
10.0.0.1 GET /kurzy
10.0.0.3 GET /
10.0.0.1 GET /blog
10.0.0.2 GET /
KONEC
```
```reseni
cat > access.log << 'KONEC'
10.0.0.1 GET /
10.0.0.2 GET /kurzy
10.0.0.1 GET /kurzy
10.0.0.3 GET /
10.0.0.1 GET /blog
10.0.0.2 GET /
KONEC
cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head -n 2 | awk '{print $2, $1}'
```
```vystup
10.0.0.1 3
10.0.0.2 2
```

?? Proč před `uniq` patří `sort`?
* `uniq` slučuje jen stejné řádky za sebou
- `uniq` neumí text
- Kvůli rychlosti
= Jednodušší je `sort -u`, když nepotřebuješ počty.

?? Co dělá `sed 's/a/b/g'`?
- Nahradí první `a` v souboru
* Nahradí všechna `a` za `b`
- Smaže řádky s `a`
= Bez `g` by na každém řádku nahradil jen první výskyt.

?? Co je v `awk` proměnná `$2`?
- Druhý řádek
* Druhý sloupec
- Druhý soubor
= Číslo řádku je v `NR`.

=== bash-14-archivace 11

**Archiv** spojí víc souborů do jednoho, **komprese** ho zmenší. Linux to dělá dvěma programy: `tar` spojí, `gzip` zmenší. Výsledek má příponu `.tar.gz`.

```bash
mkdir projekt && echo "ahoj" > projekt/a.txt && echo "světe" > projekt/b.txt
tar -czf projekt.tar.gz projekt
tar -tzf projekt.tar.gz | sort
rm -r projekt
tar -xzf projekt.tar.gz
cat projekt/a.txt projekt/b.txt
```
```vystup
projekt/
projekt/a.txt
projekt/b.txt
ahoj
světe
```

- `c` vytvoř, `x` rozbal, `t` jen vypiš obsah
- `z` komprimuj přes gzip
- `f` následuje jméno souboru, proto je poslední
- `-C složka` rozbal jinam (složka musí existovat)
- `--exclude=node_modules` vynech

Pomůcka: **c**reate, e**x**tract, lis**t**.

>! Cizí archiv si nejdřív vypiš přes `-t`. Některé vysypou stovky souborů přímo do aktuální složky. Rozbaluj do nové prázdné.

## Jeden soubor

```bash
seq 1 10000 > cisla.txt
gzip -k cisla.txt
[[ $(wc -c < cisla.txt.gz) -lt $(wc -c < cisla.txt) ]] && echo "zmenšeno"
zcat cisla.txt.gz | tail -n 1
```
```vystup
zmenšeno
10000
```

`gzip` původní soubor nahradí, s `-k` ho ponechá. Zpět ho rozbalí `gunzip`. Obrázky a videa už zmenšené jsou, tam nepomůže.

## ZIP

Formát pro výměnu s Windows. `zip -r web.zip web` zabalí, `unzip web.zip` rozbalí, `unzip -l web.zip` vypíše obsah.

!! Záloha bez zbytečností

Vytvoř archiv `zaloha.tar.gz` ze složky `web`, ale bez podsložky `node_modules`. Nakonec vypiš jeho obsah seřazený.

? `tar --exclude=node_modules -czf …`

```start
mkdir -p web/node_modules web/src
touch web/index.html web/src/app.js web/node_modules/velke.js
```
```reseni
mkdir -p web/node_modules web/src
touch web/index.html web/src/app.js web/node_modules/velke.js
tar --exclude=node_modules -czf zaloha.tar.gz web
tar -tzf zaloha.tar.gz | sort
```
```vystup
web/
web/index.html
web/src/
web/src/app.js
```

!![fill] Rozbal jinam

Rozbal `data.tar.gz` do existující složky `cil`.

? Složku určuje přepínač `-C`.

```reseni
tar -xzf data.tar.gz -C cil
```
```prijmi
/tar -?(xzf|xf|xvf|xzvf|zxf|zxvf|xvzf) data\.tar\.gz -C (\.\/)?cil\/?/
```

?? Co dělá `tar -tzf archiv.tar.gz`?
- Rozbalí archiv
* Vypíše jeho obsah
- Otestuje rychlost
= Hodí se udělat před každým rozbalením.

?? Čím se liší `tar` a `gzip`?
* `tar` spojuje soubory, `gzip` zmenšuje
- Ničím
- `gzip` je jen pro Windows
= Společně vytvoří soubor `.tar.gz`.

?? Proč se zipem nezmenší fotka JPEG?
- Je moc velká
* Je už komprimovaná
- Zip neumí obrázky
= Stejně dopadne video nebo hudba v MP3.

=== bash-15-ssh-základy 13

SSH je šifrované připojení k jinému počítači. Dostaneš na něm terminál, jako bys u něj seděl.

```bash nespoustet
ssh eva@server.example.com
ssh -p 2222 eva@server.example.com
ssh eva@server.example.com "df -h"
```

Třetí zápis spustí jeden příkaz a hned se odpojí. Jinak se odpojíš přes `exit`.

Při prvním připojení se SSH zeptá, jestli věříš otisku serveru. Když se později změní, varuje tě. Může to být přeinstalovaný server, nebo někdo, kdo se za něj vydává.

## Klíče místo hesla

Klíče jsou dva: **soukromý** zůstává u tebe, **veřejný** dáš na server.

```bash
ssh-keygen -q -t ed25519 -f ./klic -N "" -C "eva@notebook"
ls klic*
cut -d' ' -f1,3 klic.pub
```
```vystup
klic
klic.pub
ssh-ed25519 eva@notebook
```

Doma stačí `ssh-keygen -t ed25519`, uloží je do `~/.ssh/`. Heslo ke klíči si nastav, chrání ho při ztrátě počítače. Veřejný klíč na server zkopíruje:

```bash nespoustet
ssh-copy-id eva@server.example.com
```

>! Soukromý klíč (soubor **bez** přípony `.pub`) nikdy nikomu neposílej a nedávej do gitu. Musí mít práva 600, jinak ho SSH odmítne.

## Zkratky v config

Do souboru `~/.ssh/config`:

```text
Host web
  HostName server.example.com
  User eva
  Port 2222
  IdentityFile ~/.ssh/id_ed25519
```

Potom stačí `ssh web`.

## Kopírování souborů

```bash nespoustet
scp foto.jpg web:/var/www/obrazky/
scp web:/var/log/app.log .
scp -r dist web:/var/www/
rsync -avz dist/ web:/var/www/
```

`rsync` pošle jen to, co se změnilo, takže opakované nahrávání je rychlé.

!![fill] Stáhni log

Ze serveru `server.cz` (uživatel `eva`) stáhni soubor `/var/log/app.log` do aktuální složky přes `scp`.

? Nejdřív odkud, pak kam. Aktuální složka je tečka.

```reseni
scp eva@server.cz:/var/log/app.log .
```
```prijmi
/scp eva@server\.cz:\/var\/log\/app\.log (\.|\.\/|app\.log|\.\/app\.log)/
```

!! Vytvoř klíč

Vytvoř pár klíčů typu `ed25519` do souboru `test_klic` bez hesla a s poznámkou `kurz`. Vypiš typ a poznámku veřejného klíče a potom práva soukromého přes `stat -c %a test_klic` (na Macu `stat -f %Lp test_klic`).

? `ssh-keygen -q -t ed25519 -f ./test_klic -N "" -C "kurz"`, dál jako v ukázce.

```start
# vytvoř klíč
```
```reseni
ssh-keygen -q -t ed25519 -f ./test_klic -N "" -C "kurz"
cut -d' ' -f1,3 test_klic.pub
stat -c %a test_klic
```
```vystup
ssh-ed25519 kurz
600
```

?? Který klíč patří na server?
* Veřejný
- Soukromý
- Oba
= Soukromý nikdy neopouští tvůj počítač.

?? K čemu je `~/.ssh/config`?
- Ukládá hesla
* Uchovává zkratky a nastavení serverů
- Je to seznam přihlášení
= Místo dlouhého příkazu pak stačí `ssh web`.

?? Výhoda `rsync` proti `scp`?
- Nepotřebuje SSH
* Přenese jen změněné soubory
- Umí jen složky
= Při opakovaném nahrávání ušetří spoustu času.

=== bash-16-git-v-terminálu 13

Git ukládá historii projektu. Tady jsou příkazy na každý den, podrobně je rozebírá kurz Git a GitHub.

```bash
git init -q projekt && cd projekt
echo "# Můj projekt" > README.md
git status --short
git add README.md
git commit -q -m "Založení projektu"
git log --oneline
```
```vystup
?? README.md
870205b Založení projektu
```

- `git init` začne sledovat složku
- `git status` co se změnilo
- `git add soubor` připraví změny k uložení
- `git commit -m "zpráva"` uloží je
- `git log` historie

Poprvé Gitu řekni, kdo jsi: `git config --global user.name "Tvé Jméno"` a stejně `user.email`.

## Větev

```bash
git init -q p && cd p
echo "a" > a.txt && git add . && git commit -q -m "Začátek"
git switch -q -c novinka
echo "b" > b.txt && git add . && git commit -q -m "Přidat b"
git switch -q main
ls
git merge -q novinka
ls
```
```vystup
a.txt
a.txt
b.txt
```

Na větvi si vyzkoušíš změnu a hlavní verze zatím zůstane beze změny.

## Vzdálený repozitář

```bash nespoustet
git clone git@github.com:eva/projekt.git
git pull
git push
git push -u origin novinka
```

`clone` stáhne celý projekt, `pull` novinky ostatních, `push` pošle tvoje. U nové větve použij poprvé `-u`.

> Commituj malé celky a zprávou řekni, co změna dělá: „Opravit výpočet dopravy“, ne „změny“.

!! Dva commity

Založ repozitář `web`. První commit `Přidat stránku` obsahuje `index.html`, druhý `Přidat styly` soubor `styl.css`. Nakonec vypiš historii příkazem `git log --format=%s`.

? Pokaždé `git add` jen toho jednoho souboru a pak `git commit -q -m "…"`.

```start
git init -q web && cd web
echo "<h1>Web</h1>" > index.html
echo "h1 { color: red }" > styl.css
```
```reseni
git init -q web && cd web
echo "<h1>Web</h1>" > index.html
echo "h1 { color: red }" > styl.css
git add index.html
git commit -q -m "Přidat stránku"
git add styl.css
git commit -q -m "Přidat styly"
git log --format=%s
```
```vystup
Přidat styly
Přidat stránku
```

!![fill] Nová větev

Jedním příkazem vytvoř větev `oprava-menu` a přepni se na ni.

? `git switch` s přepínačem pro vytvoření.

```reseni
git switch -c oprava-menu
```
```prijmi
/git (switch (-c|--create)|checkout -b) oprava-menu/
```

?? Co udělá `git add`?
- Uloží změny do historie
* Připraví změny pro příští commit
- Pošle změny na server
= Do historie je uloží až `git commit`.

?? Který příkaz stáhne změny ostatních?
* `git pull`
- `git push`
- `git add`
= `push` posílá opačným směrem.

?? Která zpráva commitu je nejlepší?
- změny
- oprava2 final
* Opravit výpočet dopravy v košíku
= Za půl roku podle ní poznáš, co se stalo.

=== bash-17-cron-a-automatizace 12

Program `cron` spouští příkazy v daný čas. Seznam úloh upravíš přes `crontab -e` a vypíšeš přes `crontab -l`.

```text
┌ minuta (0–59)
│ ┌ hodina (0–23)
│ │ ┌ den v měsíci (1–31)
│ │ │ ┌ měsíc (1–12)
│ │ │ │ ┌ den v týdnu (0–7, neděle je 0 i 7)
│ │ │ │ │
30 2 * * * /home/eva/zaloha.sh
```

Hvězdička znamená „každý“. Tahle úloha běží každý den ve 2:30.

- `*/15 * * * *` každých 15 minut
- `0 8 * * 1-5` v osm ráno od pondělí do pátku
- `0 0 1 * *` první den v měsíci
- `@reboot` po startu počítače

> Zápis si ověř na crontab.guru, přeloží ho do lidské řeči.

## Proč úloha neběží

Cron má skoro prázdné prostředí. Skript, který v terminálu funguje, tam může selhat.

- Piš **úplné cesty** k souborům i programům, `PATH` je krátká.
- Výstup ukládej do logu, jinak ho neuvidíš:

```text
30 2 * * * /home/eva/zaloha.sh >> /home/eva/zaloha.log 2>&1
```

- Počítej s tím, že počítač může být v tu chvíli vypnutý. Zmeškanou úlohu cron nedožene, `anacron` nebo časovače systemd ano.

## Skript pro cron

Úklid starých záloh je typická úloha:

```bash
mkdir zalohy && cd zalohy
for i in 1 2 3 4 5; do touch -d "2027-01-0$i" "zaloha-$i.tar.gz"; done
ls -1t | tail -n +4 | while read -r stara; do
  echo "mažu $stara"
  rm "$stara"
done
ls -1
```
```vystup
mažu zaloha-2.tar.gz
mažu zaloha-1.tar.gz
zaloha-3.tar.gz
zaloha-4.tar.gz
zaloha-5.tar.gz
```

`ls -1t` řadí od nejnovějších, `tail -n +4` přeskočí tři, které chceš nechat.

!![fill] Každé pondělí

Napiš řádek do crontabu, který spustí `/home/eva/tyden.sh` každé pondělí v 7:00.

? Pořadí: minuta, hodina, den, měsíc, den v týdnu.

```reseni
0 7 * * 1 /home/eva/tyden.sh
```
```prijmi
/0?0 0?7 \* \* (1|mon|MON|Mon) \/home\/eva\/tyden\.sh/
```

!! Rotace logu

Dopiš skript: když má `app.log` víc než 3 řádky, přejmenuj ho na `app.log.1` a vytvoř prázdný nový. Nakonec vypiš počty řádků obou souborů.

? `(( $(wc -l < app.log) > 3 ))`, potom `mv` a `touch`.

```start
printf '1\n2\n3\n4\n5\n' > app.log
# sem doplň podmínku
```
```reseni
printf '1\n2\n3\n4\n5\n' > app.log
if (( $(wc -l < app.log) > 3 )); then
  mv app.log app.log.1
  touch app.log
fi
echo "nový: $(wc -l < app.log)"
echo "starý: $(wc -l < app.log.1)"
```
```vystup
nový: 0
starý: 5
```

?? Kdy běží `0 */6 * * *`?
- V šest hodin ráno
* Každých šest hodin, v celou
- Každých šest minut
= Tedy v 0, 6, 12 a 18 hodin.

?? Proč skript v cronu nenajde program, který v terminálu funguje?
- Cron nemá internet
* Má jinou, mnohem kratší `PATH`
- Cron neumí Bash
= Pomůžou úplné cesty k programům.

?? Kam přijde výstup úlohy bez přesměrování?
- Na obrazovku
* Na obrazovce ho neuvidíš, cron ho nanejvýš pošle místní poštou
- Do `~/.bashrc`
= Proto si ho ukládej do logu.

@ Závěrečný projekt

=== bash-18-malý-projekt 60

Napíšeš skript `start.sh`, který připraví projekt ke spuštění: zkontroluje potřebné programy, doplní nastavení, udělá zálohu a vše zapíše do logu. Podobný má skoro každý firemní projekt.

## Zásady

1. **Začni s `set -euo pipefail`.** Raději skončit než pokračovat v rozbitém stavu.
2. **Opakovatelnost.** Druhé spuštění nesmí nic pokazit. Používej `mkdir -p` a před zápisem ověř, jestli už něco neexistuje.
3. **Srozumitelná hlášení.** Co se děje a co s chybou.
4. **Úklid.** `trap` spustí příkaz, ať skript skončí jakkoli.

```bash
set -euo pipefail
docasny=$(mktemp)
trap 'rm -f "$docasny"; echo "uklizeno"' EXIT

echo "pracuji" > "$docasny"
cat "$docasny"
```
```vystup
pracuji
uklizeno
```

## Kontrola programů

```bash
for program in bash git neexistujici-program; do
  if command -v "$program" > /dev/null; then
    echo "✓ $program"
  else
    echo "✗ $program chybí"
  fi
done
```
```vystup
✓ bash
✓ git
✗ neexistujici-program chybí
```

## Přepínače

```bash
zpracuj() {
  local rezim="vývoj" ukecany=ne
  while (( $# )); do
    case "$1" in
      --prod) rezim="produkce" ;;
      -v | --verbose) ukecany=ano ;;
      *) echo "Neznámý přepínač: $1"; return 2 ;;
    esac
    shift
  done
  echo "režim=$rezim ukecaný=$ukecany"
}
zpracuj --prod -v
zpracuj --xyz || echo "kód $?"
```
```vystup
režim=produkce ukecaný=ano
Neznámý přepínač: --xyz
kód 2
```

`case` porovná hodnotu se vzory, `shift` posune argumenty o jeden.

> Hotový skript prožeň nástrojem ShellCheck. Najde chybějící uvozovky a desítky dalších chyb.

!! 1. Příprava prostředí

Doplň skript `priprav.sh`. Vytvoří složky `logs` a `data`. Když chybí `.env`, zkopíruje ho z `.env.example` a vypíše `Vytvořen .env`, jinak vypíše `.env už existuje`. Spusť ho dvakrát a potom vypiš `ls -A`.

? `if [[ ! -f .env ]]; then cp … fi`

```start
mkdir projekt && cd projekt
echo "PORT=3000" > .env.example
cat > priprav.sh << 'KONEC'
#!/usr/bin/env bash
set -euo pipefail
mkdir logs
KONEC
bash priprav.sh
bash priprav.sh
ls -A
```
```reseni
mkdir projekt && cd projekt
echo "PORT=3000" > .env.example
cat > priprav.sh << 'KONEC'
#!/usr/bin/env bash
set -euo pipefail
mkdir -p logs data
if [[ ! -f .env ]]; then
  cp .env.example .env
  echo "Vytvořen .env"
else
  echo ".env už existuje"
fi
KONEC
bash priprav.sh
bash priprav.sh
ls -A
```
```vystup
Vytvořen .env
.env už existuje
.env
.env.example
data
logs
priprav.sh
```

!! 2. Celý startovací skript

Napiš `start.sh` s přepínačem `--port ČÍSLO` (výchozí 3000). Skript ověří, že existuje program `bash`, zálohuje složku `data` do `zaloha.tar.gz`, zapíše do `start.log` řádek `start na portu ČÍSLO` a vypíše `Běžím na portu ČÍSLO`. Neznámý přepínač skončí kódem 2 a hlášením `Neznámý přepínač: …`.

? Ve smyčce `case "$1" in --port) port="$2"; shift ;;` a za `esac` ještě jeden `shift`.

```start
mkdir app && cd app && mkdir data && echo "x" > data/a.txt
cat > start.sh << 'KONEC'
#!/usr/bin/env bash
set -euo pipefail
port=3000
echo "Běžím na portu $port"
KONEC
bash start.sh
bash start.sh --port 8080
bash start.sh --co || echo "kód $?"
cat start.log
tar -tzf zaloha.tar.gz | sort
```
```reseni
mkdir app && cd app && mkdir data && echo "x" > data/a.txt
cat > start.sh << 'KONEC'
#!/usr/bin/env bash
set -euo pipefail
port=3000
while (( $# )); do
  case "$1" in
    --port) port="$2"; shift ;;
    *) echo "Neznámý přepínač: $1"; exit 2 ;;
  esac
  shift
done
command -v bash > /dev/null || { echo "Chybí bash"; exit 1; }
tar -czf zaloha.tar.gz data
echo "start na portu $port" >> start.log
echo "Běžím na portu $port"
KONEC
bash start.sh
bash start.sh --port 8080
bash start.sh --co || echo "kód $?"
cat start.log
tar -tzf zaloha.tar.gz | sort
```
```vystup
Běžím na portu 3000
Běžím na portu 8080
Neznámý přepínač: --co
kód 2
start na portu 3000
start na portu 8080
data/
data/a.txt
```

?? K čemu je `trap '…' EXIT`?
* Spustí úklid, ať skript skončí jakkoli
- Zakáže ukončení skriptu
- Zachytí heslo
= Provede se i po chybě nebo přerušení.

?? Co znamená, že je skript opakovatelný?
- Běží ve smyčce
* Druhé spuštění nic nepokazí
- Jde spustit na každém počítači
= Pomáhá například `mkdir -p` nebo kontrola, jestli soubor už existuje.

?? Co ve smyčce s přepínači dělá `shift`?
- Seřadí argumenty
* Zahodí první argument a posune ostatní
- Ukončí smyčku
= Proto se další kolo dívá zase na `$1`.
