# AIFB: motivy kurzů pro školy a materiály pro učitele (design)

Schváleno uživatelem 7. 12. 2026 (přístup A, motivy Piráti / Vesmírná expedice / Tajná agentura).

## Proč
Kurzy AI gramotnosti pro školy mají jen motivovaný přehled kategorie; lekce, teorie a stránka levelu
vypadají všude stejně. Děti mají kurz prožít jako příběh s průvodcem a učitel má mít hotové
podklady (karty, pravidla her, pracovní listy), ne jen popis „třída dostane sadu karet“.

## Cíle
1. **Materiály pro učitele** ke cvičením s fyzickými pomůckami: karty k vystřižení, pravidla her,
   pracovní listy, role. Stránka k tisku u lekce (jen učitel/admin) + přehled na stránce Pro učitele.
2. **Motiv celého kurzu** (přehled, level, teorie, lekce):
   - zs1 **Piráti**, průvodce Kapitán Kompas; po dokončení bloku loď animovaně přepluje na další ostrov.
   - zs2 **Vesmírná expedice**, velitelka mise Nova; levely = planety, raketa přeletí.
   - SŠ **Tajná agentura**, operátorka K.; levely = stupně prověrky, nástěnka operací s nitěmi.
3. Průvodce v lekci uvádí zadání, v teorii přidává vtipné, ale poučné poznámky; tón dospívá s věkem.

## Ne-cíle
- Neměnit autorův obsah (`aifb-content-*.json`, `aifb-theory.json`, `pupil-pilots.json`).
- Nepřepisovat interaktivní cvičení ani přístupová pravidla (odemykání, R1, R7).

## Přístupy
- **A (zvoleno):** vrstva motivů v kódu + texty průvodce v `aifb-guide-voice.json` a materiály
  v `aifb-materials.json`. Autorův obsah zůstává oddělený; odborníci revidují dva soubory.
- B: rozšířit schéma `aifb-content-*.json` (míchá autorský a AI obsah, zásah do schématu/validátoru).
- C: generovaná PDF/DOCX (špatně upravitelné, nejsou na webu).

## Návrh
- `src/lib/edu/aifb/motifs.ts`: motiv podle kategorie (postava, slovník: lekce = „Úkol/Mise/Briefing“,
  teorie = „Kapitánův deník/Palubní deník/Spis“).
- Postava = SVG portrét + bublina (`mascot.tsx`), dekorativní pozadí v `AifbFrame` (třída `aifb--motif-*`).
- Mapy: pirátská (animace lodi po křivce mezi ostrovy), vesmírná (planety, raketa), agentní nástěnka
  (karty operací, nitě, špendlík). Animace se spustí, když se od poslední návštěvy posunul aktuální
  level (localStorage); `prefers-reduced-motion` = bez animace.
- Teorie: poznámky průvodce za určenými sekcemi (`after: sectionId`), úvodní replika nad textem.
- Materiály: `/aifb/[category]/[level]/[lesson]/materialy` (staff), tiskové A4 rozvržení karet 3×3.
- Validace: `scripts/aifb-validate.mjs` kontroluje, že klíče v nových souborech odpovídají lekcím
  a sekcím teorie; jednotkový test.

## Na stavitelovi
Vzhled postav, barevné palety motivů, přesné texty (finální kvalita, revize odborníky).
