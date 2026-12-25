# Kurzy programování

Zdroj kurzů na `/edu/programovani`. `kurz.json` drží metadata a seznam lekcí (slugy neměnit, visí na nich postup žáků), soubory `*.md` obsah. Po úpravě:

```
npm run test:kurzy -- python     # spustí všechny ukázky, řešení i testy kurzu
npm run build:kurzy              # vygeneruje public/edu/data/courses
```

`npm run test:kurzy -- python --doplnit` zapíše skutečný výstup do prázdných bloků `vystup`. Swift, C# a Bash potřebují Docker.

## Formát

- `@ Název` kapitola, `=== slug-lekce 15` lekce a odhad minut.
- Obsah: odstavce, `## Nadpis`, `- ` a `1. ` seznamy, `> ` tip, `>! ` varování, `` `kód` ``, `**tučně**`.
- Blok kódu s jazykem. Hned za ním blok `vystup` s výstupem, který se ověřuje. Příznaky: `nespoustet`, `pocitac` (ověří se mimo prohlížeč, třeba vlákna), `vstup=Eva|15` (řádky pro `input()`, `_` je mezera).
- `!! Název` cvičení. Režim lze určit: `!![local]`, `!![fill]`, `!![dom:javascript]`, `!![browser:python]`. Text pod ním je zadání, `? ` nápověda.
  - Bloky: `start`, `reseni`, `testy`, `setup` (SQL nebo HTML stránka), `vstup`, `soubor jmeno.txt`, `prijmi` (odpovědi po řádcích, `/regex/`), `vystup`.
  - Testy dělí komentář `# test: Název` (Python), `// test:` (JS, TS, HTML), `-- test:` nebo `-- poradi:` (SQL, porovná s řešením). TypeScript umí i `// chybatypu:` a `// oktypu:`.
  - Python v testech: `vystup`, `kod`, `await spust("vstup", …)`. JS: `assert`, `eq`, `throws`, `logs`, `await cekej(ms)`. HTML navíc `$`, `$$`, `styl(sel, vlastnost)`, `pravidla()`.
- `?? Otázka`, `* správně`, `- špatně`, `= vysvětlení`. Pořadí možností se zamíchá.
- Každý JS test má vlastní rozsah. Co potřebuje víc testů, ulož do `globalThis.x`.
- `<kurz>/priklad.sql` jsou společné tabulky pro ukázky i cvičení SQL. Vlastní blok `setup` je nahradí.
