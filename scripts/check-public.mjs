// Runs after `vite build`. Everything in dist/ is public on GitHub Pages and stays in git history,
// so fail the build if it holds an employer name, a LinkedIn link, or a privileged demo account.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const rules = [
  { name: "LinkedIn link", re: /linkedin\.com/i },
  { name: "employer name", re: /vitura|canview/i },
  { name: "admin/owner/QA account", re: /\b[\w.+-]*(admin|owner|qa-test)[\w.+-]*@[\w-]+\.[\w.]+/i },
];

const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(js|html|css|json|txt)$/.test(f)) files.push(p);
  }
})("dist");

const hits = [];
for (const file of files) {
  const text = readFileSync(file, "utf8");
  for (const r of rules) {
    const m = text.match(r.re);
    if (m) hits.push(`${file}: ${r.name} (${m[0]})`);
  }
}

if (hits.length) {
  console.error("check-public failed:\n" + hits.join("\n"));
  process.exit(1);
}
console.log(`check-public: ${files.length} files clean`);
