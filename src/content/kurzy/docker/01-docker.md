@ Základy

=== docker-01-úvod-do-dockeru 11

„U mě to funguje.“ Program potřebuje správnou verzi jazyka, knihovny a nastavení, a na jiném počítači něco z toho chybí. Docker zabalí program **i s jeho prostředím**, takže běží všude stejně.

## Dva pojmy

- **Image** (obraz): neměnný balíček se vším, co program potřebuje. Něco jako recept s přibalenými surovinami.
- **Kontejner**: spuštěný image. Z jednoho image jich spustíš kolik chceš a jeden druhého neovlivní.

## Kontejner není virtuální počítač

Virtuální počítač má vlastní operační systém, zabírá gigabajty a startuje desítky sekund. Kontejner sdílí **jádro** hostitele, má jen vlastní soubory, síť a procesy. Startuje za zlomek sekundy.

Na Windows a Macu běží Docker uvnitř malého virtuálního Linuxu, protože kontejnery Linux potřebují.

## Instalace

- Windows a Mac: Docker Desktop
- Linux: Docker Engine podle návodu na docs.docker.com

Ověření:

```bash nespoustet
docker run hello-world
```

Docker image nenajde u tebe, stáhne ho z **Docker Hubu** (veřejný sklad hotových obrazů), vytvoří kontejner, ten vypíše zprávu a skončí.

```bash nespoustet
docker run -it --rm python:3.14-slim python
```

Vyzkoušíš Python, aniž bys ho instaloval. `-it` tě připojí ke klávesnici, `--rm` po skončení kontejner smaže.

>! Na Docker Hubu může publikovat kdokoli. Drž se oficiálních obrazů (štítek **Docker Official Image**) a ověřených vydavatelů.

!![fill] První kontejner

Napiš příkaz, který spustí kontejner z image `hello-world`.

? `docker run` a název image.

```reseni
docker run hello-world
```
```prijmi
/docker (container )?run (--rm )?hello-world(:latest)?/
```

!![fill] Vyzkoušej Node.js

Spusť image `node:24-alpine` tak, abys v něm mohl psát (interaktivně s terminálem), a aby se kontejner po skončení smazal.

? Přepínače `-it` a `--rm` patří před název image.

```reseni
docker run -it --rm node:24-alpine
```
```prijmi
/docker (container )?run (-it --rm|--rm -it|-ti --rm|--rm -ti|-i -t --rm|--rm -i -t) node:24-alpine( node)?/
```

?? Jaký je vztah image a kontejneru?
* Kontejner je spuštěný image
- Image je spuštěný kontejner
- Je to totéž
= Z jednoho image jde spustit mnoho kontejnerů.

?? Proč startuje kontejner rychleji než virtuální počítač?
- Má víc paměti
* Sdílí jádro systému a nespouští vlastní
- Běží v prohlížeči
= Proto je taky mnohem menší.

?? Co je Docker Hub?
- Program pro Windows
* Veřejný sklad obrazů
- Příkazový řádek
= Docker z něj stahuje, pokud neurčíš jinak.

=== docker-02-základní-příkazy 12

Spusť webový server:

```bash nespoustet
docker run -d --name web -p 8080:80 nginx:1.29-alpine
```

- `-d` běž na pozadí
- `--name web` vlastní jméno, jinak Docker nějaké vymyslí
- `-p 8080:80` port **počítače** 8080 vede na port **kontejneru** 80

Otevři `http://localhost:8080` a uvidíš uvítací stránku.

## Každý den

- `docker ps` běžící kontejnery, `docker ps -a` i zastavené
- `docker logs web` co kontejner vypsal
- `docker stop web` zastaví, `docker start web` znovu spustí
- `docker rm web` smaže zastavený, `docker rm -f web` i běžící
- `docker images` stažené obrazy
- `docker pull nginx:1.29-alpine` stáhne bez spuštění
- `docker rmi nginx:1.29-alpine` smaže image

## Verze v názvu

Za dvojtečkou je **tag**, obvykle verze. Bez něj se použije `latest`.

>! `latest` neznamená „nejnovější ověřená“. Je to jen výchozí jméno a zítra může být za ním něco jiného. V projektu vždy piš konkrétní verzi.

Přípona `-alpine` nebo `-slim` značí zmenšenou variantu.

## Úklid

Zastavené kontejnery a staré obrazy zabírají místo. `docker system df` ukáže kolik, `docker system prune` smaže nepoužívané. Před potvrzením si přečti, co zmizí.

!![fill] Server na pozadí

Spusť `nginx:1.29-alpine` na pozadí, pojmenuj ho `muj-web` a port 3000 počítače nasměruj na port 80 kontejneru. Přepínače piš v pořadí `-d`, `--name`, `-p`.

? `-p počítač:kontejner`

```reseni
docker run -d --name muj-web -p 3000:80 nginx:1.29-alpine
```
```prijmi
/docker (container )?run (?=.*(-d|--detach) )(?=.*--name[ =]muj-web )(?=.*(-p|--publish)[ =]?3000:80 )[^\n]*nginx:1\.29-alpine/
```

!![fill] Všechny kontejnery

Kontejner hned po startu skončil a v `docker ps` není. Napiš příkaz, který vypíše i zastavené.

? Přepínač od slova all.

```reseni
docker ps -a
```
```prijmi
/docker (ps|container ls|container ps) (-a|--all)/
```

?? Co znamená `-p 8080:80`?
* Port 8080 počítače vede na port 80 v kontejneru
- Port 80 počítače vede na 8080 v kontejneru
- Otevře oba porty na počítači
= Vlevo je vždycky tvůj počítač.

?? Co udělá `docker stop web`?
- Smaže kontejner
* Zastaví ho, jde znovu spustit
- Smaže image
= Smaže ho až `docker rm`.

?? Proč nepoužívat `latest`?
- Je placený
* Může se změnit a projekt přestane fungovat
- Je pomalejší
= S konkrétní verzí dostanou všichni stejný základ.

=== docker-03-dockerfile-základy 14

Vlastní image popisuje soubor `Dockerfile`. Je to seznam kroků shora dolů:

```dockerfile
FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

- `FROM` základ, na kterém stavíš
- `WORKDIR` pracovní složka v image, vytvoří ji
- `COPY zdroj cíl` zkopíruje soubory z počítače
- `RUN` spustí příkaz **při sestavování**
- `EXPOSE` poznámka, na kterém portu program naslouchá. Sama nic neotevře.
- `CMD` příkaz, který se spustí **při startu** kontejneru

```bash nespoustet
docker build -t moje-app:1.0 .
docker run --rm -p 3000:3000 moje-app:1.0
```

`-t` dá jméno a verzi. Tečka na konci je složka, ze které smí `COPY` brát soubory.

## CMD a ENTRYPOINT

`CMD` je výchozí příkaz a jde přepsat: `docker run moje-app sh` spustí místo něj shell. `ENTRYPOINT` je pevný a to, co připíšeš, dostane jako argumenty:

```dockerfile
FROM alpine:3.22
ENTRYPOINT ["echo", "Ahoj"]
CMD ["světe"]
```

`docker run pozdrav` vypíše `Ahoj světe`, `docker run pozdrav Evo` vypíše `Ahoj Evo`.

>! Piš je v hranatých závorkách. V podobě `CMD node server.js` běží program uvnitř shellu, nedostane signál k ukončení a kontejner se zastavuje deset sekund.

## .dockerignore

Co nemá do image, vyjmenuj v souboru `.dockerignore`:

```text
node_modules
.git
.env
*.log
```

!![fill:dockerfile] Image pro Python

Napiš Dockerfile: základ `python:3.14-slim`, složka `/app`, zkopíruj `app.py` do aktuální složky a při startu spusť `python app.py`.

? Čtyři řádky: `FROM`, `WORKDIR`, `COPY app.py .`, `CMD ["python", "app.py"]`.

```reseni
FROM python:3.14-slim
WORKDIR /app
COPY app.py .
CMD ["python", "app.py"]
```
```prijmi
/FROM python:3\.14-slim\n+WORKDIR \/app\/?\n+COPY app\.py (\.|\.\/|\/app\/?|app\.py|\.\/app\.py)\n+(CMD|ENTRYPOINT) ?\[ ?"python3?", ?"(\.\/)?app\.py" ?\]/
```

!![fill] Sestav ho

Napiš příkaz, který z aktuální složky sestaví image `web` ve verzi `2.0`.

? Nezapomeň na tečku na konci.

```reseni
docker build -t web:2.0 .
```
```prijmi
/docker (buildx |image )?build (-t|--tag)[ =]web:2\.0 (\.|\.\/)/
```

?? Kdy se provede `RUN npm ci`?
- Při startu kontejneru
* Při sestavování image
- Při stažení
= Při startu běží `CMD`.

?? Co dělá `EXPOSE 3000`?
- Otevře port na počítači
* Jen dokumentuje, kde program naslouchá
- Spustí server
= Port zpřístupní až `-p` u `docker run`.

?? K čemu je `.dockerignore`?
* Vynechá soubory z kopírování do image
- Skryje kontejner
- Zakáže síť
= Image je menší a neuniknou tajné soubory.

=== docker-04-vrstvy-a-cache 13

Kroky, které mění soubory, vytvoří **vrstvu**. Docker si je pamatuje. Když se krok ani jeho vstupy od minula nezměnily, použije hotovou vrstvu. Jakmile se jeden krok změní, **všechny další** se provedou znovu.

## Na pořadí záleží

```dockerfile
FROM node:24-alpine
WORKDIR /app
COPY . .
RUN npm ci
CMD ["node", "server.js"]
```

Tady stačí opravit překlep v kódu a všechny balíčky se instalují znovu. Lepší pořadí:

```dockerfile
FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]
```

Instalace závisí jen na seznamu balíčků. Změna kódu přijde až za ní.

> Pravidlo: co se mění zřídka, dej nahoru, co často, dolů.

## Velikost

Vrstva se nedá zpětně zmenšit. Soubor smazaný v dalším kroku v image zůstává, jen není vidět. Úklid proto patří do stejného `RUN`:

```dockerfile
FROM debian:13-slim
RUN apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*
```

Vrstvy a jejich velikost vypíše `docker history moje-app`.

>! Totéž platí pro tajné údaje. Heslo zkopírované do image a o řádek níž smazané jde z vrstvy vytáhnout.

## Když cache vadí

`docker build --no-cache .` sestaví vše od začátku. Hodí se, když chceš čerstvé systémové balíčky.

!![fill:dockerfile] Správné pořadí

Doplň tři řádky mezi `WORKDIR /app` a `CMD` tak, aby se balíčky Pythonu neinstalovaly po každé změně kódu. Seznam je v `requirements.txt`, instaluje se příkazem `pip install -r requirements.txt`.

? Nejdřív `COPY requirements.txt .`, potom `RUN …`, nakonec `COPY . .`.

```reseni
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
```
```prijmi
/COPY requirements\.txt (\.|\.\/|\/app\/?)\n+RUN pip install (--no-cache-dir )?-r requirements\.txt\n+COPY \.\/? (\.|\.\/|\/app\/?)/
```

!![fill] Bez cache

Sestav image `web` z aktuální složky úplně od začátku, bez použití uložených vrstev.

? Přepínač začíná `--no-`.

```reseni
docker build --no-cache -t web .
```
```prijmi
/docker (buildx |image )?build (--no-cache (-t|--tag)[ =]web(:latest)?|(-t|--tag)[ =]web(:latest)? --no-cache) \.\/?/
```

?? Co se stane, když se změní druhý krok z pěti?
- Znovu se provede jen druhý
* Znovu se provede druhý a všechny po něm
- Provede se vše včetně prvního
= Každá vrstva staví na předchozí.

?? Proč kopírovat `package.json` zvlášť před ostatním kódem?
* Instalace balíčků se tak při změně kódu neopakuje
- Kvůli bezpečnosti
- Jinak ho Docker nenajde
= Sestavení trvá sekundy místo minut.

?? Zmenší image soubor smazaný v dalším `RUN`?
- Ano
* Ne, zůstává v předchozí vrstvě
- Jen u alpine
= Stáhnout a smazat ho musíš v jednom kroku.

@ Data a síť

=== docker-05-volumes 12

Co kontejner zapíše, zmizí s jeho smazáním. Data, která mají přežít, ulož mimo něj.

## Named volume

Úložiště, které spravuje Docker. Ideální pro databáze:

```bash nespoustet
docker volume create data-db
docker run -d --name db \
  -e POSTGRES_PASSWORD=tajne \
  -v data-db:/var/lib/postgresql \
  postgres:18-alpine
```

Kontejner smažeš, vytvoříš nový se stejným `-v` a data jsou zpátky.

>! Cílová složka záleží na image. PostgreSQL od verze 18 používá `/var/lib/postgresql`, starší verze `/var/lib/postgresql/data`. Vždy si ji ověř v popisu na Docker Hubu, jinak se data ukládají jinam a přijdeš o ně.

## Bind mount

Propojí konkrétní složku počítače s kontejnerem. Hodí se při vývoji, změny jsou vidět hned:

```bash nespoustet
docker run --rm -p 8080:80 \
  -v "$PWD/web":/usr/share/nginx/html:ro \
  nginx:1.29-alpine
```

`:ro` znamená jen pro čtení, kontejner tvoje soubory nezmění.

Jak je poznáš: vlevo **jméno** je volume, vlevo **cesta** (`/…` nebo `./…`) je bind mount.

## Správa

- `docker volume ls` seznam
- `docker volume inspect data-db` podrobnosti
- `docker volume rm data-db` smaže **i data**

## Záloha

Databázi zálohuj jejím vlastním nástrojem, ne kopírováním souborů za běhu:

```bash nespoustet
docker exec db pg_dump -U postgres postgres > zaloha.sql
```

!![fill] Databáze s trvalými daty

Doplň přepínač, který připojí volume `pgdata` do složky `/var/lib/postgresql`.

? `-v jméno:cesta`

```reseni
-v pgdata:/var/lib/postgresql
```
```prijmi
/(-v|--volume)[ =]pgdata:\/var\/lib\/postgresql\/?/
/--mount[ =](type=volume,)?(source|src)=pgdata,(target|dst|destination)=\/var\/lib\/postgresql\/?/
```

!![fill] Jen pro čtení

Doplň přepínač, který složku `/home/eva/web` z počítače připojí do `/usr/share/nginx/html` jen pro čtení.

? Za cílovou cestu přidej `:ro`.

```reseni
-v /home/eva/web:/usr/share/nginx/html:ro
```
```prijmi
/(-v|--volume)[ =]\/home\/eva\/web\/?:\/usr\/share\/nginx\/html\/?:ro/
/--mount[ =]type=bind,(source|src)=\/home\/eva\/web,(target|dst|destination)=\/usr\/share\/nginx\/html,(readonly|ro)/
```

?? Kde skončí data databáze bez volume?
- Na Docker Hubu
* V kontejneru, a s jeho smazáním zmizí
- V domovské složce
= Některé obrazy vytvoří bezejmenný volume, ten se ale snadno ztratí.

?? Co je `-v ./src:/app/src`?
- Named volume
* Bind mount
- Kopie souborů
= Vlevo je cesta, ne jméno.

?? K čemu se hodí bind mount?
* K vývoji, změny kódu jsou v kontejneru hned
- K zálohám databáze
- Ke zmenšení image
= V produkci patří kód přímo do image.

=== docker-06-networking 13

Kontejner má vlastní síť. `localhost` uvnitř kontejneru je **on sám**, ne tvůj počítač ani vedlejší kontejner. Na tom se spálí skoro každý.

## Vlastní síť

Kontejnery ve stejné vlastní síti se najdou podle **jména**. Docker má uvnitř DNS server:

```bash nespoustet
docker network create aplikace

docker run -d --name db --network aplikace \
  -e POSTGRES_PASSWORD=tajne postgres:18-alpine

docker run --rm --network aplikace -e PGPASSWORD=tajne \
  postgres:18-alpine psql -h db -U postgres -c "SELECT 1"
```

Druhý kontejner se připojil na adresu `db`. Žádná IP adresa, žádné `-p`.

>! Ve výchozí síti hledání podle jména nefunguje. Vždy si vytvoř vlastní.

## Druhy sítí

- **bridge**: běžná oddělená síť, výchozí volba
- **host**: kontejner používá přímo síť počítače, `-p` nemá význam
- **none**: bez sítě, pro nedůvěryhodné programy

## Kdy je potřeba -p

`-p` otevírá kontejner **ven z Dockeru**: tvému prohlížeči nebo internetu. Mezi kontejnery v jedné síti ho nepotřebuješ. Databázi proto ven vůbec neotevírej.

Když přístup potřebuješ jen ty, omez ho na svůj počítač: `-p 127.0.0.1:5432:5432`. Bez adresy naslouchá na všech rozhraních a Docker na Linuxu obchází i firewall `ufw`.

## Z kontejneru na počítač

Na Windows a Macu použij adresu `host.docker.internal`. Na Linuxu přidej `--add-host=host.docker.internal:host-gateway`.

!![fill] Vytvoř síť

Napiš příkaz, který vytvoří síť `eshop`.

? `docker network …`

```reseni
docker network create eshop
```
```prijmi
/docker network create (--driver[ =]bridge |-d bridge )?eshop/
```

!![fill:text] Adresa databáze

Kontejnery `api` a `databaze` jsou ve stejné síti. PostgreSQL naslouchá na výchozím portu 5432, uživatel je `app`, heslo `x1` a databáze `shop`. Doplň adresu pro `api` ve tvaru `postgres://uživatel:heslo@adresa:port/databáze`.

? Adresa je jméno kontejneru, ne `localhost`.

```reseni
postgres://app:x1@databaze:5432/shop
```
```prijmi
/postgres(ql)?:\/\/app:x1@databaze(:5432)?\/shop/
```

?? Kam vede `localhost` uvnitř kontejneru?
- Na tvůj počítač
* Na tentýž kontejner
- Na databázi
= Jiný kontejner oslovíš jménem.

?? Potřebuje databáze `-p`, když ji používá jen jiný kontejner?
- Ano
* Ne, stačí společná síť
- Jen v produkci
= Neotevřený port nejde z internetu napadnout.

?? Co omezí `-p 127.0.0.1:5432:5432`?
* Port je dostupný jen z tvého počítače
- Rychlost spojení
- Počet připojení
= Bez adresy by byl dostupný z celé sítě.

=== docker-07-docker-compose-základy 13

Dlouhé příkazy `docker run` nahradí jeden soubor `compose.yaml`. Popíše všechny kontejnery projektu, sítě i úložiště. Starší název `docker-compose.yml` funguje taky.

```yaml
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://app:tajne@db:5432/app
  db:
    image: postgres:18-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: tajne
      POSTGRES_DB: app
    volumes:
      - data:/var/lib/postgresql

volumes:
  data:
```

- `services`: jednotlivé kontejnery
- `build: .` sestaví image z Dockerfile, `image:` použije hotový
- `volumes` dole deklaruje pojmenovaná úložiště

Compose vytvoří společnou síť sám. Služby se najdou podle jména: `web` se připojuje na `db`.

## Ovládání

- `docker compose up` spustí vše, `-d` na pozadí
- `docker compose up --build` předtím znovu sestaví
- `docker compose ps` stav
- `docker compose logs -f web` výpisy jedné služby
- `docker compose exec db psql -U app` příkaz v běžící službě
- `docker compose down` zastaví a smaže kontejnery i síť

>! `docker compose down -v` smaže **i volumes**, tedy databázi. Bez `-v` data zůstanou.

> V YAML rozhoduje odsazení. Používej dvě mezery, nikdy tabulátor. Porty piš do uvozovek.

Soubor zkontroluje `docker compose config`.

!![fill:yaml] Služba s nginx

Napiš službu `web` (včetně řádku `services:`) z image `nginx:1.29-alpine`, která port 8080 počítače vede na port 80.

? `services:`, pod ním `web:`, dál `image:` a `ports:` se seznamem.

```reseni
services:
  web:
    image: nginx:1.29-alpine
    ports:
      - "8080:80"
```
```prijmi
/services:\n+web:\n+image: ["']?nginx:1\.29-alpine["']?\n+ports:( ?\[ ?["']?8080:80["']? ?\]|\n+- ?["']?8080:80["']?)/
/services:\n+web:\n+ports:( ?\[ ?["']?8080:80["']? ?\]|\n+- ?["']?8080:80["']?)\n+image: ["']?nginx:1\.29-alpine["']?/
```

!![fill] Spusť projekt

Napiš příkaz, který spustí všechny služby na pozadí a předtím znovu sestaví image.

? `docker compose up` se dvěma přepínači.

```reseni
docker compose up -d --build
```
```prijmi
/docker[ -]compose up (-d --build|--build -d|--detach --build|--build --detach)/
```

?? Pod jakou adresou najde `web` službu `db`?
- `localhost`
* `db`
- `127.0.0.1`
= Compose vytvoří síť, ve které se služby hledají podle jména.

?? Co smaže `docker compose down`?
* Kontejnery a síť, data ve volumes zůstanou
- Vše včetně dat
- Jen image
= Data by smazal až přepínač `-v`.

?? Čím se liší `build` a `image`?
- Ničím
* `build` sestaví z Dockerfile, `image` použije hotový
- `image` je rychlejší verze
= Dají se i spojit, `image` pak určí jméno sestaveného obrazu.

=== docker-08-compose-pokročilé 14

## Pořadí startu

`depends_on` spustí službu až po jiné. Samotné ale čeká jen na **spuštění** kontejneru, ne na to, až databáze přijímá spojení. To vyřeší kontrola zdraví:

```yaml
services:
  web:
    build: .
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped
  db:
    image: postgres:18-alpine
    environment:
      POSTGRES_PASSWORD: ${DB_HESLO:?chybí DB_HESLO}
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      timeout: 3s
      retries: 10
```

## Proměnné

Dvě věci, které se pletou:

- soubor **`.env`** vedle `compose.yaml` doplňuje hodnoty `${…}` v samotném souboru
- **`env_file:`** a **`environment:`** nastavují proměnné **uvnitř kontejneru**

`${PORT:-3000}` dosadí výchozí hodnotu, `${DB_HESLO:?zpráva}` bez hodnoty skončí chybou. `environment` má přednost před `env_file`.

## Restart

- `no` nikdy (výchozí)
- `on-failure` jen po chybě
- `always` vždy
- `unless-stopped` vždy, dokud ho nezastavíš sám. Dobrá volba pro server.

## Profily

Pomocné služby spustíš jen na vyžádání:

```yaml
services:
  web:
    image: nginx:1.29-alpine
  adminer:
    image: adminer:5
    profiles: [nastroje]
```

`docker compose --profile nastroje up` spustí i správu databáze.

## Živý vývoj

`docker compose watch` sleduje soubory a změny přenáší do kontejneru. Pravidla jsou v sekci `develop.watch`.

>! Služba, která se dokola restartuje, má chybu. `restart` ji jen skryje. Přečti si `docker compose logs`.

!![fill:yaml] Počkej na databázi

Doplň sekci `depends_on` tak, aby služba počkala, až bude `db` zdravá.

? Pod `db:` patří `condition:` s hodnotou `service_healthy`.

```reseni
depends_on:
  db:
    condition: service_healthy
```

!![fill:yaml] Port s výchozí hodnotou

Doplň položku seznamu `ports`: port počítače se vezme z proměnné `PORT`, výchozí je 3000, a vede na port 3000 kontejneru.

? `${PROMĚNNÁ:-výchozí}`

```reseni
- "${PORT:-3000}:3000"
```
```prijmi
/- ?["']?\$\{PORT:?-3000\}:3000["']?/
```

?? Na co čeká `depends_on: [db]` bez podmínky?
- Na připravenou databázi
* Jen na spuštění kontejneru
- Na vytvoření tabulek
= Připravenost zjistí `healthcheck` a `service_healthy`.

?? K čemu slouží soubor `.env` vedle `compose.yaml`?
* Doplní hodnoty `${…}` v souboru
- Automaticky nastaví proměnné ve všech kontejnerech
- Uloží data databáze
= Do kontejneru je předá `environment` nebo `env_file`.

?? Které nastavení restartu se hodí na server?
- `no`
* `unless-stopped`
- `on-failure:0`
= Služba naběhne i po restartu počítače, ale respektuje ruční zastavení.

@ Produkce

=== docker-09-multi-stage-builds 14

Na sestavení potřebuješ překladač a vývojové balíčky. Na běh ne. Vícefázové sestavení použije velký image na práci a do malého přenese jen výsledek.

```dockerfile
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.29-alpine
COPY --from=build /app/dist /usr/share/nginx/html
```

Každé `FROM` začíná novou fázi. `COPY --from=build` vezme soubory z první fáze. Do výsledku se dostane jen poslední, tedy nginx a hotový web. Místo stovek megabajtů zbydou desítky.

## Program přeložený do jednoho souboru

```dockerfile
FROM golang:1.26-alpine AS build
WORKDIR /src
COPY . .
RUN CGO_ENABLED=0 go build -o /app .

FROM scratch
COPY --from=build /app /app
ENTRYPOINT ["/app"]
```

`scratch` je úplně prázdný základ. Výsledek má jen velikost programu.

## Vývoj a produkce v jednom souboru

```dockerfile
FROM node:24-alpine AS base
WORKDIR /app
COPY package.json package-lock.json ./

FROM base AS dev
RUN npm ci
CMD ["npm", "run", "dev"]

FROM base AS prod
RUN npm ci --omit=dev
COPY . .
CMD ["node", "server.js"]
```

`docker build --target dev .` sestaví jen vybranou fázi. V Compose totéž zařídí `build.target`.

> Menší image se rychleji stahuje a má méně programů, ve kterých může být bezpečnostní chyba.

!![fill:dockerfile] Přenes výsledek

Fáze se jmenuje `sestaveni` a hotový web je v `/app/dist`. Napiš řádek, který ho zkopíruje do `/usr/share/nginx/html`.

? `COPY --from=…`

```reseni
COPY --from=sestaveni /app/dist /usr/share/nginx/html
```
```prijmi
/COPY --from=sestaveni \/app\/dist\/? \/usr\/share\/nginx\/html\/?/
```

!![fill] Jen vývojová fáze

Sestav z aktuální složky jen fázi `dev` a výsledek pojmenuj `app:dev`.

? Fázi vybírá `--target`.

```reseni
docker build --target dev -t app:dev .
```
```prijmi
/docker (buildx |image )?build (--target[ =]dev (-t|--tag)[ =]app:dev|(-t|--tag)[ =]app:dev --target[ =]dev) \.\/?/
```

?? Co je ve výsledném image?
- Všechny fáze
* Jen poslední fáze a co do ní zkopíruješ
- Jen první fáze
= Překladače a vývojové balíčky zůstanou mimo.

?? Co je `scratch`?
* Prázdný základ bez systému
- Poznámkový blok
- Zmenšené Ubuntu
= Hodí se pro programy, které nic dalšího nepotřebují.

?? Výhoda menšího image kromě rychlosti?
- Má víc paměti
* Méně programů, ve kterých může být díra
- Nepotřebuje síť
= Říká se tomu menší plocha pro útok.

=== docker-10-environmenty 12

Stejný image má projít vývojem, testováním (staging) i produkcí. Mění se jen **nastavení**, a to zvenčí. Jinak testuješ něco jiného, než nasadíš.

## Proměnné prostředí

```bash nespoustet
docker run -e NODE_ENV=production -e PORT=8080 moje-app
docker run --env-file .env.prod moje-app
```

V Dockerfile existují dvě různé věci:

- `ENV` platí při sestavení **i za běhu**, je to výchozí hodnota
- `ARG` platí jen při sestavení: `docker build --build-arg VERZE=1.2 .`

```dockerfile
FROM alpine:3.22
ARG VERZE=dev
ENV APP_VERZE=$VERZE PORT=3000
CMD ["sh", "-c", "echo Verze $APP_VERZE na portu $PORT"]
```

>! Ani `ENV`, ani `ARG` nejsou pro hesla. Obojí jde z hotového image přečíst.

## Více souborů Compose

Společný základ a odlišnosti zvlášť:

```yaml
# compose.yaml
services:
  web:
    image: moje-app:1.0
```

```yaml
# compose.prod.yaml
services:
  web:
    restart: unless-stopped
    ports: ["80:3000"]
```

```bash nespoustet
docker compose -f compose.yaml -f compose.prod.yaml up -d
```

Pozdější soubor doplní a přepíše předchozí. Soubor `compose.override.yaml` se načte sám, patří do něj nastavení pro vývoj.

## Co se obvykle liší

- **vývoj**: bind mount s kódem, podrobné výpisy, testovací databáze
- **staging**: jako produkce, ale s vymyšlenými daty
- **produkce**: hotový image, restart, žádné ladicí nástroje

> `docker compose config` ukáže výsledek po spojení souborů.

!![fill:dockerfile] Verze při sestavení

Napiš dva řádky: argument sestavení `VERZE` s výchozí hodnotou `dev` a proměnnou `APP_VERZE`, která ji převezme.

? První řádek `ARG`, druhý `ENV APP_VERZE=$VERZE`.

```reseni
ARG VERZE=dev
ENV APP_VERZE=$VERZE
```
```prijmi
/ARG VERZE=["']?dev["']?\n+ENV APP_VERZE=["']?(\$VERZE|\$\{VERZE\})["']?/
```

!![fill] Produkční spuštění

Spusť na pozadí Compose se soubory `compose.yaml` a `compose.prod.yaml`, v tomto pořadí.

? Každý soubor má vlastní `-f` a stojí před `up`.

```reseni
docker compose -f compose.yaml -f compose.prod.yaml up -d
```
```prijmi
/docker[ -]compose (-f|--file)[ =]compose\.yaml (-f|--file)[ =]compose\.prod\.yaml up (-d|--detach)/
```

?? Proč používat ve všech prostředích stejný image?
- Kvůli místu na disku
* Nasadíš přesně to, co jsi otestoval
- Docker víc neumí
= Liší se jen nastavení zvenčí.

?? Kdy platí `ARG`?
* Jen při sestavování
- Jen za běhu
- Vždy
= Za běhu platí `ENV`.

?? Který soubor Compose načte automaticky navíc?
- `compose.prod.yaml`
* `compose.override.yaml`
- `.dockerignore`
= Pokud ale použiješ `-f`, vyjmenuj všechny soubory sám.

=== docker-11-health-checks 12

Kontejner může běžet, a přesto nefungovat: program se zasekl nebo nemá databázi. Docker vidí jen to, že proces žije. **Healthcheck** ho pravidelně zkouší.

```dockerfile
FROM nginx:1.29-alpine
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1
```

- `interval` jak často
- `timeout` jak dlouho čekat na odpověď
- `start-period` doba na rozběh, neúspěchy se v ní nepočítají
- `retries` po kolika chybách je kontejner nemocný

Příkaz vrátí 0 (zdravý) nebo 1 (nemocný). Stav je vidět v `docker ps`: `healthy`, `unhealthy` nebo `starting`.

>! Příkaz běží **uvnitř** kontejneru. Nástroj jako `curl` v malých obrazech často chybí. Alpine má `wget`, v Node.js použij krátký skript.

>! Samotný Docker nemocný kontejner nerestartuje, jen ho označí. Reaguje na to až `depends_on`, Swarm nebo jiný nástroj.

## Adresa pro kontrolu

Aplikace pro to obvykle má cestu `/health`:

```javascript nespoustet
app.get("/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ stav: "ok" });
  } catch {
    res.status(503).json({ stav: "chyba" });
  }
});
```

## Liveness a readiness

Kubernetes rozlišuje dvě otázky:

- **liveness**: žije program? Když ne, restartuj ho.
- **readiness**: může přijímat požadavky? Když ne, zatím mu žádné neposílej.

Výpadek databáze patří do readiness. Kdyby byl v liveness, restartovaly by se zbytečně všechny kontejnery a problém by to jen zhoršilo.

!![fill:dockerfile] Kontrola každou minutu

Napiš na jeden řádek `HEALTHCHECK` s intervalem 60 sekund, který spustí `wget -q --spider http://127.0.0.1:3000/health`.

? `HEALTHCHECK --interval=60s CMD …`

```reseni
HEALTHCHECK --interval=60s CMD wget -q --spider http://127.0.0.1:3000/health
```
```prijmi
/HEALTHCHECK --interval=(60s|1m) CMD wget -q --spider http:\/\/(127\.0\.0\.1|localhost):3000\/health( \|\| exit 1)?/
```

!![fill:yaml] Zdraví v Compose

Napiš sekci `healthcheck` s testem `["CMD", "redis-cli", "ping"]` a intervalem 10 sekund.

? Pod `healthcheck:` patří `test:` a `interval:`.

```reseni
healthcheck:
  test: ["CMD", "redis-cli", "ping"]
  interval: 10s
```
```prijmi
/healthcheck:\n+test: ?\[ ?["']CMD["'], ?["']redis-cli["'], ?["']ping["'] ?\]\n+interval: 10s/
/healthcheck:\n+interval: 10s\n+test: ?\[ ?["']CMD["'], ?["']redis-cli["'], ?["']ping["'] ?\]/
```

?? Co znamená stav `unhealthy`?
- Kontejner je smazaný
* Kontejner běží, ale kontrola opakovaně selhala
- Image je poškozený
= Proces žije, jen neodpovídá správně.

?? Kde se kontrolní příkaz spouští?
* Uvnitř kontejneru
- Na počítači
- Na Docker Hubu
= Nástroj, který používá, proto musí být v image.

?? Kam patří výpadek databáze?
- Do liveness
* Do readiness
- Nikam
= Restart aplikace nefunkční databázi neopraví.

=== docker-12-registry 12

**Registr** je sklad obrazů. Docker Hub je výchozí, GitHub má `ghcr.io` a firmy mívají vlastní.

## Celé jméno

`ghcr.io/eva/web:1.2.0` čti jako **registr / vlastník / název : tag**. Bez registru se použije Docker Hub, `nginx` je zkratka za `docker.io/library/nginx:latest`.

## Nahrání

```bash nespoustet
docker login
docker build -t web .
docker tag web eva/web:1.2.0
docker push eva/web:1.2.0
```

`docker tag` nic nekopíruje, jen přidá další jméno. Na serveru pak stačí `docker pull eva/web:1.2.0`.

>! Obrazy na Docker Hubu jsou výchozím nastavením veřejné. Než něco nahraješ, ověř, že v image nejsou hesla ani `.env`.

Místo hesla používej **access token** s omezenými právy. Zadává se přes vstup, aby nezůstal v historii:

```bash nespoustet
echo "$TOKEN" | docker login ghcr.io -u eva --password-stdin
```

## Jak značit verze

- `1.2.0` přesná verze, nikdy ji nepřepisuj
- `1.2`, `1` se posouvají s opravami
- otisk commitu, například `sha-a1b2c3d`, dohledáš podle něj přesný kód

Úplně neměnný odkaz je **digest**: `nginx@sha256:…`.

## Různé procesory

Nové Macy a část serverů mají procesor ARM, jiné x86. Image pro oba:

```bash nespoustet
docker buildx build --platform linux/amd64,linux/arm64 -t eva/web:1.2.0 --push .
```

Bez toho uvidíš na jiném procesoru chybu `exec format error`.

## Vlastní registr

```bash nespoustet
docker run -d -p 127.0.0.1:5000:5000 --name registr registry:3
docker tag web localhost:5000/web:1.0
docker push localhost:5000/web:1.0
```

!![fill] Připrav k nahrání

Místní image `blog` pojmenuj pro registr `ghcr.io`, vlastníka `eva` a verzi `2.1.0`.

? `docker tag staré nové`

```reseni
docker tag blog ghcr.io/eva/blog:2.1.0
```
```prijmi
/docker (image )?tag blog(:latest)? ghcr\.io\/eva\/blog:2\.1\.0/
```

!![fill] Nahraj

Nahraj image `eva/blog:2.1.0` na Docker Hub.

? Opak `docker pull`.

```reseni
docker push eva/blog:2.1.0
```
```prijmi
/docker (image )?push (docker\.io\/)?eva\/blog:2\.1\.0/
```

?? Odkud se stáhne `nginx:1.29-alpine`?
* Z Docker Hubu
- Z GitHubu
- Z webu nginx.org
= Bez uvedeného registru platí `docker.io`.

?? Co udělá `docker tag`?
- Zkopíruje image
* Přidá existujícímu image další jméno
- Nahraje image
= Obě jména ukazují na tytéž vrstvy.

?? Co značí `exec format error`?
- Chybu v kódu
* Image je pro jiný typ procesoru
- Plný disk
= Pomůže sestavení s `--platform`.

=== docker-13-bezpečnost 13

Kontejner není neprůstřelná zeď. Sdílí jádro s počítačem, a proto omez, co smí.

## Ne jako root

Program v kontejneru běží normálně jako **root**. Přepni ho:

```dockerfile
FROM node:24-alpine
WORKDIR /app
COPY --chown=node:node . .
USER node
CMD ["node", "server.js"]
```

Image `node` uživatele `node` už má. Jinde ho vytvoř: `RUN adduser -D app` (Alpine) nebo `RUN useradd -m app` (Debian). `USER` patří až za instalaci balíčků.

## Tajné údaje

>! Heslo nepatří do Dockerfile, `ENV`, `ARG` ani do zkopírovaného souboru. Kdo má image, přečte ho.

Při sestavení ho předej dočasně, ve vrstvě nezůstane:

```dockerfile
FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci
```

```bash nespoustet
docker build --secret id=npmrc,src=$HOME/.npmrc .
```

Za běhu v Compose:

```yaml
services:
  db:
    image: postgres:18-alpine
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/heslo
    secrets: [heslo]

secrets:
  heslo:
    file: ./heslo.txt
```

## Omezení za běhu

```bash nespoustet
docker run --read-only --tmpfs /tmp --cap-drop ALL \
  --security-opt no-new-privileges --memory 512m --cpus 1 moje-app
```

Souborový systém jen pro čtení, žádná zvláštní oprávnění, omezená paměť a procesor.

## Čemu se vyhnout

- `--privileged` vypne většinu ochrany
- připojení `/var/run/docker.sock` dá kontejneru vládu nad celým počítačem

## Hledání známých chyb

`docker scout cves moje-app` nebo nástroj Trivy (`trivy image moje-app`) porovná obsah s databází zranitelností. Nejvíc pomůže pravidelně aktualizovat základní image.

!![fill:dockerfile] Bez roota

Napiš dva řádky pro Alpine: vytvoř uživatele `app` příkazem `adduser -D app` a přepni na něj.

? První řádek `RUN …`, druhý `USER …`.

```reseni
RUN adduser -D app
USER app
```

!![fill] Omez paměť

Spusť `moje-app` s nejvýš 256 MB paměti a souborovým systémem jen pro čtení. Přepínače v pořadí `--memory`, `--read-only`.

? Hodnota se píše jako `256m`.

```reseni
docker run --memory 256m --read-only moje-app
```
```prijmi
/docker (container )?run (--rm )?((--memory|-m)[ =]256(m|mb|M|MB) --read-only|--read-only (--memory|-m)[ =]256(m|mb|M|MB)) moje-app/
```

?? Pod jakým uživatelem běží program bez instrukce `USER`?
* Obvykle root
- Pod tvým účtem
- Nobody
= Některé obrazy mají vlastního uživatele nastaveného, většina ne.

?? Proč nedávat heslo do `ENV`?
- Zpomalí start
* Přečte ho každý, kdo má image
- Smí mít jen 8 znaků
= Ukáže ho i obyčejné `docker inspect`.

?? Proč je nebezpečné připojit `docker.sock`?
- Zabírá port
* Kontejner tak ovládne celý počítač
- Zpomalí síť
= Může si spustit další kontejner s přístupem k celému disku.

=== docker-14-debugging 13

Kontejner nefunguje. Postupuj od nejjednoduššího:

1. **Běží?** `docker ps -a` ukáže stav a kód ukončení.
2. **Co říká?** `docker logs web`
3. **Jak je nastavený?** `docker inspect web`
4. **Podívej se dovnitř:** `docker exec -it web sh`

## Výpisy

```bash nespoustet
docker logs --tail 50 -f web
docker logs --since 10m web
```

Docker sbírá jen to, co program píše na výstup. Logy proto nezapisuj do souboru v kontejneru.

## Dovnitř

`docker exec` spustí další příkaz v běžícím kontejneru:

```bash nespoustet
docker exec -it web sh
docker exec web ls -la /app
docker exec web env
```

Malé obrazy nemají `bash`, použij `sh`. `docker attach` tě naopak připojí k **hlavnímu** programu a Ctrl+C ho vypne, takže raději `exec`.

Kontejner hned spadne? Spusť ho se shellem místo programu: `docker run -it --rm --entrypoint sh moje-app`.

## Kódy ukončení

- `0` program doběhl, možná neměl co dělat
- `1` chyba programu, čti logy
- `125` špatně zapsaný `docker run`
- `127` příkaz nenalezen, zkontroluj `CMD`
- `137` násilné ukončení, často došla paměť

## Přesný údaj

```bash nespoustet
docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' web
docker inspect -f '{{json .Mounts}}' web
docker stats
```

`docker stats` ukazuje živě paměť a procesor, `docker cp web:/app/log.txt .` zkopíruje soubor ven.

## Nejčastější příčiny

- program naslouchá na `127.0.0.1` místo `0.0.0.0`, zvenku se k němu nedostaneš
- `localhost` místo jména služby
- port je obsazený: `port is already allocated`
- zapomenuté `--build`, běží starý image

!![fill] Shell v kontejneru

Otevři interaktivní shell `sh` v běžícím kontejneru `api`.

? `docker exec` s přepínači pro terminál.

```reseni
docker exec -it api sh
```
```prijmi
/docker (container )?exec (-it|-ti|-i -t|-t -i) api (\/bin\/)?sh/
```

!![fill] Posledních sto řádků

Vypiš posledních 100 řádků výpisu kontejneru `api`.

? `--tail` nebo `-n`

```reseni
docker logs --tail 100 api
```
```prijmi
/docker (container )?logs (--tail[ =]|-n ?)100 api/
```

?? Kontejner skončil s kódem 137. Co je pravděpodobné?
- Chybí image
* Došla mu paměť a systém ho ukončil
- Vše je v pořádku
= Potvrdí to `State.OOMKilled` v `docker inspect`.

?? Proč raději `exec` než `attach`?
* `attach` tě připojí k hlavnímu programu a Ctrl+C ho vypne
- `exec` je novější
- `attach` neumí výstup
= `exec` spustí samostatný proces vedle něj.

?? Program v kontejneru běží, ale zvenku neodpovídá, i když máš `-p`. Proč?
- Chybí volume
* Nejspíš naslouchá jen na `127.0.0.1`
- Image je moc malý
= Nastav adresu `0.0.0.0`.

@ Závěrečný projekt

=== docker-15-malý-projekt 60

Nasadíš celou aplikaci: webový server, API a databázi.

```text
prohlížeč → web (nginx, port 80) → api (Node.js, 3000) → db (PostgreSQL)
```

Ven vede jen `web`. API a databáze jsou dostupné pouze uvnitř.

## Složky

```text
projekt/
├── compose.yaml
├── .env
├── api/      Dockerfile, server.js, package.json
└── web/      nginx.conf, index.html
```

## API

```dockerfile
FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server.js ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=3s CMD wget -q --spider http://127.0.0.1:3000/health || exit 1
CMD ["node", "server.js"]
```

## Webový server

Nginx posílá soubory a cesty začínající `/api/` předá službě `api`:

```text
server {
  listen 80;
  root /usr/share/nginx/html;

  location /api/ {
    proxy_pass http://api:3000/;
    proxy_set_header Host $host;
  }
}
```

Lomítko na konci `proxy_pass` odřízne `/api`: požadavek `/api/ukoly` dorazí jako `/ukoly`.

## Vše dohromady

```yaml
services:
  web:
    image: nginx:1.29-alpine
    ports: ["${PORT:-8080}:80"]
    volumes:
      - ./web/nginx.conf:/etc/nginx/conf.d/default.conf:ro
      - ./web/index.html:/usr/share/nginx/html/index.html:ro
    depends_on:
      api:
        condition: service_healthy
    restart: unless-stopped

  api:
    build: ./api
    environment:
      DATABASE_URL: postgres://app:${DB_HESLO}@db:5432/app
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  db:
    image: postgres:18-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_DB: app
      POSTGRES_PASSWORD: ${DB_HESLO:?nastav DB_HESLO v .env}
    volumes:
      - data:/var/lib/postgresql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      retries: 10
    restart: unless-stopped

volumes:
  data:
```

## Nasazení na server

1. `git clone` projektu na server s Dockerem
2. vytvoř `.env` s dlouhým náhodným heslem (`openssl rand -hex 24`)
3. `docker compose up -d --build`
4. `docker compose ps`, vše má být `healthy`

Aktualizace: `git pull && docker compose up -d --build`. Před web ještě patří HTTPS, nejjednodušeji ho zařídí Caddy.

>! Nastav zálohu databáze dřív, než přijdou první uživatelé. A zkus si ji i obnovit.

!![fill:text] Předání požadavků

Nginx má předat cesty `/api/` službě `backend` na portu 4000 a `/api` přitom odříznout. Napiš řádek `proxy_pass`.

? Adresa je jméno služby. Na lomítku na konci záleží, řádek končí středníkem.

```reseni
proxy_pass http://backend:4000/;
```

!![fill] Záloha databáze

Napiš příkaz, který v běžící službě `db` spustí `pg_dump -U app app` a výsledek uloží do `zaloha.sql`. Terminál vypni přepínačem `-T`.

? `docker compose exec -T služba příkaz > soubor`

```reseni
docker compose exec -T db pg_dump -U app app > zaloha.sql
```
```prijmi
/docker[ -]compose exec -T db pg_dump -U app (-d )?app > ?(\.\/)?zaloha\.sql/
```

?? Proč má port ven jen služba `web`?
* API a databáze nejsou z internetu dostupné přímo
- Docker víc portů neumí
- Kvůli rychlosti
= Méně otevřených míst znamená méně možností útoku.

?? Co se stane bez `DB_HESLO` v `.env`?
- Databáze poběží bez hesla
* Compose skončí chybou se zprávou
- Použije se heslo `app`
= Postará se o to zápis `${DB_HESLO:?…}`.

?? Kde přežijí data při `docker compose up -d --build`?
- V image
* Ve volume `data`
- V souboru `.env`
= Kontejnery se vymění, volume zůstane.
