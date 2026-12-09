# EveryTool.cz: promo video

Video je postavené v Remotion (React + TypeScript). Má dvě kompozice ze stejných scén:

| ID | Rozměr | Použití |
|---|---|---|
| `everytool-16x9` | 1920×1080 | YouTube, web |
| `everytool-9x16` | 1080×1920 | Reels, Stories, TikTok (text drží odstup 250 px od horního a dolního okraje) |

Parametry: 30 fps, H.264, MP4, 43 s.

## Rychlý start

```bash
cd marketing/everytool-promo
npm install
npm run audio          # syntéza zvuků + hlas (jednou, nebo po změně zvuků)
npm run studio         # náhled a ladění v prohlížeči (npx remotion studio)
npm run stills         # kontrolní snímky všech scén → out/stills/
npm run render         # oba finální videa → out/everytool-promo-16x9.mp4, out/everytool-promo-9x16.mp4
npm run render:16x9    # jen 16:9
npm run render:9x16    # jen 9:16
```

Rendery s CLI napřímo: `npx remotion render everytool-16x9 out/everytool-promo-16x9.mp4`.

## Čísla v reklamě

Čísla nejsou ve videu natvrdo. Počítají se při každém renderu z registru aplikace
`src/components/tools/registry/data.ts`. Registr se jen čte, nic se v něm nemění. Výpočet je v `src/stats.ts`:

- **TOTAL** je počet nástrojů se statusem `working` nebo `limited`.
- **LOCAL** je z TOTAL jen ty s `processing_location = client`. Nástroj HTML → PDF se kvůli `also_location` nepočítá.
- Když TOTAL ≥ 172, video řekne „{TOTAL} nástrojů. {LOCAL} z nich běží přímo ve tvém prohlížeči.“ a počítadlo jde na LOCAL.
- Když TOTAL < 172, video řekne „Přes {LOCAL zaokrouhleno dolů na desítky} nástrojů běží přímo ve tvém prohlížeči.“ a počítadlo jde na zaokrouhlené číslo, aby souhlasilo s textem.

`npm run stats` vypíše TOTAL, LOCAL a seznam vyřazených nástrojů se statusem. Volá se automaticky před `studio`, `stills` i `render`.

Montáž ve scéně 5 ukazuje jen nástroje, které jsou v registru `client` + `working` a nejsou v kategorii AI. Pokud slug v `MONTAGE_SLUGS` tuto podmínku nesplní, z montáže automaticky vypadne a `npm run stats` ho vypíše.

## Kde se co mění

| Co | Soubor |
|---|---|
| **Všechny texty**, domény, slova taglinu, výběr nástrojů do montáže, kategorie v mřížce | `src/copy.ts` |
| **Časování** scén a dílčích animací | `src/timeline.ts` |
| Barvy, fonty, bezpečná zóna 9:16 | `src/theme.ts` (tokeny převzaté z `src/styles/tools.css` a `et-colors.ts`) |
| Hlasitosti a umístění zvuků | `src/Soundtrack.tsx` |
| Jednotlivé scény | `src/scenes/*.tsx` |
| Snímky pro `npm run stills` | `scripts/stills.mts` |

Ikony nástrojů a názvy či popisy kategorií se importují přímo z aplikace: `src/components/tools/tool-icons.tsx` a `registry/data.ts`. Vypadají tedy vždy stejně jako na webu.

## Zvuk

Všechno se syntetizuje lokálně ve `scripts/make-audio.sh` přes ffmpeg. Video nepoužívá žádnou cizí ani licencovanou hudbu.

| Soubor (`public/audio/`) | Co to je |
|---|---|
| `bed-dark.wav` | tmavý pulz pod scénami 1–2 |
| `bed-bright.wav` | světlý pulz 120 BPM pod scénami 3–7 |
| `whoosh.wav`, `stop.wav`, `pop.wav`, `click.wav`, `key.wav`, `tick.wav`, `shield.wav` | zvukové efekty |
| `sting.wav` | hluboký akord D se swellem pro závěrečné logo |
| `voice.wav` | tagline „Fast. Safe. Reliable.“ |

Jakýkoli soubor můžeš nahradit vlastním se stejným názvem. Pak už nespouštěj `npm run audio`, jinak se tvůj soubor přepíše.

### Hlas

- Když existuje `assets/voice/tagline.wav`, `npm run audio` ho použije beze změny. Časy slov pro titulky pak nastav v `src/copy.ts`, v poli `COPY.sting.words[].at` (sekundy od začátku hlasu).
- Jinak se hlas vygeneruje lokálně přes **Piper TTS** hlasem `en_US-ryan-high`. Každé slovo se vygeneruje zvlášť, sníží o zhruba 3 půltóny, zpomalí a složí s pevnými odstupy 0 / 0,85 / 1,70 s. Ty musí sedět s `COPY.sting.words`.

Instalace Pipera proběhne jednou a bez sudo. Vytvoří lokální venv a stáhne model do `.piper/`:

```bash
uv venv --python 3.12 .venv
uv pip install --python .venv/bin/python piper-tts
.venv/bin/python -m piper.download_voices --download-dir .piper en_US-ryan-high
```

Systémové závislosti (Arch): `ffmpeg` (`sudo pacman -S ffmpeg`). Chrome Headless Shell si Remotion stáhne sám při prvním renderu.

## Logo

- Logo VeVit (`public/brand/vevit-logo.png`) je zelená verze s průhledným pozadím, kterou dodal autor (`loko_text.png`, 1024×1024). Je oříznutá na obsah, takže má 609×592 px.
- Značka EveryTool (`public/brand/everytool-mark.svg`) je kopie `public/brand/everytool/everytool-mark.svg`.
- Wordmark „EveryTool.cz“ se ve videu sází písmem Bricolage Grotesque 800, stejně jako v `everytool-logo.svg`.
