# Plán: nástroje pro učitele v AI gramotnosti

Stav k 2026-11-09. Funkce, které ročníková práce („Vývoj edukační webové platformy pro rozvoj AI gramotnosti“) slibuje v úvodu jako dílčí cíl, ale v aplikaci zatím nejsou. Odevzdání práce: **16. 4. 2027**, do té doby musí fungovat.

## Co už funguje

- Ranky student / učitel / správce školy / admin (migrace 025 a 029, obě na produkci).
- **VeVit Edu pro školy** jako samostatná část `/edu/school` (2026-11-09):
  - VeVit admin zakládá školu (kód školy) a určuje správce školy (podle e-mailu účtu).
  - Správce: kmenové třídy (7.A), učitelé, přidělení učitelů ke kmenovým třídám, přesun žáka do jiné třídy, odebrání ze školy, nový kód.
  - Žák zadá kód **školy**, jméno, příjmení a vybere kmenovou třídu. Tlačítko na hlavní stránce Edu se pak změní na „Vstoupit do třídy“.
  - Učitel vidí jen žáky kmenových tříd, které mu přidělil správce; zakládá si vlastní třídy, žáka odebere jen ze své třídy.
  - Menu učitele: Přehled, Obsah a metodika, Moje třídy, Průběh žáků, Tvorba, Komunita, Ze sešitu přes AI.
  - Žák vidí jen lekce odemčené nebo zadané učitelem.
- Odemykání a zamykání lekcí třídě (po jedné i celý level).
- Úpravy obsahu adminem s historií verzí.

## Co musí vzniknout

| # | Funkce | Co to znamená | Poznámky / rizika |
|---|---|---|---|
| U1 ✅ | **Zadávání lekcí** | Učitel zadá třídě lekci jako úkol (termín, poznámka). Žák vidí seznam zadaných úkolů. | Liší se od odemknutí: odemknutá lekce je jen přístupná, zadaná je povinná s termínem. |
| U2 ✅ | **Vlastní cvičení** | Učitel vytvoří cvičení (kvíz, třídění karet, semafor) v editoru a zadá ho třídě. | Využít `validatePupilLayer` a existující komponenty. Na 1. stupni žádné AI cvičení (R1). |
| U3 ✅ | **Cvičení z komunity** | Učitelé sdílí svá cvičení do společné knihovny, ostatní je mohou zadat své třídě. | Potřeba moderace / schválení (R7), nahlášení, licence sdíleného obsahu. |
| U4 ✅ | **Cvičení z pracovního sešitu přes AI** | Učitel nahraje fotku nebo PDF úlohy, AI z ní vytvoří online cvičení, učitel ho zkontroluje a upraví. | Autorská práva vydavatelů sešitů; nahraný soubor neukládat déle, než je nutné; výstup AI vždy jako návrh ke kontrole; kontrola osobních údajů (R2). |
| U5 ✅ | **Vlastní teorie** | Učitel napíše vlastní teorii (bloky textu, ilustrace) a připojí ji ke kurzu nebo lekci. | Stejná validace jako `validateTheory`. |
| U6 ✅ | **Vlastní kurzy** | Učitel složí celý kurz: moduly, teorie, lekce, cvičení (vlastní, komunitní i z AIFB). | Tvar jako `aifb-kurz.json` / `validateCourse`. |
| U7 ✅ | **Průběh žáků** | Učitel vidí, kdo které lekce a úkoly splnil, XP, kdy naposledy. | Průběh je teď jen v `localStorage` žáka → musí se ukládat na server u žáků ve třídě. Osobní údaje dětí: GDPR, souhlas zákonných zástupců u žáků pod 15 let, pověřenec školy. Žádná analytika třetích stran (R3). |
| U8 ✅ | **Kontrola splnění úkolu** | U zadaného úkolu přehled: splnil / nesplnil / po termínu, odpovědi ve cvičení. | Navazuje na U1 a U7. |
| U9 ✅ | **Reset průběhu žáka** | Učitel vynuluje žákovi průběh lekce, úkolu nebo celé třídy. | Jen v rámci své třídy; potvrzovací dialog. |

## Obsah, který v lekcích chybí

AI gramotnost = gramotnost **lidí** v používání AI. Úvod práce slibuje tato témata, v obsahu (`src/content/aifb/*.json`) zatím nejsou:

| # | Téma | Stav |
|---|---|---|
| O1 ✅ | **MCP** (Model Context Protocol): co to je, k čemu slouží | v obsahu 0× |
| O2 ✅ | **Přehled trhu AI**: hlavní firmy (OpenAI, Google, Anthropic, Meta, Mistral, DeepSeek…), jejich modely, který nástroj na jaký úkol | Anthropic 0×, Gemini jen okrajově |
| O3 ✅ | **Jak zůstat v obraze**: llm-stats.com, žebříčky a srovnání modelů, oficiální blogy a changelogy | llm-stats 0×, žebříčky 0× |
| O4 ✅ | **Formáty .md a .json**: ověřit, že jsou vysvětlené i v online kurzu a pro 2. stupeň srozumitelně | částečně (prompting / datové struktury) |
| O5 ✅ | **Autonomní agenti**: co je agent, jak sám plánuje a provádí kroky, kde je jeho hranice a rizika | „agent“ je v kurzu (modul 6) a v levelech 2. st. / SŠ, pojem „autonomní“ 0× – ověřit, že je to vysvětlené jako samostatné téma |
| O6 ✅ | **Kdy AI nepoužívat**: na výpočty, převody souborů, hromadné úpravy apod. stačí jednoduchý program nebo skript, je spolehlivější, rychlejší a levnější | samostatné téma chybí (jen náznaky) |

Hotovo 2026-11-10 (přestavba osnovy 2. stupně a SŠ na praktickou, `docs/aifb/prehled/03-obsah.md`): O1 MCP a O5 agenti v levelu 6 (teorie `svet-ai`, lekce „Jak se programy domlouvají“ / „API a MCP bez programování“, „Chatbot, nebo agent?“ / „Agenti: co jim svěřit“), O2 firmy a modely a O3 llm-stats.com a žebříčky tamtéž, O6 „kdy AI nepoužít“ jako celý level 4 (teorie `nastroje`). Nově i level 3 „O čem s AI mluvit“ (osobní údaje, těžká témata) a level 5 „Poznej AI“ (obrázky, texty, e-maily, weby). O4: `.md` a `.json` jsou v levelu 2 pro oba stupně; online kurz a 1. stupeň zbývá.

Hotovo 2026-11-10 (1. stupeň a cvičení): čtyři nové lekce 1. stupně (A5 Kamarád, nebo stroj?, B4 Kdy počítač nepotřebujeme, C2 Co hostovi neříkáme, D3 Člověk, nebo AI?), interaktivní cvičení ke všem 20 lekcím a 4 teoriím 1. stupně (`pupil-pilots.json`, stav návrh) a herní podoba komponent QuizCard, CardSort a TrafficLightCards (mise, dlaždice, hvězdičky). Poté přibylo šest nových typů cvičení (PromptBuilder, TextDetective, NextWord, ScaleLine, ChatSim, PairMatch) a interaktivní cvičení ke všem lekcím levelů 1–6 na 2. stupni a SŠ (celkem 84 cvičení, stav návrh). Nakonec online kurz (pátá lekce v každém modulu: kdy AI nepotřebuješ, Markdown a JSON, podezřelá zpráva, o čem s AI mluvit, druhy AI, svět AI; cvičení u všech 30 lekcí; O4 hotovo), cvičení pro rozšiřující levely 7–10 a schválení cvičení (118 ve stavu `reviewed`; návrhem zůstávají 4 cvičení s AI a 2 citlivé rozhovory).

Hotovo 2026-11-09 (portál `/edu/school`, migrace 029): U1 zadání s termínem a poznámkou, U7 průběh žáka ve škole se ukládá na server (`edu_lesson_progress`), U8 přehled splněno / po termínu u každého úkolu a tabulka žák × lekce, U9 reset průběhu žáka v detailu třídy. U2–U6 mají v menu učitele stránku s popisem, funkce zatím chybí.

Hotovo 2026-12-09 (migrace 032, tabulka `edu_teacher_items`): U2 editor cvičení (kvíz, třídění karet, semafor) s živým náhledem, U5 vlastní teorie (oddíly s nadpisem a textem; odrážky, tučné písmo, kurzíva), U6 vlastní kurzy z modulů (lekce AIFB téhož stupně + vlastní cvičení a teorie), zadání celého kurzu třídě jedním tlačítkem. Vlastní cvičení a teorie jsou v detailu třídy jako level „Vlastní obsah“ (odemknutí, zadání, průběh jako u ostatních lekcí; id lekce `t-<uuid>`). U3 komunita: sdílení pod CC BY 4.0 se souhlasem autora, schválení správcem VeVit (R7, po úpravě znovu), převzetí kopie, nahlášení, stažení správcem; převzatý obsah a kurzy sdílet nejde. U4 ze sešitu: fotka (JPEG/PNG/WebP, zmenšená v prohlížeči, neukládá se), PDF (vybraná strana se vykreslí v prohlížeči vendorovaným pdf.js a pošle jako obrázek) nebo text úlohy → návrh od AI → stejný editor; limit 20 převodů za hodinu na učitele; bez `AIFB_AI_API_KEY` stránka oznámí, že převod není dostupný.

Zatím ne: ilustrace v teorii (potřebuje úložiště obrázků a jejich kontrolu), komunitní kurzy (sdílí se jen cvičení a teorie).

Doplněno 2026-12-09 (materiály a teorie, návrh k revizi vlastníkem): materiály k tisku má všech 80 cvičení základní osnovy; materiály lze připojit i k teorii a každá teorie levelů 1–6 (2. stupeň, SŠ) má opakovací test s klíčem; 12 opakovacích kvízů k teoriím (`pupil-pilots.json`, stav draft); teorie levelů 3–6 rozšířena (nastavení soukromí, AI společníci, skrytá cena AI, značení obsahu, deepfake o mně, AI Act pro 2. stupeň); průvodce 2. stupně a SŠ má dopis rodičům, časté otázky a zařazení do ŠVP. Podklad do práce: `~/Documents/ročníková práce/nastroje/podklad-testy-a-teorie-2026-12-09.md`.

Doplněno 2026-12-09 večer (rozšiřující levely 7–10, návrh k revizi vlastníkem): levely 7–10 mají české názvy (Automatizace a API; Model ve vlastním skriptu; Vlastní aplikace s AI; Architektura AI systémů), k teorii opakovací otázky, kvíz (draft) a test k tisku; materiály k tisku mají všechna cvičení 7–10 na 2. stupni i SŠ. Materiály umí nový typ „kód“ (kostry skriptů v Pythonu). Všech 144 lekcí má teď materiály k tisku i interaktivní vrstvu (98 schváleno, 46 draft). Podklad do práce: `~/Documents/ročníková práce/nastroje/podklad-levely-7-10-2026-12-09.md`.

## Doporučené pořadí

1. ~~Migrace 025 a 029 na produkci.~~
2. ~~U7 serverový průběh.~~
3. ~~U1 zadávání lekcí → U8 kontrola splnění → U9 reset.~~
4. ~~U2 vlastní cvičení → U5 vlastní teorie → U6 vlastní kurzy.~~
5. ~~U3 komunita (potřebuje U2 a moderaci).~~
6. ~~U4 AI z pracovních sešitů (potřebuje U2 a klíč k modelu).~~

## Po dokončení každé funkce

Aktualizovat Word ročníkové práce (viz `CLAUDE.md`, oddíl Ročníková práce) a tuto tabulku.
