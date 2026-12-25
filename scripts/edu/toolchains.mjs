// Spouští ukázky a řešení v jazycích, které v prohlížeči neběží. Bash, Swift a C# v Dockeru, ostatní nástroji na počítači.
import { execFile, execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const CACHE = path.join(os.homedir(), ".cache/vevit-kurzy");
fs.mkdirSync(CACHE, { recursive: true });

const GO_PKG = { fmt: "fmt", strings: "strings", errors: "errors", time: "time", sync: "sync", sort: "sort", strconv: "strconv", os: "os", context: "context", http: "net/http", httptest: "net/http/httptest", json: "encoding/json", math: "math", io: "io", slices: "slices", maps: "maps", bufio: "bufio", atomic: "sync/atomic", log: "log", rand: "math/rand", testing: "testing", utf8: "unicode/utf8", unicode: "unicode", url: "net/url" };

const WRAP = {
  php: (c) => (c.includes("<?php") ? c : `<?php\n${c}`),
  rust: (c) => (/\bfn main\b/.test(c) ? c : `fn main() {\n${c}\n}`),
  kotlin: (c) => (/\bfun main\b/.test(c) ? c : `fun main() {\n${c}\n}`),
  java: (c) => {
    if (/static void main/.test(c)) return c;
    const imports = c.match(/^import .*;$/gm) || [];
    return `import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n${imports.join("\n")}\nclass Ukazka {\n public static void main(String[] args) throws Exception {\n${c.replace(/^import .*;$/gm, "")}\n }\n}`;
  },
  go: (c) => {
    if (/^package /m.test(c)) return c;
    const code = /^func main\(/m.test(c) ? c : `func main() {\n${c}\n}`;
    const used = Object.entries(GO_PKG).filter(([n]) => new RegExp(`(?<![\\w."])${n}\\.[A-Z]`).test(c)).map(([, p]) => `import "${p}"`);
    return `package main\n${used.join("\n")}\n${code}`;
  },
  cpp: (c) => {
    if (c.includes("#include")) return c;
    return `#include <bits/stdc++.h>\n${/\bint main\b/.test(c) ? c : `int main() {\n${c}\n}`}`;
  },
};
const FILE = { php: "p.php", rust: "p.rs", kotlin: "p.kt", java: "Ukazka.java", go: "main.go", cpp: "p.cpp", ruby: "p.rb", python: "p.py", bash: "p.sh", swift: "p.swift", csharp: "p.cs", javascript: "p.mjs", typescript: "p.ts" };
const HOST = {
  php: "php p.php", ruby: "ruby p.rb", python: "python3 p.py", javascript: "node p.mjs", typescript: "node p.ts",
  rust: "rustc --edition 2024 -A warnings -o p p.rs && ./p", go: "go run main.go", java: "java Ukazka.java",
  cpp: "g++ -std=c++20 -Wall -Wextra -o p p.cpp && ./p", // kotlinx-coroutines je součástí instalace překladače
  kotlin: `unset JAVA_TOOL_OPTIONS; J=$(dirname $(readlink -f $(command -v kotlinc)))/../lib/kotlinx-coroutines-core-jvm.jar; kotlinc p.kt -nowarn -cp $J -include-runtime -d p.jar 2>&1 && java -cp p.jar:$J PKt`,
};
// Překladač C# přímo: `dotnet run` potřebuje síť a trvá desítky sekund.
const CSC = `D=$(dirname $(readlink -f $(command -v dotnet))); R=$(ls -d $D/packs/Microsoft.NETCore.App.Ref/*/ref/net* $D/packs/Microsoft.AspNetCore.App.Ref/*/ref/net*)
for n in System System.IO System.Linq System.Net.Http System.Threading System.Threading.Tasks System.Collections.Generic; do echo "global using $n;"; done > g.cs
if grep -q WebApplication p.cs; then for n in Microsoft.AspNetCore.Builder Microsoft.AspNetCore.Hosting Microsoft.Extensions.Configuration Microsoft.AspNetCore.Http Microsoft.AspNetCore.Mvc Microsoft.AspNetCore.Routing Microsoft.Extensions.DependencyInjection Microsoft.Extensions.Hosting Microsoft.Extensions.Logging System.Net.Http.Json; do echo "global using $n;"; done >> g.cs; fi
echo '{"runtimeOptions":{"tfm":"net10.0","frameworks":[{"name":"Microsoft.NETCore.App","version":"10.0.0"},{"name":"Microsoft.AspNetCore.App","version":"10.0.0"}],"configProperties":{"System.Globalization.Invariant":true}}}' > p.runtimeconfig.json
for d in $R; do for f in $d/*.dll; do echo "-r:$f"; done; done > r.rsp
dotnet $D/sdk/*/Roslyn/bincore/csc.dll -nologo -nullable:enable -langversion:latest -warn:0 -out:p.dll @r.rsp p.cs g.cs && dotnet p.dll`;
const DOCKER = {
  bash: ["swift:6.2", "bash p.sh"],
  swift: ["swift:6.2", "swiftc -swift-version 5 -suppress-warnings p.swift -lm -o p && ./p"],
  csharp: ["mcr.microsoft.com/dotnet/sdk:10.0", CSC],
};
const LIMIT = { kotlin: 4, csharp: 4, swift: 4, rust: 8, java: 6, cpp: 8 };

// Pevný autor a čas, aby ukázky Gitu měly pokaždé stejné otisky commitů.
const GIT_ENV = ["GIT_AUTHOR_NAME=Eva Malá", "GIT_AUTHOR_EMAIL=eva@example.com", "GIT_COMMITTER_NAME=Eva Malá", "GIT_COMMITTER_EMAIL=eva@example.com",
  "GIT_AUTHOR_DATE=2027-01-10T10:00:00Z", "GIT_COMMITTER_DATE=2027-01-10T10:00:00Z", "GIT_CONFIG_NOSYSTEM=1", "GIT_CONFIG_COUNT=2",
  "GIT_CONFIG_KEY_0=init.defaultBranch", "GIT_CONFIG_VALUE_0=main", "GIT_CONFIG_KEY_1=protocol.file.allow", "GIT_CONFIG_VALUE_1=always"];

const containers = new Map();
function container(image) {
  if (!containers.has(image)) {
    const id = execFileSync("docker", ["run", "-d", "--rm", "--init", "--network", "none", "-e", "LANG=C.UTF-8", "-e", "LC_ALL=C.UTF-8", "-e", "DOTNET_NOLOGO=1", "-e", "TZ=UTC", ...GIT_ENV.flatMap((e) => ["-e", e]), "-e", "DOTNET_CLI_TELEMETRY_OPTOUT=1", image, "sleep", "3600"]).toString().trim();
    containers.set(image, id);
  }
  return containers.get(image);
}
export function closeContainers() {
  for (const id of containers.values()) try { execFileSync("docker", ["rm", "-f", id], { stdio: "ignore" }); } catch { /* už neběží */ }
}

const sh = (file, args, opts, input) => new Promise((resolve) => {
  const p = execFile(file, args, { timeout: 90000, maxBuffer: 1e7, ...opts }, (err, stdout, stderr) => resolve({ code: err ? err.code ?? 1 : 0, stdout, stderr }));
  p.stdin.end(input);
});

async function runOne(lang, code, stdin) {
  const src = (WRAP[lang] || ((c) => c))(code) + "\n";
  const key = crypto.createHash("sha256").update(JSON.stringify([lang, src, stdin, HOST[lang], DOCKER[lang]])).digest("hex");
  const cached = path.join(CACHE, key);
  if (fs.existsSync(cached)) return JSON.parse(fs.readFileSync(cached, "utf8"));
  const input = stdin ? stdin.join("\n") + "\n" : "";
  let r;
  if (DOCKER[lang]) {
    const [image, cmd] = DOCKER[lang];
    const id = container(image);
    const dir = `/home/zak/${key.slice(0, 12)}`;
    r = await sh("docker", ["exec", "-i", id, "bash", "-c", `mkdir -p ${dir} && cd ${dir} && cat > ${FILE[lang]}`], {}, src);
    if (!r.code) r = await sh("docker", ["exec", "-i", "-e", `HOME=${dir}`, id, "bash", "-c", `cd ${dir} && ${cmd}`], {}, input);
  } else {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kurz-"));
    fs.writeFileSync(path.join(dir, FILE[lang]), src);
    r = await sh("bash", ["-c", HOST[lang]], { cwd: dir, env: { ...process.env, TZ: "UTC", LC_ALL: "C.UTF-8", JAVA_TOOL_OPTIONS: "", NODE_NO_WARNINGS: "1" } }, input);
    fs.rmSync(dir, { recursive: true, force: true });
  }
  const out = { out: r.stdout.replace(/\s+$/, ""), error: r.code ? (r.stderr || r.stdout || `kód ${r.code}`).slice(0, 1500) : null };
  if (!out.error) fs.writeFileSync(cached, JSON.stringify(out));
  return out;
}

const running = {}, waiting = {};
export async function runTool(lang, code, stdin) {
  if (!HOST[lang] && !DOCKER[lang]) return { out: "", error: `jazyk ${lang} neumím spustit, přidej příznak nespoustet` };
  const max = LIMIT[lang] || 8;
  if ((running[lang] ??= 0) >= max) await new Promise((r) => (waiting[lang] ??= []).push(r));
  running[lang]++;
  try { return await runOne(lang, code, stdin); }
  finally { running[lang]--; waiting[lang]?.shift()?.(); }
}
