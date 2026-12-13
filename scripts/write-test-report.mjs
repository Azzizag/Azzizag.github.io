// Turns Playwright's JSON results into a small summary the site can display.
// Usage: npx playwright test && node scripts/write-test-report.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const input = "test-results/results.json";
if (!existsSync(input)) {
  console.error(`No ${input} found. Run "npx playwright test" first.`);
  process.exit(1);
}
const raw = JSON.parse(readFileSync(input, "utf8"));

const files = new Map();
let passed = 0, failed = 0, skipped = 0, flaky = 0;

function walk(suite, file) {
  const f = suite.file ?? file;
  for (const spec of suite.specs ?? []) {
    for (const t of spec.tests ?? []) {
      const entry = files.get(f) ?? { file: f, passed: 0, failed: 0, skipped: 0 };
      if (t.status === "skipped") { skipped++; entry.skipped++; }
      else if (t.status === "expected") { passed++; entry.passed++; }
      else if (t.status === "flaky") { passed++; flaky++; entry.passed++; }
      else { failed++; entry.failed++; }
      files.set(f, entry);
    }
  }
  for (const child of suite.suites ?? []) walk(child, f);
}
for (const s of raw.suites ?? []) walk(s, s.file);

const report = {
  date: raw.stats?.startTime ?? new Date().toISOString(),
  durationMs: Math.round(raw.stats?.duration ?? 0),
  passed, failed, skipped, flaky,
  projects: (raw.config?.projects ?? []).map((p) => p.name),
  files: [...files.values()].sort((a, b) => a.file.localeCompare(b.file)),
};
writeFileSync("src/data/test-report.json", JSON.stringify(report, null, 2) + "\n");
console.log(`Wrote src/data/test-report.json: ${passed} passed, ${failed} failed, ${skipped} skipped`);
