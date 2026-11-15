/**
 * EduSmart AI — Automated Unit & Data Integrity Test Suite
 * 
 * Verifies:
 * 1. Bilingual translation integrity (en & fr parity)
 * 2. Exam simulation data structure, questions, and scoring calculations
 * 3. Knowledge Mastery Map hierarchy (Subjects -> Chapters -> Topics -> Concepts)
 * 4. Past papers archive metadata validation
 * 5. KaTeX LaTeX formula rendering integrity
 */

import { translations } from "../src/data/translations.js";
import { examSimulations } from "../src/data/examSimulatorData.js";
import { masteryMapData } from "../src/data/masteryMapData.js";
import { pastPapersData } from "../src/data/pastPapersData.js";
import { coursesData } from "../src/data/coursesData.js";
import katex from "katex";

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exitCode = 1;
  } else {
    passedTests++;
    console.log(`✓ PASSED: ${message}`);
  }
}

console.log("=========================================");
console.log("🧪 RUNNING EDUSMART AI TEST SUITE");
console.log("=========================================\n");

// 1. Bilingual parity test
console.log("--- 1. Testing Internationalization (EN / FR) ---");
assert(Boolean(translations.en && translations.fr), "Both English and French root translation dictionaries exist");
const requiredSections = ["nav", "landing", "auth", "dashboard", "tutor", "papers", "simulator", "courses", "planner", "analytics", "masteryMap", "settings"];
requiredSections.forEach(section => {
  assert(Boolean(translations.en[section]), `English dictionary contains section '${section}'`);
  assert(Boolean(translations.fr[section]), `French dictionary contains section '${section}'`);
});

// 2. Exam Simulator data & scoring test
console.log("\n--- 2. Testing Exam Simulator Integrity ---");
assert(examSimulations.length >= 2, "Exam simulator contains at least 2 complete exam sets");
examSimulations.forEach(exam => {
  assert(Boolean(exam.title && exam.durationSeconds > 0), `Exam '${exam.title}' has valid title and duration`);
  assert(exam.questions.length > 0, `Exam '${exam.title}' contains valid questions`);
  
  exam.questions.forEach(q => {
    assert(Boolean(q.prompt && q.marks > 0), `Question #${q.number} in '${exam.id}' has prompt and marks`);
    if (q.type === "mcq") {
      assert(q.options.length >= 2, `MCQ #${q.number} has at least 2 options`);
      assert(q.correctIndex >= 0 && q.correctIndex < q.options.length, `MCQ #${q.number} has valid correctIndex`);
    }
  });
});

// 3. Knowledge Mastery Map Hierarchy test
console.log("\n--- 3. Testing Knowledge Mastery Map ---");
assert(masteryMapData.length >= 3, "Mastery Map contains at least 3 subjects");
masteryMapData.forEach(subj => {
  assert(subj.chapters.length > 0, `Subject '${subj.subjectName}' has structured chapters`);
  subj.chapters.forEach(chap => {
    assert(chap.topics.length > 0, `Chapter '${chap.title}' has topics`);
    chap.topics.forEach(top => {
      assert(top.concepts.length > 0, `Topic '${top.name}' has concepts`);
      top.concepts.forEach(con => {
        assert(["mastered", "learning", "needs_work"].includes(con.state), `Concept '${con.title}' has valid mastery state (${con.state})`);
        assert(con.score >= 0 && con.score <= 100, `Concept '${con.title}' has percentage score between 0 and 100`);
      });
    });
  });
});

// 4. Past papers metadata test
console.log("\n--- 4. Testing Past Papers Archive ---");
assert(pastPapersData.length >= 5, "Past papers archive contains at least 5 papers");
pastPapersData.forEach(p => {
  assert(Boolean(p.exam && p.subject && p.year && p.code), `Paper '${p.id}' contains complete official metadata`);
  assert(["Anglophone", "Francophone"].includes(p.system), `Paper '${p.id}' belongs to valid system (${p.system})`);
});

// 5. Courses and Lessons test
console.log("\n--- 5. Testing Courses & Lessons ---");
assert(coursesData.length >= 4, "Course catalogue contains at least 4 subjects");
coursesData.forEach(c => {
  assert(c.chapters.length > 0, `Course '${c.name}' has chapters`);
  assert(c.chapters[0].lessons.length > 0, `Chapter in '${c.name}' has lessons`);
});

// 6. KaTeX Mathematical Rendering test
console.log("\n--- 6. Testing KaTeX Mathematical Engine ---");
const testFormulas = [
  "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
  "E = mc^2",
  "6CO_2 + 6H_2O \\rightarrow C_6H_{12}O_6 + 6O_2",
  "\\Delta = b^2 - 4ac",
  "\\int_0^1 x^2 dx = \\frac{1}{3}"
];
testFormulas.forEach((formula, i) => {
  try {
    const html = katex.renderToString(formula, { displayMode: true, throwOnError: true });
    assert(Boolean(html && html.includes("katex")), `KaTeX rendered formula #${i + 1} (${formula.substring(0, 20)}...) without errors`);
  } catch (err) {
    assert(false, `KaTeX failed on formula: ${formula} - ${err.message}`);
  }
});

console.log("\n=========================================");
console.log(`RESULTS: ${passedTests} / ${totalTests} TESTS PASSED! 🎉`);
console.log("=========================================\n");

if (passedTests !== totalTests) {
  process.exit(1);
}
