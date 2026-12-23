import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

// Run the adapter against compiled classes without launching Swing.
const output = execFileSync("java", [
  "-Djava.awt.headless=true", "-cp", "target/classes", "pages/Export.java"
], { encoding: "utf8", timeout: 60000 });

const lines = output.trimEnd().split(/\r?\n/);
const implementations = [];
while (lines.length) {
  const qualified = lines.shift();
  const name = qualified.split(".").at(-1);
  const path = "src/main/java/" + qualified.replaceAll(".", "/") + ".java";
  const source = readFileSync(path, "utf8");
  assert(!implementations.some(item => item.name === name), "Duplicate " + name);
  const attempts = Array.from({ length: 100 }, () => {
    const [low, correct, high] = lines.splice(0, 3).map(line => Buffer.from(line, "base64").toString());
    assert(low && correct && high, "Incomplete feedback for " + name);
    return { low, correct, high };
  });
  implementations.push({ name, source, attempts });
}
assert(implementations.length > 0);

// Embed JSON so the exported page also works from a local file without a server.
const site = "target/pages";
const template = readFileSync("pages/index.html", "utf8");
const marker = '<script id="java-data" type="application/json">[]</script>';
assert(template.includes(marker), "Missing Java data placeholder");
const json = JSON.stringify(implementations).replaceAll("<", "\\u003c");
mkdirSync(site, { recursive: true });
for (const file of ["game.js", "style.css"]) {
  assert(template.includes('"' + file + '"'));
  copyFileSync("pages/" + file, site + "/" + file);
}
writeFileSync(site + "/index.html", template.replace(marker, () => marker.replace("[]", () => json)));
console.log("Verified and exported:", implementations.map(item => item.name).join(", "));
