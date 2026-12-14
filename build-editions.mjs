import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const dir = "C:\\Users\\Richard\\.gemini\\antigravity\\scratch\\toefl-masterbook";

const jsFiles = [
  "data/curriculum-meta.js",
  "data/part1-foundation.js",
  "data/part2-tenses.js",
  "data/part3-verbs.js",
  "data/part4-clauses.js",
  "data/part5-mastery-exam.js",
  "widgets.js",
  "app.js"
];

// 1. Verify JS execution & data integrity in a sandboxed VM context
const sandbox = {
  window: { location: { search: "" }, addEventListener: () => {}, scrollTo: () => {} },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  document: {
    readyState: "loading",
    addEventListener: () => {},
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null
  },
  setTimeout,
  clearInterval,
  setInterval
};
vm.createContext(sandbox);

for (const rel of jsFiles) {
  const full = path.join(dir, rel);
  const code = fs.readFileSync(full, "utf8");
  vm.runInContext(code, sandbox, { filename: rel });
}

const chapters = sandbox.window.TOEFL_CHAPTERS;
const meta = sandbox.window.TOEFL_META;
const exam = sandbox.window.TOEFL_DIAGNOSTIC_EXAM;

if (!Array.isArray(chapters) || chapters.length !== 16) {
  throw new Error(`Expected 16 chapters (Bab 0..15), got ${chapters?.length}`);
}
if (!Array.isArray(meta.tensesData) || meta.tensesData.length !== 16) {
  throw new Error(`Expected 16 tenses, got ${meta.tensesData?.length}`);
}

let totalSections = 0;
let totalTables = 0;
let totalDrills = 0;
let totalFlashcards = 0;

for (const ch of chapters) {
  totalSections += ch.sections.length;
  for (const s of ch.sections) {
    if (s.table) totalTables++;
  }
  for (const d of ch.drills || []) {
    totalDrills++;
    if (typeof d.answer !== "number" || d.answer < 0 || d.answer >= d.options.length) {
      throw new Error(`Invalid drill answer in ${ch.id}: ${d.q}`);
    }
  }
  totalFlashcards += (ch.flashcards || []).length;
}

for (const q of exam) {
  if (typeof q.answer !== "number" || q.answer < 0 || q.answer >= q.options.length) {
    throw new Error(`Invalid exam answer #${q.num}`);
  }
}

console.log(JSON.stringify({
  status: "VALIDATED_OK",
  chapters: chapters.length,
  tenses: meta.tensesData.length,
  sections: totalSections,
  tables: totalTables,
  chapterDrills: totalDrills,
  examQuestions: exam.length,
  totalPracticeQuestions: totalDrills + exam.length,
  flashcards: totalFlashcards
}, null, 2));

// 2. Bundle 100% Standalone Single-File Interactive HTML
const css = fs.readFileSync(path.join(dir, "styles.css"), "utf8");
const indexHtml = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const combinedJs = jsFiles
  .map(rel => `/* === ${rel} === */\n` + fs.readFileSync(path.join(dir, rel), "utf8"))
  .join("\n\n");

let standaloneHtml = indexHtml
  .replace('<link rel="stylesheet" href="styles.css">', () => `<style>\n${css}\n</style>`)
  .replace(
    /<!-- Sequential Curriculum & Engine Scripts -->[\s\S]*?<\/body>/,
    () => `<script>\n${combinedJs}\n</script>\n</body>`
  );

const standalonePath = path.join(dir, "TOEFL-Masterbook-Interaktif.html");
fs.writeFileSync(standalonePath, standaloneHtml, "utf8");
console.log("Wrote single-file interactive HTML:", standalonePath, `(${Math.round(fs.statSync(standalonePath).size / 1024)} KB)`);

// 3. Create temporary print-forced HTML so headless Edge exports the entire 16-chapter book to PDF cleanly
const printForcedCss = css + `\n
  /* Force print layout even before print media query triggers */
  .top-header, .mode-bar, .app-shell, dialog { display: none !important; }
  #print-book-container { display: block !important; max-width: 900px; margin: 0 auto; }
`;
let printSourceHtml = indexHtml
  .replace('<link rel="stylesheet" href="styles.css">', () => `<style>\n${printForcedCss}\n</style>`)
  .replace(
    /<!-- Sequential Curriculum & Engine Scripts -->[\s\S]*?<\/body>/,
    () => `<script>\n${combinedJs}\nwindow.dispatchEvent(new Event('beforeprint'));\n</script>\n</body>`
  );

const printSourcePath = path.join(dir, "_pdf_render_source.html");
fs.writeFileSync(printSourcePath, printSourceHtml, "utf8");
console.log("Prepared PDF render source:", printSourcePath);
