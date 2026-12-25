@ Základy Gitu

=== git-01-proč-verzování 10

Znáš soubory `prace_final.docx`, `prace_final2.docx`, `prace_OPRAVDU_final.docx`? Verzovací systém tohle řeší. Pamatuje si každou uloženou verzi, kdo ji udělal, kdy a proč.

- vrátíš se k libovolné starší verzi
- vyzkoušíš nápad a nic nerozbiješ
- víc lidí pracuje na stejném projektu zároveň

## Git a ostatní

Starší systémy, například Subversion, mají historii jen na serveru. Git je **distribuovaný**: každý má u sebe celou historii, takže funguje i bez internetu. Dnes ho používá drtivá většina projektů.

**Git** je program v počítači. **GitHub** je web, kam se projekty ukládají a kde se na nich spolupracuje. Podobné jsou GitLab a Bitbucket.

## Instalace

- Windows: git-scm.com, nainstaluje i Git Bash
- Mac: `xcode-select --install`
- Ubuntu: `sudo apt install git`

## První nastavení

Jméno a e-mail se zapíše ke každé uložené verzi:

```bash
git config --global user.name "Eva Malá"
git config --global user.email "eva@example.com"
git config --global init.defaultBranch main
git config --global --list
```
```vystup
user.name=Eva Malá
user.email=eva@example.com
init.defaultbranch=main
```

>! E-mail bude v historii veřejného projektu vidět. GitHub nabízí skrytou adresu končící `@users.noreply.github.com`.

Editor pro delší zprávy nastavíš třeba na VS Code: `git config --global core.editor "code --wait"`.

!![fill] Představ se Gitu

Nastav pro všechny projekty jméno `Jan Novák`.

? `git config --global klíč "hodnota"`, klíč je `user.name`.

```reseni
git config --global user.name "Jan Novák"
```
```prijmi
/git config (set )?--global user\.name ["']Jan Novák["']/
```

!![fill] Zjisti verzi

Napiš příkaz, který ověří, že je Git nainstalovaný, a vypíše jeho verzi.

? Přepínač začíná dvěma pomlčkami.

```reseni
git --version
```
```prijmi
git --version
git version
git -v
```

?? Jaký je rozdíl mezi Gitem a GitHubem?
- Žádný
* Git je program, GitHub web pro sdílení projektů
- GitHub je novější verze Gitu
= Git funguje i úplně bez GitHubu.

?? Co znamená, že je Git distribuovaný?
* Každý má u sebe celou historii
- Soubory jsou rozdělené mezi počítače
- Vyžaduje stálé připojení
= Většina příkazů proto nepotřebuje internet.

?? K čemu Git potřebuje tvé jméno a e-mail?
- K přihlášení na GitHub
* Zapíše je jako autora ke každému commitu
- Pošle ti potvrzení
= Přihlášení na GitHub se řeší klíčem nebo tokenem.

=== git-02-první-repozitář 13

**Repozitář** je složka, kterou Git sleduje. Založí ji `git init`. Historie se ukládá do skryté podsložky `.git`.

```bash
git init -q denik && cd denik
echo "Pondělí: učím se Git" > denik.txt
git status
```
```vystup
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	denik.txt

nothing added to commit but untracked files present (use "git add" to track)
```

## Tři místa

1. **Pracovní složka**: soubory, které upravuješ
2. **Přípravná plocha** (staging): co půjde do příští verze
3. **Historie**: uložené verze, **commity**

`git add` posune změny do přípravy, `git commit` je uloží.

```bash
git init -q denik && cd denik
echo "Pondělí: učím se Git" > denik.txt
git add denik.txt
git commit -m "Založit deník"
git status
```
```vystup
[main (root-commit) 6acb2c7] Založit deník
 1 file changed, 1 insertion(+)
 create mode 100644 denik.txt
On branch main
nothing to commit, working tree clean
```

Zkratka `6acb2c7` (u tebe bude jiná) je začátek otisku commitu, jeho jedinečného jména.

## Proč příprava?

Upravil jsi pět souborů, ale jen dva patří k jedné opravě. Připravíš jen je a vznikne přehledný commit.

- `git add soubor` jeden soubor
- `git add .` vše v aktuální složce
- `git add -p` vybírá po částech

## Dobrá zpráva

Napiš, co commit **udělá**: „Přidat vyhledávání“, „Opravit výpočet dopravy“. Jeden commit, jedna myšlenka.

```bash
git init -q p && cd p
echo a > a.txt && git add . && git commit -q -m "Přidat a"
echo b > b.txt && git add . && git commit -q -m "Přidat b"
git log --oneline
```
```vystup
eece592 Přidat b
a2bf734 Přidat a
```

>! `git add .` přidá i to, co nechceš: hesla, velké soubory. Před commitem se vždy podívej na `git status`.

!! Jen jeden soubor

V připraveném repozitáři jsou dva nové soubory. Commitni jen `hotovo.txt` se zprávou `Přidat hotový text`. Pak vypiš `git log --format=%s` a `git status --short`.

? `git add hotovo.txt`, druhý soubor nech být.

```start
git init -q p && cd p
echo "ano" > hotovo.txt
echo "ne" > rozepsane.txt
```
```reseni
git init -q p && cd p
echo "ano" > hotovo.txt
echo "ne" > rozepsane.txt
git add hotovo.txt
git commit -q -m "Přidat hotový text"
git log --format=%s
git status --short
```
```vystup
Přidat hotový text
?? rozepsane.txt
```

!![fill] Založ repozitář

Jsi ve složce s projektem. Napiš příkaz, který z ní udělá repozitář.

? Zkratka slova initialize.

```reseni
git init
```
```prijmi
/git init( \.)?/
```

?? Co dělá `git add`?
- Vytvoří commit
* Připraví změny pro příští commit
- Nahraje soubor na GitHub
= Teprve `git commit` změny uloží do historie.

?? Kde Git ukládá historii?
* Ve složce `.git`
- Na GitHubu
- V každém souboru
= Když ji smažeš, přijdeš o celou historii.

?? Jaký má být commit?
- Co největší
* Jedna ucelená změna s jasnou zprávou
- Vždy na konci dne
= Malé commity se snáz čtou i vracejí.

=== git-03-prohlížení-historie 13

```bash
git init -q p && cd p
echo "cena = 100" > cenik.txt && git add . && git commit -q -m "Přidat ceník"
echo "cena = 120" > cenik.txt && git commit -q -am "Zdražit"
git log --oneline
git show --format="%h %s" HEAD
```
```vystup
44dfe7f Zdražit
0120938 Přidat ceník
44dfe7f Zdražit

diff --git a/cenik.txt b/cenik.txt
index 034d71a..1f300da 100644
--- a/cenik.txt
+++ b/cenik.txt
@@ -1 +1 @@
-cena = 100
+cena = 120
```

- `git log` historie, ukončíš ji klávesou `q`
- `git log --oneline` jeden řádek na commit
- `git log -p soubor` změny jednoho souboru
- `git log --grep="cena"` hledání ve zprávách
- `git show OTISK` jeden commit i se změnami

**HEAD** je commit, na kterém právě jsi. `HEAD~1` je ten před ním.

## Co se změnilo

`git diff` ukáže úpravy, které ještě nejsou připravené. Mínus jsou odebrané řádky, plus přidané.

```bash
git init -q p && cd p
printf 'jedna\ndva\ntři\n' > a.txt && git add . && git commit -q -m "Start"
printf 'jedna\nDVA\ntři\n' > a.txt
git diff
git add a.txt
echo "po add: [$(git diff)]"
git diff --staged --stat
```
```vystup
diff --git a/a.txt b/a.txt
index 7311a70..87588c1 100644
--- a/a.txt
+++ b/a.txt
@@ -1,3 +1,3 @@
 jedna
-dva
+DVA
 tři
po add: []
 a.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

- `git diff` pracovní složka proti přípravě
- `git diff --staged` příprava proti poslednímu commitu
- `git diff main novinka` mezi dvěma větvemi

## Kdo to napsal

`git blame soubor` ukáže u každého řádku commit, autora a datum. Neslouží k obviňování, ale k nalezení **důvodu**: z commitu přečteš, proč řádek vznikl.

!! Vypátrej změnu

Repozitář má tři commity. Vypiš zprávu commitu, který do `a.txt` přidal slovo `chyba`.

? `git log -S"chyba" --format=%s` najde commity, kde se počet výskytů změnil.

```start
git init -q p && cd p
echo "start" > a.txt && git add . && git commit -q -m "První verze"
echo "chyba" >> a.txt && git commit -q -am "Rychlá úprava"
echo "konec" >> a.txt && git commit -q -am "Dokončit"
```
```reseni
git init -q p && cd p
echo "start" > a.txt && git add . && git commit -q -m "První verze"
echo "chyba" >> a.txt && git commit -q -am "Rychlá úprava"
echo "konec" >> a.txt && git commit -q -am "Dokončit"
git log -S"chyba" --format=%s
```
```vystup
Rychlá úprava
```

!![fill] Co jde do commitu

Změny jsi připravil přes `git add`. Jak si je před uložením prohlédneš?

? `git diff` s přepínačem pro připravené změny.

```reseni
git diff --staged
```
```prijmi
git diff --staged
git diff --cached
```

?? Co je `HEAD`?
- První commit
* Commit, na kterém právě jsi
- Hlavní větev
= `HEAD~2` je o dva commity starší.

?? Proč `git diff` po `git add` nic nevypíše?
* Změny už jsou připravené, ukáže je `--staged`
- Změny se smazaly
- Soubor je prázdný
= Obyčejný `git diff` ukazuje jen nepřipravené úpravy.

?? K čemu je `git blame`?
- Smaže cizí změny
* U každého řádku ukáže commit a autora
- Najde chyby v kódu
= Díky němu zjistíš, proč řádek vznikl.

@ Větve

=== git-04-větvení-základy 12

Větev je samostatná linie vývoje. Hlavní se obvykle jmenuje `main`. Novou věc děláš na vlastní větvi, takže hlavní verze pořád funguje.

```bash
git init -q web && cd web
echo "web" > index.html && git add . && git commit -q -m "Základ webu"
git switch -c kontakt
echo "kontakt" > kontakt.html && git add . && git commit -q -m "Přidat kontakt"
ls
git switch main
ls
git branch
```
```vystup
index.html
kontakt.html
index.html
  kontakt
* main
```

Po přepnutí na `main` soubor `kontakt.html` zmizel. Není ztracený, patří druhé větvi.

- `git branch` vypíše větve, hvězdička označí aktuální
- `git switch jmeno` přepne
- `git switch -c jmeno` vytvoří a přepne
- `git branch -d jmeno` smaže sloučenou větev, `-D` i nesloučenou

Ve starších návodech je `git checkout jmeno` a `git checkout -b jmeno`. Funguje stejně, jen `checkout` umí i vracet soubory, a proto se snadno splete.

## Co větev opravdu je

Jen jmenovka ukazující na commit. Vytvoří se okamžitě a nic nekopíruje. S každým novým commitem se jmenovka posune.

```bash
git init -q p && cd p
echo 1 > a && git add . && git commit -q -m "A"
git switch -q -c nova
echo 2 > a && git commit -q -am "B"
git log --oneline --all --graph
```
```vystup
* 299566c B
* 54fa3d8 A
```

>! Máš-li neuložené změny, které by přepnutí přepsalo, Git ho odmítne. Změny commitni, nebo odlož přes `git stash`.

Větve pojmenovávej podle úkolu: `oprava-prihlaseni`, `feature/kosik`.

!! Dvě větve

Vytvoř repozitář s commitem `Start`. Z `main` založ větve `cervena` a `modra`, na každé jeden commit se souborem stejného jména. Nakonec na `main` vypiš `git branch` a `ls`.

? Před založením druhé větve se vrať na `main`.

```start
git init -q p && cd p
touch start.txt && git add . && git commit -q -m "Start"
```
```reseni
git init -q p && cd p
touch start.txt && git add . && git commit -q -m "Start"
git switch -q -c cervena
touch cervena && git add . && git commit -q -m "Červená"
git switch -q main
git switch -q -c modra
touch modra && git add . && git commit -q -m "Modrá"
git switch -q main
git branch
ls
```
```vystup
  cervena
* main
  modra
start.txt
```

!![fill] Smaž hotovou větev

Větev `kontakt` je sloučená a už ji nepotřebuješ. Bezpečně ji smaž.

? Malé písmeno smaže jen sloučenou větev.

```reseni
git branch -d kontakt
```
```prijmi
/git branch (-d|--delete) kontakt/
```

?? Co je větev?
- Kopie celého projektu
* Pohyblivá jmenovka ukazující na commit
- Složka v projektu
= Proto se vytvoří hned a nezabere místo.

?? Co udělá `git switch -c oprava`?
* Vytvoří větev a přepne se na ni
- Smaže větev
- Sloučí větev
= Starší zápis je `git checkout -b oprava`.

?? Kam zmizí soubory jiné větve po přepnutí?
- Do koše
* Nikam, vrátí se po přepnutí zpět
- Na GitHub
= Git jen upraví složku podle vybrané větve.

=== git-05-slučování 12

Hotovou větev připojíš do hlavní příkazem `git merge`. Nejdřív se přepni tam, **kam** chceš změny dostat.

## Fast-forward

Když se `main` mezitím nezměnil, Git jen posune jmenovku dopředu:

```bash
git init -q p && cd p
echo 1 > a.txt && git add . && git commit -q -m "Start"
git switch -q -c novinka
echo 2 > b.txt && git add . && git commit -q -m "Přidat b"
git switch -q main
git merge novinka
git log --oneline --graph
```
```vystup
Updating 66b2fd3..21473ad
Fast-forward
 b.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
* 21473ad Přidat b
* 66b2fd3 Start
```

## Slučovací commit

Když se posunuly obě větve, vznikne commit se dvěma rodiči:

```bash
git init -q p && cd p
echo 1 > a.txt && git add . && git commit -q -m "Start"
git switch -q -c novinka
echo 2 > b.txt && git add . && git commit -q -m "Přidat b"
git switch -q main
echo 3 > c.txt && git add . && git commit -q -m "Přidat c"
git merge -m "Sloučit novinku" novinka
git log --format=%s --graph
```
```vystup
Merge made by the 'ort' strategy.
 b.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
*   Sloučit novinku
|\  
| * Přidat b
* | Přidat c
|/  
* Start
```

Změny v různých souborech nebo na různých místech souboru spojí Git sám.

- `--no-ff` vytvoří slučovací commit vždy. V historii je pak vidět, co patřilo k sobě.
- `--squash` změny větve připraví jako jediný commit
- `git merge --abort` rozpracované slučování zruší

> Než větev sloučíš, dostaň do ní nejnovější `main` a spusť testy. Problém se vyřeší na větvi, ne v hlavní verzi.

!! Zachovej stopu větve

Slouč větev `oprava` do `main` tak, aby vznikl slučovací commit se zprávou `Sloučit opravu`, i když by stačil fast-forward. Vypiš `git log --format=%s --graph`.

? `git merge --no-ff -m "…" oprava`

```start
git init -q p && cd p
echo 1 > a.txt && git add . && git commit -q -m "Start"
git switch -q -c oprava
echo 2 > a.txt && git commit -q -am "Opravit číslo"
git switch -q main
```
```reseni
git init -q p && cd p
echo 1 > a.txt && git add . && git commit -q -m "Start"
git switch -q -c oprava
echo 2 > a.txt && git commit -q -am "Opravit číslo"
git switch -q main
git merge -q --no-ff -m "Sloučit opravu" oprava
git log --format=%s --graph
```
```vystup
*   Sloučit opravu
|\  
| * Opravit číslo
|/  
* Start
```

!![fill] Směr slučování

Jsi na větvi `main` a chceš do ní dostat změny z větve `kosik`. Napiš příkaz.

? Píšeš jméno větve, **ze které** změny bereš.

```reseni
git merge kosik
```
```prijmi
/git merge (--no-ff )?kosik/
```

?? Kdy proběhne fast-forward?
* Cílová větev se od rozdělení nezměnila
- Vždy
- Při konfliktu
= Git jen posune jmenovku, nový commit nevznikne.

?? Kolik rodičů má slučovací commit?
- Žádného
- Jednoho
* Dva
= Proto se v grafu obě linie zase spojí.

?? Na které větvi máš být při `git merge novinka`?
- Na `novinka`
* Na té, která má změny dostat
- Nezáleží na tom
= Obvykle je to `main`.

=== git-06-řešení-konfliktů 14

Konflikt nastane, když dvě větve změní **stejné místo**. Git neví, která verze platí, a zeptá se tebe. Není to chyba ani nic hrozného.

```bash
git init -q p && cd p
echo "barva: bílá" > styl.txt && git add . && git commit -q -m "Start"
git switch -q -c tmava
echo "barva: černá" > styl.txt && git commit -q -am "Tmavá"
git switch -q main
echo "barva: modrá" > styl.txt && git commit -q -am "Modrá"
git merge tmava || true
cat styl.txt
git status --short
```
```vystup
Auto-merging styl.txt
CONFLICT (content): Merge conflict in styl.txt
Automatic merge failed; fix conflicts and then commit the result.
<<<<<<< HEAD
barva: modrá
=======
barva: černá
>>>>>>> tmava
UU styl.txt
```

- mezi `<<<<<<<` a `=======` je verze větve, na které jsi
- mezi `=======` a `>>>>>>>` verze slučované větve
- `UU` ve stavu značí nevyřešený konflikt

## Postup

1. `git status` ukáže soubory s konfliktem.
2. Soubor otevři, napiš výslednou podobu a **smaž všechny značky**.
3. `git add soubor` označí konflikt za vyřešený.
4. `git commit` slučování dokončí.

Výsledek nemusí být jedna z verzí. Často je správně kombinace obou.

Zmatek? `git merge --abort` vrátí vše před slučování.

Když chceš celou jednu verzi, stačí `git checkout --ours soubor` (tvoje větev) nebo `--theirs` (slučovaná).

> VS Code konflikty zvýrazní a nabídne tlačítka pro obě verze.

>! Po vyřešení program spusť. I konflikt vyřešený bez značek může být logicky špatně.

## Jak jich mít méně

Krátké větve, časté slučování s `main` a domluva, kdo na čem pracuje.

!! Vyřeš konflikt

Slučování skončí konfliktem. Vyřeš ho tak, aby v souboru byl jediný řádek `cena: 120 Kč, sleva 10 %`, a dokonči ho commitem `Sloučit slevu`. Vypiš obsah souboru a `git log --format=%s -n 1`.

? Soubor přepiš přes `echo "…" > cena.txt`, pak `git add` a `git commit`.

```start
git init -q p && cd p
echo "cena: 100 Kč" > cena.txt && git add . && git commit -q -m "Start"
git switch -q -c sleva
echo "cena: 100 Kč, sleva 10 %" > cena.txt && git commit -q -am "Sleva"
git switch -q main
echo "cena: 120 Kč" > cena.txt && git commit -q -am "Zdražit"
git merge sleva > /dev/null || true
```
```reseni
git init -q p && cd p
echo "cena: 100 Kč" > cena.txt && git add . && git commit -q -m "Start"
git switch -q -c sleva
echo "cena: 100 Kč, sleva 10 %" > cena.txt && git commit -q -am "Sleva"
git switch -q main
echo "cena: 120 Kč" > cena.txt && git commit -q -am "Zdražit"
git merge sleva > /dev/null || true
echo "cena: 120 Kč, sleva 10 %" > cena.txt
git add cena.txt
git commit -q -m "Sloučit slevu"
cat cena.txt
git log --format=%s -n 1
```
```vystup
cena: 120 Kč, sleva 10 %
Sloučit slevu
```

!![fill] Zpátky na začátek

Slučování skončilo konfliktem a chceš ho celé zrušit. Napiš příkaz.

? `git merge` s přepínačem od slova přerušit.

```reseni
git merge --abort
```

?? Kdy vznikne konflikt?
- Při každém slučování
* Když obě větve změní stejné místo
- Když větve mají různé soubory
= Změny na různých místech spojí Git sám.

?? Co znamená část mezi `=======` a `>>>>>>>`?
* Verze ze slučované větve
- Verze z tvojí větve
- Původní verze
= Tvoje je nad rovnítky.

?? Jak řekneš Gitu, že je konflikt vyřešený?
- Smažeš soubor
* `git add` na opravený soubor
- `git merge` podruhé
= Potom slučování dokončí `git commit`.

=== git-07-stash 11

Máš rozdělanou práci a najednou musíš opravit něco na jiné větvi. `git stash` změny odloží stranou a složku uklidí.

```bash
git init -q p && cd p
echo "hotové" > a.txt && git add . && git commit -q -m "Start"
echo "rozdělané" >> a.txt
git stash push -q -m "rozepsaný odstavec"
cat a.txt
git stash list
git stash pop -q
cat a.txt
```
```vystup
hotové
stash@{0}: On main: rozepsaný odstavec
hotové
rozdělané
```

- `git stash` odloží změny
- `git stash list` vypíše odložené, `stash@{0}` je nejnovější
- `git stash pop` vrátí poslední a ze seznamu ho odebere
- `git stash apply` vrátí, ale v seznamu ponechá
- `git stash drop` odebere bez vrácení
- `git stash show -p` ukáže obsah

Konkrétní položku vybereš číslem: `git stash apply stash@{1}`.

>! Nové soubory, které Git ještě nesleduje, `stash` vynechá. Přidej `-u`: `git stash -u`.

## Kdy ne

Schránka se snadno zapomene. Na víc než pár hodin je lepší větev s commitem `Rozpracováno`. Commity jdou později upravit a neztratí se.

Když se vrácené změny střetnou s novými, vznikne konflikt a vyřešíš ho jako při slučování. Odložená položka v tom případě v seznamu zůstane.

!! Rychlá oprava

V `text.txt` je rozdělaná práce. Odlož ji, commitni opravu souboru `verze.txt` na hodnotu `2` se zprávou `Opravit verzi` a práci vrať. Vypiš `git log --format=%s -n 1`, `git status --short` a `git stash list | wc -l`.

? `git stash`, oprava s commitem, `git stash pop`.

```start
git init -q p && cd p
echo 1 > verze.txt; echo "text" > text.txt
git add . && git commit -q -m "Start"
echo "rozdělané" >> text.txt
```
```reseni
git init -q p && cd p
echo 1 > verze.txt; echo "text" > text.txt
git add . && git commit -q -m "Start"
echo "rozdělané" >> text.txt
git stash -q
echo 2 > verze.txt
git commit -q -am "Opravit verzi"
git stash pop -q
git log --format=%s -n 1
git status --short
git stash list | wc -l
```
```vystup
Opravit verzi
 M text.txt
0
```

!![fill] I nové soubory

Odlož všechny rozdělané změny včetně nových, dosud nesledovaných souborů.

? Přepínač znamená untracked.

```reseni
git stash -u
```
```prijmi
/git stash (push )?(-u|--include-untracked)/
```

?? Čím se liší `pop` a `apply`?
* `pop` položku po vrácení odebere ze seznamu
- `apply` změny smaže
- `pop` vrací jen nové soubory
= Po `apply` ji musíš smazat sám přes `drop`.

?? Které soubory `git stash` bez přepínače vynechá?
- Všechny textové
* Nové, které Git ještě nesleduje
- Smazané
= Přidáš je pomocí `-u`.

?? Co je lepší na práci odloženou na týden?
- `git stash`
* Větev s commitem
- Kopie složky
= Na schránku se snadno zapomene.

=== git-08-zpětné-operace 15

Skoro všechno jde v Gitu vrátit. Důležité je vědět, **co** vracíš.

## Neuložené změny

```bash
git init -q p && cd p
echo "dobré" > a.txt && git add . && git commit -q -m "Start"
echo "špatné" > a.txt
git restore a.txt
cat a.txt
echo "nové" > b.txt && git add b.txt
git restore --staged b.txt
git status --short
```
```vystup
dobré
?? b.txt
```

- `git restore soubor` zahodí úpravy (starší zápis `git checkout -- soubor`)
- `git restore --staged soubor` jen vyjme z přípravy, úpravy zůstanou

>! `git restore soubor` je jeden z mála příkazů, po kterých změny opravdu zmizí. Nikdy nebyly uložené.

## Oprava posledního commitu

`git commit --amend` přidá připravené změny do posledního commitu nebo změní jeho zprávu.

## reset a revert

**`git reset`** posune větev zpátky, jako by commity nebyly:

- `--soft HEAD~1` commit zruší, změny zůstanou připravené
- `--mixed` (výchozí) změny zůstanou ve složce
- `--hard` zahodí i změny

**`git revert`** nic nemaže. Přidá nový commit, který ten starý vyruší.

```bash
git init -q p && cd p
echo "a" > a.txt && git add . && git commit -q -m "Přidat a"
echo "b" > b.txt && git add . && git commit -q -m "Přidat b"
git revert --no-edit HEAD > /dev/null
git log --format=%s
ls
```
```vystup
Revert "Přidat b"
Přidat b
Přidat a
a.txt
```

Pravidlo: co už mají ostatní, vracej přes `revert`. `reset` jen na commity, které jsi ještě neposlal.

## Záchranná síť

`git reflog` si pamatuje, kde všude `HEAD` byl, i po smazání. Commity tak zachráníš i po `reset --hard`:

```bash
git init -q p && cd p
echo 1 > a.txt && git add . && git commit -q -m "Důležitá práce"
echo 2 > b.txt && git add . && git commit -q -m "Ještě důležitější"
git reset -q --hard HEAD~1
ls
git reset -q --hard "HEAD@{1}"
ls
```
```vystup
a.txt
a.txt
b.txt
```

!! Rozděl commit

Poslední commit `Vše` omylem obsahuje dva soubory. Zruš ho tak, aby soubory zůstaly, a ulož je zvlášť: nejdřív `Přidat a`, potom `Přidat b`. Vypiš `git log --format=%s`.

? `git reset HEAD~1` commit zruší a soubory nechá ve složce.

```start
git init -q p && cd p
touch start && git add . && git commit -q -m "Start"
touch a.txt b.txt && git add . && git commit -q -m "Vše"
```
```reseni
git init -q p && cd p
touch start && git add . && git commit -q -m "Start"
touch a.txt b.txt && git add . && git commit -q -m "Vše"
git reset -q HEAD~1
git add a.txt && git commit -q -m "Přidat a"
git add b.txt && git commit -q -m "Přidat b"
git log --format=%s
```
```vystup
Přidat b
Přidat a
Start
```

!![fill] Vrať zveřejněnou změnu

Commit `a1b2c3d` už mají všichni kolegové a rozbil web. Napiš příkaz, který ho bezpečně vyruší.

? Historii nepřepisuj, přidej opačný commit.

```reseni
git revert a1b2c3d
```
```prijmi
/git revert (--no-edit )?a1b2c3d( --no-edit)?/
```

?? Co udělá `git reset --hard HEAD~1`?
- Přidá opačný commit
* Zruší poslední commit i jeho změny
- Vrátí jen zprávu commitu
= Změny ponechá `--soft` nebo výchozí `--mixed`.

?? Kdy použít `revert` místo `reset`?
* Když commit už mají ostatní
- Vždy u posledního commitu
- Když změny nejsou uložené
= `reset` přepisuje historii a ostatním by se rozešla.

?? Kde najdeš commit ztracený po `reset --hard`?
- V koši
* V `git reflog`
- V `git stash list`
= Git ho drží ještě několik týdnů.

=== git-09-rebase 15

`git rebase main` vezme commity tvé větve a **přeskládá** je na konec `main`. Historie pak vypadá, jako bys začal až teď, a zůstane rovná.

```bash
git init -q p && cd p
echo 1 > a.txt && git add . && git commit -q -m "Start"
git switch -q -c novinka
echo 2 > b.txt && git add . && git commit -q -m "Novinka"
git switch -q main
echo 3 > c.txt && git add . && git commit -q -m "Práce kolegy"
git switch -q novinka
git rebase -q main
git log --format=%s --graph
```
```vystup
* Novinka
* Práce kolegy
* Start
```

Žádný slučovací commit. Původní commity ale nahradily nové s jiným otiskem.

>! **Zlaté pravidlo:** nepřeskládávej commity, které už používá někdo jiný. Jejich kopie by se s tvými rozešla.

## Interaktivní rebase

`git rebase -i HEAD~3` otevře seznam posledních tří commitů, nejstarší nahoře:

```text
pick a1b2c3d Přidat košík
pick b2c3d4e oprava
pick c3d4e5f překlep
```

Slovo na začátku řádku změníš:

- `pick` ponechat
- `reword` změnit zprávu
- `squash` spojit s předchozím a zprávy sloučit
- `fixup` spojit a zprávu zahodit
- `drop` vynechat

Přehozením řádků změníš pořadí. Z rozházené práce tak před odesláním uděláš přehledné commity.

## Opravný commit

Commit s `--fixup=OTISK` se při `--autosquash` sám zařadí ke správnému místu:

```bash
git init -q p && cd p
echo 1 > a.txt && git add . && git commit -q -m "Start"
echo 2 > b.txt && git add . && git commit -q -m "Přidat b"
echo 3 > c.txt && git add . && git commit -q -m "Přidat c"
echo 22 > b.txt && git commit -q -a --fixup=HEAD~1
git log --format=%s
echo "---"
GIT_SEQUENCE_EDITOR=true git rebase -q -i --autosquash HEAD~3
git log --format=%s
```
```vystup
fixup! Přidat b
Přidat c
Přidat b
Start
---
Přidat c
Přidat b
Start
```

`GIT_SEQUENCE_EDITOR=true` jen přeskočí otevření editoru, aby šla ukázka spustit celá.

## Konflikty

Řeší se commit po commitu: oprav soubor, `git add`, `git rebase --continue`. Zpátky vede `git rebase --abort`.

!! Přeskládej větev

Na `main` přibyl commit. Přenes na něj větev `menu` pomocí rebase, pak ji do `main` slouč (proběhne fast-forward) a na `main` vypiš `git log --format=%s --graph`.

? `git switch menu`, `git rebase main`, `git switch main`, `git merge menu`.

```start
git init -q p && cd p
touch a && git add . && git commit -q -m "Start"
git switch -q -c menu
touch menu && git add . && git commit -q -m "Přidat menu"
git switch -q main
touch b && git add . && git commit -q -m "Opravit logo"
```
```reseni
git init -q p && cd p
touch a && git add . && git commit -q -m "Start"
git switch -q -c menu
touch menu && git add . && git commit -q -m "Přidat menu"
git switch -q main
touch b && git add . && git commit -q -m "Opravit logo"
git switch -q menu
git rebase -q main
git switch -q main
git merge -q menu
git log --format=%s --graph
```
```vystup
* Přidat menu
* Opravit logo
* Start
```

!![fill] Uprav poslední čtyři

Otevři seznam posledních čtyř commitů k úpravě.

? Interaktivní režim je `-i` a počet se počítá od `HEAD`.

```reseni
git rebase -i HEAD~4
```
```prijmi
/git rebase (-i|--interactive) HEAD~4/
```

?? Co udělá `squash`?
- Smaže commit i změny
* Spojí commit s předchozím
- Přejmenuje větev
= Bez zachování zprávy totéž udělá `fixup`.

?? Kdy se rebase vyhnout?
* Na commitech, které už používá někdo jiný
- Na vlastní neodeslané větvi
- Před odesláním práce
= Přeskládané commity mají nový otisk a historie se rozejde.

?? Čím se liší historie po rebase a po merge?
- Ničím
* Po rebase je rovná, bez slučovacího commitu
- Po rebase chybí změny
= Merge naopak zachová, jak práce skutečně probíhala.

@ GitHub

=== git-10-github-základy 13

GitHub uchovává kopii repozitáře na internetu. Té kopii se říká **remote** a obvykle se jmenuje `origin`.

## Nový projekt

Na webu klikni na **New repository**, zadej jméno a nic dalšího nezaškrtávej. V počítači pak:

```bash nespoustet
git remote add origin git@github.com:eva/web.git
git push -u origin main
```

`-u` propojí tvou větev se vzdálenou. Příště stačí `git push`.

## Existující projekt

```bash nespoustet
git clone git@github.com:eva/web.git
cd web
```

## Přihlášení

GitHub při práci z terminálu heslo nepřijímá. Možnosti:

- **SSH klíč**: vytvoř ho (`ssh-keygen -t ed25519`) a veřejnou část vlož do Settings → SSH and GPG keys
- **GitHub CLI**: `gh auth login` tě provede v prohlížeči

## Odeslat a stáhnout

Vyzkoušíme bez internetu. Roli GitHubu hraje obyčejná složka:

```bash
git init -q --bare server.git
git clone -q server.git eva 2> /dev/null
cd eva && echo "web" > index.html && git add . && git commit -q -m "Začátek" && git push -q origin main
cd .. && git clone -q server.git jan
cd jan && echo "jan" > jan.txt && git add . && git commit -q -m "Práce Jana" && git push -q
cd ../eva && git pull -q
git log --format=%s
```
```vystup
Práce Jana
Začátek
```

- `git fetch` stáhne novinky, ale do tvých souborů nesáhne
- `git pull` je `fetch` a hned `merge`

>! Hlášení `rejected … fetch first` znamená, že na serveru je něco, co nemáš. Udělej `git pull` a pošli znovu. Nesahej po `--force`, smazal bys cizí práci.

> Soubor `README.md` GitHub zobrazí na úvodní stránce projektu. Napiš do něj, co projekt dělá a jak se spouští.

!! Dva počítače

Ze složky `server.git` naklonuj `doma` a `skola`. V `doma` vytvoř commit `Napsat úvod` se souborem `uvod.txt` a odešli ho. V `skola` ho stáhni a vypiš `ls`.

? V `doma` končí `git push -q origin main`, ve `skola` začíná `git pull -q`.

```start
git init -q --bare server.git
git clone -q server.git doma 2> /dev/null
git clone -q server.git skola 2> /dev/null
```
```reseni
git init -q --bare server.git
git clone -q server.git doma 2> /dev/null
git clone -q server.git skola 2> /dev/null
cd doma
echo "Úvod" > uvod.txt
git add . && git commit -q -m "Napsat úvod"
git push -q origin main
cd ../skola
git pull -q
ls
```
```vystup
uvod.txt
```

!![fill] Propoj s GitHubem

K repozitáři přidej vzdálenou adresu `git@github.com:eva/hra.git` pod obvyklým jménem.

? `git remote add jméno adresa`

```reseni
git remote add origin git@github.com:eva/hra.git
```

?? Co je `origin`?
- Hlavní větev
* Obvyklé jméno vzdáleného repozitáře
- První commit
= Můžeš mít i víc vzdálených repozitářů s různými jmény.

?? Čím se liší `fetch` a `pull`?
* `fetch` jen stáhne, `pull` i sloučí
- `pull` jen stáhne
- Ničím
= Po `fetch` si změny můžeš nejdřív prohlédnout.

?? Server odmítl `git push`, protože má novější commity. Co teď?
- `git push --force`
* `git pull` a poslat znovu
- Smazat repozitář
= Vynucené odeslání by přepsalo práci ostatních.

=== git-11-github-spolupráce 13

## Pull request

Pull request (PR) je návrh: „tady je moje větev, prosím o zařazení“. Ostatní změny projdou, okomentují a teprve pak se sloučí.

1. Z aktuálního `main` vytvoř větev.
2. Udělej commity a odešli ji: `git push -u origin oprava-menu`.
3. Na GitHubu klikni na **Compare & pull request**.
4. Popiš, co se mění, proč a jak to vyzkoušet.
5. Zapracuj připomínky dalšími commity do stejné větve, PR se sám aktualizuje.
6. Po schválení **Merge** a větev smaž.

GitHub nabízí tři způsoby sloučení: slučovací commit, **squash** (celá větev jako jeden commit) a rebase.

## Cizí projekt: fork

Do cizího repozitáře zapisovat nesmíš. **Fork** vytvoří tvou kopii na GitHubu, do ní pošleš větev a z ní otevřeš PR do originálu. Aby kopie nezastarala, přidej si originál jako druhý remote:

```bash nespoustet
git remote add upstream git@github.com:original/projekt.git
git fetch upstream
git merge upstream/main
```

## Code review

Při kontrole cizího kódu:

- komentuj **kód**, ne člověka: „Tady chybí ošetření prázdného pole“
- odliš nutnost od nápadu
- pochval, co je dobré

Malý PR projde rychle. Do dvou set řádků si ho někdo opravdu přečte.

## Issues

Seznam úkolů a chyb. Dobré hlášení chyby má postup, co se stalo a co se mělo stát. Když do PR napíšeš `Closes #12`, issue číslo 12 se po sloučení samo zavře.

> Hledáš, kde začít s open source? Zkus štítek **good first issue**.

!![fill] Odešli větev poprvé

Vytvořil jsi větev `tmavy-rezim`. Odešli ji na `origin` a rovnou ji propoj.

? Propojení zařídí přepínač `-u`.

```reseni
git push -u origin tmavy-rezim
```
```prijmi
/git push (-u|--set-upstream) origin (tmavy-rezim|HEAD)/
```

!! Aktualizuj větev z hlavní

V `eva` máš větev `menu`, mezitím Jan poslal na server commit do `main`. Stáhni novinky a zařaď je do své větve slučovacím commitem `Aktualizovat z main`. Vypiš `git log --format=%s --graph`.

? `git fetch -q` a `git merge -q -m "…" origin/main`

```start
git init -q --bare server.git
git clone -q server.git eva 2> /dev/null
cd eva && touch a && git add . && git commit -q -m "Start" && git push -q origin main
cd .. && git clone -q server.git jan
cd jan && touch jan && git add . && git commit -q -m "Práce Jana" && git push -q
cd ../eva && git switch -q -c menu
touch menu && git add . && git commit -q -m "Přidat menu"
```
```reseni
git init -q --bare server.git
git clone -q server.git eva 2> /dev/null
cd eva && touch a && git add . && git commit -q -m "Start" && git push -q origin main
cd .. && git clone -q server.git jan
cd jan && touch jan && git add . && git commit -q -m "Práce Jana" && git push -q
cd ../eva && git switch -q -c menu
touch menu && git add . && git commit -q -m "Přidat menu"
git fetch -q
git merge -q -m "Aktualizovat z main" origin/main
git log --format=%s --graph
```
```vystup
*   Aktualizovat z main
|\  
| * Práce Jana
* | Přidat menu
|/  
* Start
```

?? Co je fork?
- Větev v projektu
* Tvoje vlastní kopie cizího repozitáře na GitHubu
- Smazaný repozitář
= Do něj zapisovat smíš a navrhneš z něj změny originálu.

?? Jak do otevřeného PR doplníš opravu?
- Otevřeš nový PR
* Pošleš další commit do stejné větve
- Napíšeš e-mail
= Pull request ukazuje vždy aktuální stav větve.

?? Co udělá `Closes #12` v popisu PR?
* Po sloučení zavře issue číslo 12
- Zavře PR
- Smaže 12 commitů
= Funguje při sloučení do výchozí větve.

=== git-12-github-pokročilé 14

## Actions

GitHub Actions spouští příkazy samy, třeba testy při každém odeslání. Popis je v souboru `.github/workflows/testy.yml`:

```yaml
name: Testy
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm test
```

- `on`: kdy se spustí
- `jobs`: úlohy, každá na čerstvém počítači
- `steps`: kroky popořadě. `uses` použije hotovou akci, `run` spustí příkaz.

Výsledek uvidíš u pull requestu jako zelenou fajfku nebo červený křížek. V nastavení jde sloučení bez zelené zakázat (branch protection).

>! Hesla a klíče patří do Settings → Secrets. V souboru je přečteš jako `${{ secrets.API_KLIC }}`. Přímo do YAML je nikdy nepiš.

Kontrolám při každé změně se říká **CI**, automatickému nasazení **CD**.

## Pages

Zdarma zveřejní statický web z repozitáře. Zapneš ho v Settings → Pages, adresa bude `https://eva.github.io/web/`.

## Releases

Vydání verze: značka v historii, popis změn a soubory ke stažení.

## Gist

Malý samostatný útržek kódu s vlastní adresou, hodí se na sdílení. „Secret“ gist není soukromý, otevře ho každý, kdo zná odkaz.

!![fill:yaml] Kdy spustit

Napiš řádek, který workflow spustí při každém odeslání do kterékoli větve. Jiné události nechceš.

? Klíč je `on`, událost `push`.

```reseni
on: push
```
```prijmi
/on: ?(push|\[ ?push ?\])/
/on:\npush:/
```

!![fill:yaml] Krok s testy

Napiš krok, který spustí `npm test`.

? Krok je položka seznamu, začíná pomlčkou.

```reseni
- run: npm test
```
```prijmi
/- run: ?["']?npm (run )?test["']?/
```

?? K čemu je CI?
- K psaní kódu
* Každou změnu automaticky sestaví a otestuje
- K ukládání hesel
= Chyba se ukáže dřív, než se dostane do hlavní větve.

?? Kam patří přístupový klíč pro workflow?
- Do YAML souboru
* Do Secrets v nastavení repozitáře
- Do README
= Hodnota se pak ve výpisu skryje.

?? Co zveřejní GitHub Pages?
* Statický web
- Databázi
- Program v Pythonu
= Na programy běžící na serveru potřebuješ jinou službu.

@ Do praxe

=== git-13-tagy-a-verze 11

**Tag** je trvalá jmenovka commitu. Na rozdíl od větve se neposouvá. Používá se na vydané verze.

```bash
git init -q p && cd p
echo 1 > a.txt && git add . && git commit -q -m "První verze"
git tag -a v1.0.0 -m "První vydání"
echo 2 > a.txt && git commit -q -am "Přidat hledání"
git tag v1.1.0
git tag
git describe --tags
```
```vystup
v1.0.0
v1.1.0
v1.1.0
```

- **anotovaný** (`-a`) má autora, datum a zprávu. Na vydání.
- **jednoduchý** (lightweight) je jen jméno, na osobní poznámky

Tag se sám neodešle:

```bash nespoustet
git push origin v1.0.0
git push --follow-tags
```

`git switch --detach v1.0.0` tě vrátí k vydané verzi. Hlášení „detached HEAD“ znamená, že nejsi na žádné větvi. Chceš-li tam pracovat, vytvoř si ji.

## Čísla verzí

**Sémantické verzování** má tvar `HLAVNÍ.VEDLEJŠÍ.OPRAVA`:

- `1.4.2 → 1.4.3` oprava chyby
- `1.4.2 → 1.5.0` nová funkce, staré věci fungují dál
- `1.4.2 → 2.0.0` změna, která může něco rozbít

Při zvýšení čísla se všechna čísla za ním vynulují. Verze `0.x` znamená, že se může změnit cokoli.

Odtud pocházejí i zápisy v `package.json`: `^1.4.2` dovolí vše do 2.0.0, `~1.4.2` jen opravy 1.4.x.

>! Zveřejněný tag nepřesouvej. Lidé už mohou mít staženou původní verzi. Vydej raději novou opravu.

!! Vydej verzi

Commit označ anotovaným tagem `v2.0.0` se zprávou `Nový vzhled`. Vypiš `git tag -n`.

? `git tag -a jméno -m "zpráva"`

```start
git init -q p && cd p
touch a && git add . && git commit -q -m "Předělat vzhled"
```
```reseni
git init -q p && cd p
touch a && git add . && git commit -q -m "Předělat vzhled"
git tag -a v2.0.0 -m "Nový vzhled"
git tag -n
```
```vystup
v2.0.0          Nový vzhled
```

!![fill:text] Jaké číslo?

Knihovna má verzi `2.3.7`. Přidal jsi novou funkci a vše staré funguje dál. Jaká bude další verze?

? Zvyš prostřední číslo a poslední vynuluj.

```reseni
2.4.0
```
```prijmi
/v?2\.4\.0/
```

?? Čím se tag liší od větve?
* Neposouvá se s novými commity
- Je rychlejší
- Může být jen jeden
= Proto se hodí na označení vydané verze.

?? Co znamená změna z 1.9.3 na 2.0.0?
- Oprava překlepu
* Změna, která může rozbít stávající použití
- Desátá verze
= Před takovou aktualizací si přečti popis změn.

?? Odešle `git push` i tagy?
- Ano, vždy
* Ne, musíš je poslat zvlášť
- Jen anotované
= Například `git push origin v1.0.0`.

=== git-14-gitignore 11

Soubor `.gitignore` vyjmenuje, co má Git přehlížet. Patří do kořene projektu a commituje se.

```text
# závislosti a výsledky sestavení
node_modules/
dist/

# tajné údaje
.env
.env.*
!.env.example

# systém a editor
.DS_Store
*.log
```

- `slozka/` složka kdekoli v projektu
- `*.log` podle přípony
- `/build` jen v kořeni
- `docs/**/*.pdf` v libovolné hloubce
- `!soubor` výjimka, tenhle sleduj

```bash
git init -q p && cd p
printf '*.log\n!dulezity.log\ntmp/\n' > .gitignore
mkdir tmp && touch a.log dulezity.log tmp/x kod.js
git status --short -uall
git check-ignore -v a.log
```
```vystup
?? .gitignore
?? dulezity.log
?? kod.js
.gitignore:1:*.log	a.log
```

`git check-ignore -v` ukáže, které pravidlo soubor skrylo.

## Už je pozdě?

`.gitignore` nepůsobí na soubory, které Git už sleduje. Musíš je přestat sledovat:

```bash
git init -q p && cd p
echo "HESLO=1" > .env && git add . && git commit -q -m "Start"
echo ".env" > .gitignore
git rm -q --cached .env
git add .gitignore && git commit -q -m "Přestat sledovat .env"
git ls-files
ls -A | grep env
```
```vystup
.gitignore
.env
```

>! Z **historie** tím heslo nezmizelo. Jestli jsi ho odeslal, považuj ho za prozrazené a hned ho změň. Roboti hledají klíče na GitHubu nepřetržitě.

## Šablony

Hotové soubory pro každý jazyk najdeš na github.com/github/gitignore nebo gitignore.io. Osobní věci (například složku svého editoru) dej do globálního souboru: `git config --global core.excludesFile ~/.gitignore`.

!! Sestav pravidla

Napiš `.gitignore`, který přehlíží složku `node_modules`, všechny soubory `.env` i `.env.něco`, ale sleduje `.env.example`. Vypiš `git status --short -uall`.

? Výjimka s vykřičníkem musí být až **za** pravidlem, které ruší.

```start
git init -q p && cd p
mkdir node_modules && touch node_modules/x.js .env .env.local .env.example app.js
```
```reseni
git init -q p && cd p
mkdir node_modules && touch node_modules/x.js .env .env.local .env.example app.js
cat > .gitignore << 'KONEC'
node_modules/
.env
.env.*
!.env.example
KONEC
git status --short -uall
```
```vystup
?? .env.example
?? .gitignore
?? app.js
```

!![fill] Přestaň sledovat

Složku `dist` Git omylem sleduje. Přestaň ji sledovat, ale na disku ji nech.

? `git rm` s `-r` kvůli složce a `--cached`.

```reseni
git rm -r --cached dist
```
```prijmi
/git rm (-r --cached|--cached -r) dist\/?/
```

?? Proč `.gitignore` nepůsobí na soubor, který už je v repozitáři?
* Git už ho sleduje
- Soubor je moc velký
- Chybí mu přípona
= Pomůže `git rm --cached`.

?? Heslo jsi poslal na GitHub a pak smazal. Co teď?
- Nic, je smazané
* Heslo okamžitě změnit
- Přidat `.gitignore`
= Ve starších commitech zůstalo a kdokoli ho přečte.

?? Co patří do `.gitignore`?
- Zdrojový kód
* Závislosti, výsledky sestavení a tajné údaje
- README
= Vše, co jde znovu vytvořit nebo co nesmí ven.

=== git-15-submoduly-a-worktree 14

## Worktree: dvě větve naráz

Druhá složka pro stejný repozitář, na jiné větvi. Nemusíš nic odkládat ani přepínat.

```bash
git init -q web && cd web
touch index.html && git add . && git commit -q -m "Start"
git worktree add -q -b oprava ../web-oprava
cd ../web-oprava
git branch --show-current
touch oprava.txt && git add . && git commit -q -m "Oprava"
cd ../web
git merge -q oprava && ls
git worktree remove ../web-oprava
git worktree list | wc -l
```
```vystup
oprava
index.html
oprava.txt
1
```

Historie je společná. Jednu větev ale nejde mít otevřenou ve dvou složkách zároveň.

## Bisect: kdo to rozbil?

Před sto commity program fungoval, teď ne. `git bisect` půlí historii a najde viníka zhruba na sedm pokusů. S testovacím příkazem to zvládne sám:

```bash
git init -q p && cd p
for i in 1 2 3 4 5 6 7 8; do
  if (( i < 6 )); then echo ok > stav; else echo chyba > stav; fi
  echo "$i" > cislo; git add . && git commit -q -m "Změna $i"
done
git bisect start HEAD HEAD~7 > /dev/null 2>&1
git bisect run grep -q ok stav > /dev/null 2>&1
git show -s --format=%s refs/bisect/bad
git bisect reset > /dev/null 2>&1
```
```vystup
Změna 6
```

Ručně: `git bisect start`, `git bisect bad`, `git bisect good v1.0`. Git tě pak přepíná mezi commity a ty jen odpovídáš `good` nebo `bad`. Skončíš přes `git bisect reset`.

## Submoduly

Repozitář uvnitř repozitáře, zafixovaný na přesný commit:

```bash nespoustet
git submodule add https://github.com/eva/knihovna.git libs/knihovna
git clone --recurse-submodules https://github.com/eva/projekt.git
git submodule update --init
```

>! Submoduly se snadno rozejdou a kolegové zapomínají na `update`. Když to jde, použij raději balíčky (npm, pip) nebo jeden společný repozitář.

!! Najdi rozbitý commit

Soubor `soucet.sh` měl vypisovat 4. Pomocí `git bisect run` zjisti, který commit ho rozbil, a vypiš jeho zprávu.

? Dobrý je první commit (`HEAD~4`), test: `bash -c '[[ $(bash soucet.sh) == 4 ]]'`.

```start
git init -q p && cd p
echo 'echo $((2 + 2))' > soucet.sh && git add . && git commit -q -m "Přidat součet"
touch a && git add . && git commit -q -m "Přidat a"
echo 'echo $((2 * 3))' > soucet.sh && git commit -q -am "Zjednodušit výpočet"
touch b && git add . && git commit -q -m "Přidat b"
touch c && git add . && git commit -q -m "Přidat c"
```
```reseni
git init -q p && cd p
echo 'echo $((2 + 2))' > soucet.sh && git add . && git commit -q -m "Přidat součet"
touch a && git add . && git commit -q -m "Přidat a"
echo 'echo $((2 * 3))' > soucet.sh && git commit -q -am "Zjednodušit výpočet"
touch b && git add . && git commit -q -m "Přidat b"
touch c && git add . && git commit -q -m "Přidat c"
git bisect start HEAD HEAD~4 > /dev/null 2>&1
git bisect run bash -c '[[ $(bash soucet.sh) == 4 ]]' > /dev/null 2>&1
git show -s --format=%s refs/bisect/bad
git bisect reset > /dev/null 2>&1
```
```vystup
Zjednodušit výpočet
```

!![fill] Druhá složka

Vytvoř ve složce `../projekt-test` druhou pracovní kopii s existující větví `test`.

? `git worktree add cesta větev`

```reseni
git worktree add ../projekt-test test
```

?? K čemu je `git worktree`?
* K práci na dvou větvích zároveň ve dvou složkách
- K zálohování
- K mazání větví
= Na rozdíl od druhého klonu sdílí celou historii.

?? Kolik kroků potřebuje `bisect` na 1000 commitů?
- 1000
- 500
* Asi 10
= Každý krok vyřadí polovinu zbývajících.

?? Na co ukazuje submodul?
- Na nejnovější verzi knihovny
* Na jeden přesný commit
- Na větev `main`
= Novější verzi musíš převzít a commitnout ručně.

=== git-16-malý-projekt 60

Vyzkoušíš si práci v týmu. Budeš střídat role Evy a Jana, roli GitHubu převezme složka `server.git`.

## Dohoda týmu

1. `main` vždy funguje, přímo do něj nikdo necommituje.
2. Každý úkol má vlastní větev.
3. Před odesláním si větev aktualizuj podle `main`.
4. Slučuje se přes pull request po kontrole druhým.
5. Vydání se označí tagem.

Tomuto postupu se říká **GitHub Flow**. Je jednoduchý a stačí většině projektů.

## Jeden úkol od začátku do konce

```bash nespoustet
git switch main && git pull
git switch -c feature/hledani
# práce, commity
git fetch && git rebase origin/main
git push -u origin feature/hledani
gh pr create --fill
# kontrola, schválení, sloučení na GitHubu
git switch main && git pull
git branch -d feature/hledani
```

Příkaz `gh` je GitHub CLI. Totéž uděláš i na webu.

>! Po rebase už odeslané větve musíš použít `git push --force-with-lease`. Na rozdíl od `--force` neproběhne, když do ní mezitím přidal něco někdo jiný.

> Commituj často, odesílej denně, slučuj malé kusy. Větev stará tři týdny je zaručený konflikt.

!! 1. Celý oběh

Připravený začátek založí server a klon Evy. Jako Eva vytvoř větev `kontakt`, commitni `kontakt.html` (`Přidat kontakt`) a odešli ji. Jako Jan projekt naklonuj, slouč větev `origin/kontakt` do `main` s `--no-ff` a zprávou `Sloučit kontakt`, odešli a označ tagem `v1.0.0`, který také odešli. Jako Eva stáhni `main` a vypiš `git log --format=%s --graph` a `git tag`.

? Jan: `git merge -q --no-ff -m "Sloučit kontakt" origin/kontakt`. Eva: `git switch -q main && git pull -q`, tagy přijdou s ním.

```start
git init -q --bare server.git
git clone -q server.git eva 2> /dev/null
cd eva
touch index.html && git add . && git commit -q -m "Základ" && git push -q origin main
```
```reseni
git init -q --bare server.git
git clone -q server.git eva 2> /dev/null
cd eva
touch index.html && git add . && git commit -q -m "Základ" && git push -q origin main
git switch -q -c kontakt
touch kontakt.html && git add . && git commit -q -m "Přidat kontakt"
git push -q -u origin kontakt
cd ..
git clone -q server.git jan
cd jan
git merge -q --no-ff -m "Sloučit kontakt" origin/kontakt
git push -q origin main
git tag -a v1.0.0 -m "První vydání"
git push -q origin v1.0.0
cd ../eva
git switch -q main
git pull -q
git log --format=%s --graph
git tag
```
```vystup
*   Sloučit kontakt
|\  
| * Přidat kontakt
|/  
* Základ
v1.0.0
```

!! 2. Konflikt v týmu

Eva i Jan změnili stejný řádek. Janova verze už je na serveru. Jako Eva stáhni novinky, udělej rebase své práce na `origin/main`, vyřeš konflikt na `Ahoj od Evy a Jana`, dokonči ho a odešli. Vypiš soubor a `git log --format=%s`.

? Po konfliktu: přepiš soubor, `git add`, `GIT_EDITOR=true git rebase --continue`.

```start
git init -q --bare server.git
git clone -q server.git eva 2> /dev/null
cd eva && echo "Ahoj" > a.txt && git add . && git commit -q -m "Start" && git push -q origin main
cd .. && git clone -q server.git jan
cd jan && echo "Ahoj od Jana" > a.txt && git commit -q -am "Jan" && git push -q
cd ../eva && echo "Ahoj od Evy" > a.txt && git commit -q -am "Eva"
```
```reseni
git init -q --bare server.git
git clone -q server.git eva 2> /dev/null
cd eva && echo "Ahoj" > a.txt && git add . && git commit -q -m "Start" && git push -q origin main
cd .. && git clone -q server.git jan
cd jan && echo "Ahoj od Jana" > a.txt && git commit -q -am "Jan" && git push -q
cd ../eva && echo "Ahoj od Evy" > a.txt && git commit -q -am "Eva"
git fetch -q
git rebase origin/main > /dev/null 2>&1 || true
echo "Ahoj od Evy a Jana" > a.txt
git add a.txt
GIT_EDITOR=true git rebase --continue > /dev/null 2>&1
git push -q origin main
cat a.txt
git log --format=%s
```
```vystup
Ahoj od Evy a Jana
Eva
Jan
Start
```

?? Proč necommitovat přímo do `main`?
- Git to nedovolí
* Hlavní větev má být vždy funkční a změny zkontrolované
- Je to pomalejší
= Na GitHubu jde přímé odesílání zakázat.

?? Čím je `--force-with-lease` bezpečnější než `--force`?
* Neproběhne, když na serveru přibyla cizí práce
- Vytvoří zálohu
- Zeptá se na heslo
= Obyčejné `--force` ji bez varování přepíše.

?? Co udělat před začátkem nového úkolu?
- Smazat `main`
* Aktualizovat `main` a vytvořit z něj novou větev
- Pokračovat na staré větvi
= Začneš z nejnovější verze a předejdeš konfliktům.
