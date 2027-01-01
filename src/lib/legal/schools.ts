// Smlouva o zpracování osobních údajů pro školy (čl. 28 GDPR) — VeVit Edu pro školy.
// Škola ji přijímá při zřízení školního prostoru; podepsanou verzi lze vyžádat e-mailem.
import { OPERATOR, OPERATOR_FULL } from "@/lib/operator";
import type { LegalDoc } from "./types";

export const SCHOOL_DPA: LegalDoc = {
  slug: "zpracovani-pro-skoly",
  title: "Smlouva o zpracování osobních údajů — VeVit Edu pro školy",
  lead: "Podmínky, za kterých VeVit jako zpracovatel zpracovává osobní údaje žáků a učitelů pro školu (čl. 28 GDPR).",
  version: "Účinné od 2. 1. 2027 · verze 1.1",
  sections: [
    {
      id: "strany",
      h: "1. Smluvní strany a uzavření",
      p: [
        "**Správce:** škola nebo školské zařízení, které zřídí školní prostor ve VeVit Edu (dále „škola“), zastoupené ředitelem nebo jím pověřenou osobou.",
        `**Zpracovatel:** ${OPERATOR_FULL} Kontakt: ${OPERATOR.email} (dále „VeVit“).`,
        "Smlouva je uzavřena zřízením školního prostoru nebo jeho prvním použitím pro žáky a platí po dobu, kdy škola VeVit Edu používá. Na žádost školy ji vystavíme i k podpisu v listinné nebo elektronické podobě se stejným obsahem.",
      ],
    },
    {
      id: "predmet",
      h: "2. Předmět, účel a doba zpracování",
      list: [
        "**Účel:** poskytování výukové platformy VeVit Edu škole — správa tříd, zadávání a vyhodnocování lekcí, kvízů a úkolů, sledování studijního postupu, komunikace v rámci třídy a AI asistent pro výuku.",
        "**Kategorie subjektů:** žáci, učitelé a další pracovníci školy, které škola do prostoru přidá.",
        "**Kategorie údajů:** jméno nebo přezdívka, e-mail (u žáků může být školní nebo smyšlený), třída a role, studijní postup, odpovědi a výsledky, odevzdané práce a zprávy v rámci třídy, dotazy na AI asistenta, technické a bezpečnostní záznamy. Zvláštní kategorie údajů (např. o zdraví) nezpracováváme a škola je do platformy nemá vkládat.",
        "**Doba:** po dobu používání VeVit Edu školou; po skončení postupuje VeVit podle čl. 6.",
      ],
    },
    {
      id: "povinnosti",
      h: "3. Povinnosti VeVit jako zpracovatele",
      list: [
        "zpracovává údaje jen na základě doložených pokynů školy (tato smlouva, nastavení prostoru, pokyny učitelů a vedení) a neprodleně školu upozorní, pokud by pokyn podle jeho názoru porušoval předpisy,",
        "nepoužívá údaje pro vlastní účely, k reklamě ani k profilování žáků; v části AI gramotnost neprovozuje analytiku třetích stran,",
        "zajistí mlčenlivost osob, které mají k údajům přístup,",
        "přijme vhodná technická a organizační opatření podle čl. 32 GDPR: šifrovaný přenos, řízení přístupu podle rolí (žák, učitel, správce školy), bezpečné ukládání hesel, oddělení dat škol, zálohování a záznamy o přístupu,",
        "pomáhá škole vyřizovat žádosti subjektů údajů (přístup, oprava, výmaz, export) a plnit povinnosti podle čl. 32 až 36 GDPR,",
        "ohlásí škole porušení zabezpečení osobních údajů bez zbytečného odkladu, nejpozději do 48 hodin od zjištění, s informacemi potřebnými k ohlášení dozorovému úřadu,",
        "zpřístupní škole informace potřebné k doložení plnění této smlouvy a umožní audit nebo kontrolu po předchozí domluvě (zpravidla formou písemných odpovědí a dokumentace).",
      ],
    },
    {
      id: "subzpracovatele",
      h: "4. Další zpracovatelé",
      p: ["Škola uděluje obecný souhlas s využitím dalších zpracovatelů. VeVit je smluvně zaváže ke stejné úrovni ochrany a za jejich plnění odpovídá. O zamýšlené změně informuje školu e-mailem nejméně 30 dní předem; škola může ze závažných důvodů vznést námitku, a pokud se strany nedohodnou, ukončit používání VeVit Edu. Aktuální seznam:"],
      table: {
        head: ["Zpracovatel", "Činnost", "Místo"],
        rows: [
          ["Cloudflare Inc.", "hosting aplikace", "celosvětová síť, obvykle nejbližší datové centrum; společnost v USA, rámec DPF / standardní doložky"],
          ["Supabase Inc.", "databáze", "EU (Irsko)"],
          ["OpenAI (Ireland / L.L.C.)", "AI asistent ve výuce (jen obsah dotazu, bez jména žáka)", "USA; standardní doložky, data se nepoužívají k trénování"],
          ["Resend Inc.", "odesílání e-mailů (pozvánky, oznámení)", "USA; rámec DPF / standardní doložky"],
        ],
      },
    },
    {
      id: "skola",
      h: "5. Povinnosti školy",
      list: [
        "odpovídá za zákonnost zpracování, zejména za právní základ (plnění úkolů školy ve veřejném zájmu nebo souhlas zákonných zástupců, je-li třeba) a za informování žáků a zákonných zástupců,",
        "přidává do prostoru jen údaje nezbytné pro výuku a dbá, aby učitelé a žáci nevkládali zvláštní kategorie údajů,",
        "spravuje přístupy učitelů a žáků a bez odkladu odebere přístup osobám, které už ve škole nepůsobí.",
      ],
    },
    {
      id: "konec",
      h: "6. Ukončení a výmaz",
      p: ["Po skončení používání VeVit Edu školou VeVit na žádost školy předá data školního prostoru v běžném strojově čitelném formátu a do 60 dnů je smaže, včetně kopií, ledaže jejich uložení vyžaduje právní předpis. Zálohy se přepíšou v běžném cyklu nejpozději do dalších 30 dnů."],
    },
    {
      id: "zaver",
      h: "7. Závěrečná ustanovení",
      p: [
        "Odpovědnost stran se řídí čl. 82 GDPR a občanským zákoníkem. Smlouva se řídí právem České republiky. V otázkách neupravených touto smlouvou platí [Všeobecné podmínky VeVit](/pravni/podminky) a [Zásady ochrany osobních údajů](/pravni/ochrana-osobnich-udaju).",
        "Změny smlouvy VeVit oznámí škole nejméně 30 dní předem; nesouhlasí-li škola, může používání VeVit Edu ukončit.",
      ],
    },
  ],
};
