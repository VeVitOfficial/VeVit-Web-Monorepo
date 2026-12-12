// Malý XML parser pro obsah datových zpráv (strojově generované XML z ISDS).
// Jmenné prostory se zahazují (pracuje se s lokálními jmény), DTD se ignoruje
// a entity se nerozbalují kromě standardních pěti a číselných — žádné XXE.

export interface XmlEl {
  name: string;
  attrs: Record<string, string>;
  children: XmlEl[];
  text: string;
}

export class XmlError extends Error {}

const local = (n: string) => n.slice(n.indexOf(":") + 1);

function decodeEntities(s: string): string {
  if (s.indexOf("&") < 0) return s;
  return s.replace(/&(#x[0-9a-fA-F]+|#\d+|lt|gt|amp|quot|apos);/g, (_, e: string) => {
    if (e[0] === "#") {
      const cp = e[1] === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
    }
    return ({ lt: "<", gt: ">", amp: "&", quot: '"', apos: "'" } as Record<string, string>)[e];
  });
}

/** Konec tagu: první ">" mimo uvozovky (hodnota atributu smí obsahovat ">"). */
function tagEnd(src: string, from: number): number {
  let q = "";
  for (let i = from; i < src.length; i++) {
    const c = src[i];
    if (q) { if (c === q) q = ""; }
    else if (c === '"' || c === "'") q = c;
    else if (c === ">") return i;
  }
  return -1;
}

const ATTR_RE = /([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

export function parseXml(src: string): XmlEl {
  const root: XmlEl = { name: "#document", attrs: {}, children: [], text: "" };
  const stack: XmlEl[] = [root];
  const texts: string[][] = [[]];
  let i = 0;
  const n = src.length;
  while (i < n) {
    const lt = src.indexOf("<", i);
    const top = stack[stack.length - 1];
    if (lt < 0) { texts[texts.length - 1].push(decodeEntities(src.slice(i))); break; }
    if (lt > i) texts[texts.length - 1].push(decodeEntities(src.slice(i, lt)));
    if (src.startsWith("<!--", lt)) {
      const e = src.indexOf("-->", lt + 4);
      if (e < 0) throw new XmlError("Neukončený komentář");
      i = e + 3; continue;
    }
    if (src.startsWith("<![CDATA[", lt)) {
      const e = src.indexOf("]]>", lt + 9);
      if (e < 0) throw new XmlError("Neukončená sekce CDATA");
      texts[texts.length - 1].push(src.slice(lt + 9, e));
      i = e + 3; continue;
    }
    if (src[lt + 1] === "?" || src[lt + 1] === "!") {
      // Deklarace / DOCTYPE (vnitřní podmnožinu [ ... ] přeskočíme celou).
      let e = src.indexOf(">", lt);
      const br = src.indexOf("[", lt);
      if (src[lt + 1] === "!" && br >= 0 && br < e) e = src.indexOf(">", src.indexOf("]", br));
      if (e < 0) throw new XmlError("Neukončená deklarace");
      i = e + 1; continue;
    }
    const gt = tagEnd(src, lt);
    if (gt < 0) throw new XmlError("Neukončený tag");
    if (src[lt + 1] === "/") {
      const name = local(src.slice(lt + 2, gt).trim());
      if (stack.length < 2 || top.name !== name) throw new XmlError(`Neočekávaný konec elementu ${name}`);
      top.text = texts.pop()!.join("");
      stack.pop();
      i = gt + 1; continue;
    }
    const selfClose = src[gt - 1] === "/";
    const body = src.slice(lt + 1, selfClose ? gt - 1 : gt);
    const sp = body.search(/\s/);
    const name = local(sp < 0 ? body : body.slice(0, sp));
    const attrs: Record<string, string> = {};
    if (sp >= 0) {
      ATTR_RE.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = ATTR_RE.exec(body.slice(sp)))) {
        const an = m[1];
        if (an === "xmlns" || an.startsWith("xmlns:")) continue;
        attrs[local(an)] = decodeEntities(m[2] ?? m[3] ?? "");
      }
    }
    const el: XmlEl = { name, attrs, children: [], text: "" };
    top.children.push(el);
    if (!selfClose) { stack.push(el); texts.push([]); }
    i = gt + 1;
  }
  if (stack.length !== 1) throw new XmlError("Neukončený element " + stack[stack.length - 1].name);
  if (!root.children.length) throw new XmlError("Prázdný dokument");
  return root.children[0];
}

/** První potomek (do hloubky) s daným lokálním jménem. */
export function find(el: XmlEl | undefined, name: string): XmlEl | undefined {
  if (!el) return undefined;
  for (const c of el.children) {
    if (c.name === name) return c;
    const f = find(c, name);
    if (f) return f;
  }
  return undefined;
}

export function findAll(el: XmlEl | undefined, name: string, out: XmlEl[] = []): XmlEl[] {
  if (!el) return out;
  for (const c of el.children) {
    if (c.name === name) out.push(c);
    else findAll(c, name, out);
  }
  return out;
}

/** Text prvního potomka daného jména (ořezaný), nebo "". */
export const textOf = (el: XmlEl | undefined, name: string): string => find(el, name)?.text.trim() ?? "";
