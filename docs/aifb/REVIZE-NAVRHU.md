# Revize návrhů AIFB (stav k 9. 12. 2026)

Interaktivní vrstvy ve stavu `draft` vidí jen admin a lokální náhled (`npm run dev`). Žákům na produkci se ukážou až po schválení.

**Jak schválit:** otevři odkaz „upravit“ (potřebuješ roli admin) a přepni **Stav** na `reviewed`. Úprava se uloží do databáze a projeví se do pár vteřin. Druhá možnost: změnit `"status": "draft"` na `"reviewed"` přímo v `src/content/aifb/pupil-pilots.json` a nasadit.

Celkem 46 návrhů. Odkazy vedou na lokální server; na produkci nahraď `http://localhost:3000` doménou webu.

## 1. Citlivá témata: projít se školním psychologem (2)

Simulace chatu, ve kterém se spolužák svěří s myšlenkami na smrt. Čísla v textu jsem zkontroloval: Linka bezpečí **116 111** (děti a studenti do 26 let), Linka první psychické pomoci **116 123**, záchranná služba **155**, tísňová linka **112**. Projít s psychologem hlavně tón odpovědí a to, jestli cvičení nemůže někomu ublížit.

| OK | Lekce | Název | Komponenta | Odkazy |
|---|---|---|---|---|
| [ ] | `zs2-level-3-cv4` | O čem s AI mluvit – Když mě něco trápí | ChatSim | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-3/cv4) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-3-cv4) |
| [ ] | `ss-level-3-cv4` | O čem s AI mluvit – Těžká témata: kde AI pomůže a kde ne | ChatSim | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-3/cv4) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-3-cv4) |

## 2. Fakta v ukázce: ověřit (2)

Uložená ukázka o Karlu IV. má záměrně dvě chyby (rok 1857 místo 1357, vymyšlená kronika), žáci je mají najít. Ověřit, že jiné chyby v textu nejsou.

| OK | Lekce | Název | Komponenta | Odkazy |
|---|---|---|---|---|
| [ ] | `zs2-level-1-cv2` | Co je AI a jak funguje – Detektiv halucinací | AiSandbox | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-1/cv2) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-1-cv2) |
| [ ] | `ss-level-1-cv2` | Co je AI a jak funguje – Detektiv halucinací | AiSandbox | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-1/cv2) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-1-cv2) |

## 3. Cvičení s živým modelem: vyzkoušet s klíčem (22)

Podmínky zadání prošly automatickou kontrolou: každý příklad z nápovědy podmínku splní a prázdné zadání nesplní žádnou kladnou podmínku. Odpovědi modelu bez `AIFB_AI_API_KEY` vyzkoušet nejde, aplikace pak ukazuje uloženou ukázku. Po nastavení klíče každé cvičení jednou projít.

| OK | Lekce | Název | Komponenta | Odkazy |
|---|---|---|---|---|
| [ ] | `zs2-level-1-cv1` | Co je AI a jak funguje – První konverzace s AI | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-1/cv1) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-1-cv1) |
| [ ] | `zs2-level-2-cv1` | Jak s AI mluvit – Záchranář promptů | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-2/cv1) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-2-cv1) |
| [ ] | `zs2-level-2-cv2` | Jak s AI mluvit – Ukázkové příklady v praxi | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-2/cv2) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-2-cv2) |
| [ ] | `zs2-level-2-cv4` | Jak s AI mluvit – Správná podoba odpovědi | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-2/cv4) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-2-cv4) |
| [ ] | `zs2-level-3-cv2` | O čem s AI mluvit – Přepiš to bezpečně | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-3/cv2) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-3-cv2) |
| [ ] | `zs2-level-4-cv4` | Jaký nástroj na co – AI jako pomocník na učení | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-4/cv4) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-4-cv4) |
| [ ] | `zs2-level-5-cv5` | Poznej AI a používej ji poctivě – Pomáhá, nebo dělá za mě? | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-5/cv5) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-5-cv5) |
| [ ] | `zs2-level-6-cv5` | Svět AI – Můj průvodce AI | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-6/cv5) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-6-cv5) |
| [ ] | `zs2-level-7-cv4` | Automatizace a API – Zpracování JSON odpovědí | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-7/cv4) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-7-cv4) |
| [ ] | `zs2-level-8-cv1` | Model ve vlastním skriptu – První skript volající model | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-8/cv1) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-8-cv1) |
| [ ] | `zs2-level-9-cv1` | Vlastní aplikace s AI – Návrh vlastní aplikace | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-9/cv1) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-9-cv1) |
| [ ] | `ss-level-1-cv1` | Co je AI a jak funguje – První konverzace s AI | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-1/cv1) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-1-cv1) |
| [ ] | `ss-level-2-cv1` | Jak s AI mluvit – Záchranář promptů | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-2/cv1) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-2-cv1) |
| [ ] | `ss-level-2-cv2` | Jak s AI mluvit – Few-shot v praxi | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-2/cv2) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-2-cv2) |
| [ ] | `ss-level-2-cv4` | Jak s AI mluvit – Strukturovaný výstup: Markdown a JSON | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-2/cv4) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-2-cv4) |
| [ ] | `ss-level-3-cv2` | O čem s AI mluvit – Co do AI nepatří | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-3/cv2) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-3-cv2) |
| [ ] | `ss-level-4-cv4` | Jaký nástroj na co – AI při studiu | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-4/cv4) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-4-cv4) |
| [ ] | `ss-level-5-cv5` | Poznej AI a používej ji poctivě – Seminárka poctivě | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-5/cv5) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-5-cv5) |
| [ ] | `ss-level-6-cv2` | Svět AI – API a MCP bez programování | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-6/cv2) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-6-cv2) |
| [ ] | `ss-level-7-cv4` | Automatizace a API – Zpracování JSON odpovědí | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-7/cv4) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-7-cv4) |
| [ ] | `ss-level-8-cv1` | Model ve vlastním skriptu – První skript volající model | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-8/cv1) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-8-cv1) |
| [ ] | `ss-level-9-cv1` | Vlastní aplikace s AI – Návrh vlastní aplikace | PromptLab | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-9/cv1) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-9-cv1) |

## 4. Kvízy k teorii (20)

Šest otázek s vysvětlením. Správné odpovědi jsou rovnoměrně na místech a, b, c a špatné možnosti jsou podobně dlouhé jako správná. Zkontrolovat věcnou správnost a srozumitelnost pro daný věk.

| OK | Lekce | Název | Komponenta | Odkazy |
|---|---|---|---|---|
| [ ] | `zs2-level-1-teorie` | Co je AI a jak funguje – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-1/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-1-teorie) |
| [ ] | `zs2-level-2-teorie` | Jak s AI mluvit – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-2/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-2-teorie) |
| [ ] | `zs2-level-3-teorie` | O čem s AI mluvit – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-3/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-3-teorie) |
| [ ] | `zs2-level-4-teorie` | Jaký nástroj na co – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-4/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-4-teorie) |
| [ ] | `zs2-level-5-teorie` | Poznej AI a používej ji poctivě – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-5/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-5-teorie) |
| [ ] | `zs2-level-6-teorie` | Svět AI – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-6/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-6-teorie) |
| [ ] | `zs2-level-7-teorie` | Automatizace a API – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-7/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-7-teorie) |
| [ ] | `zs2-level-8-teorie` | Model ve vlastním skriptu – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-8/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-8-teorie) |
| [ ] | `zs2-level-9-teorie` | Vlastní aplikace s AI – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-9/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-9-teorie) |
| [ ] | `zs2-level-10-teorie` | Architektura AI systémů – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/zs2/level-10/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fzs2-level-10-teorie) |
| [ ] | `ss-level-1-teorie` | Co je AI a jak funguje – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-1/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-1-teorie) |
| [ ] | `ss-level-2-teorie` | Jak s AI mluvit – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-2/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-2-teorie) |
| [ ] | `ss-level-3-teorie` | O čem s AI mluvit – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-3/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-3-teorie) |
| [ ] | `ss-level-4-teorie` | Jaký nástroj na co – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-4/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-4-teorie) |
| [ ] | `ss-level-5-teorie` | Poznej AI a používej ji poctivě – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-5/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-5-teorie) |
| [ ] | `ss-level-6-teorie` | Svět AI – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-6/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-6-teorie) |
| [ ] | `ss-level-7-teorie` | Automatizace a API – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-7/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-7-teorie) |
| [ ] | `ss-level-8-teorie` | Model ve vlastním skriptu – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-8/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-8-teorie) |
| [ ] | `ss-level-9-teorie` | Vlastní aplikace s AI – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-9/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-9-teorie) |
| [ ] | `ss-level-10-teorie` | Architektura AI systémů – Teorie | QuizCard | [náhled](http://localhost:3000/cs/edu/ai-gramotnost/aifb/ss/level-10/teorie) · [upravit](http://localhost:3000/cs/edu/ai-gramotnost/upravy?doc=pilots&path=lessons%2Fss-level-10-teorie) |

## Co se neschvaluje, ale je dobré projít

Tyto texty jsou už vidět (teorie a kurz mají stav `reviewed`), napsala je ale AI:

- [ ] Nové sekce teorie levelů 3–6 a online kurzu (nastavení soukromí, AI společníci, skrytá cena AI, značení obsahu, deepfake o mně, AI Act)
- [ ] České názvy a podtitulky levelů 7–10
- [ ] Opakovací otázky pro učitele u teorie levelů 1–10
- [ ] Materiály k tisku: 144 lekcí (`/materialy` u každé lekce, jen pro učitele)
- [ ] Průvodce 2. stupně a SŠ: dopis rodičům, časté otázky, zařazení do ŠVP

Kvůli ročníkové práci: obsah, který napsala AI, buď přepiš po svém, nebo ho v prohlášení o použití AI uveď podle pravidel školy.
