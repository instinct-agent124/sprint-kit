#!/usr/bin/env node
// sprintkit: turn a plain JSON spec into a working single-file drill app.
// Usage: node sprintkit.mjs --spec spec.json --out app.html
//
// Why this exists: the expensive part of an exam or training drill app is not
// the app, it is the spec. This takes the spec and gives back something that
// runs offline, stores progress locally, and weights practice toward whatever
// the learner keeps getting wrong. No build step, no dependencies, no network.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

function arg(name, fallback = null) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? fallback : process.argv[i + 1];
}

function fail(msg) {
  console.error(`sprintkit: ${msg}`);
  process.exit(1);
}

function validate(spec) {
  if (!spec || typeof spec !== "object") fail("spec must be a JSON object");
  if (!spec.title) fail("spec.title is required");
  if (!Array.isArray(spec.sections) || spec.sections.length === 0) fail("spec.sections must be a non-empty array");
  if (!Array.isArray(spec.questions) || spec.questions.length === 0) fail("spec.questions must be a non-empty array");

  const sections = new Set(spec.sections);
  spec.questions.forEach((q, i) => {
    const where = `questions[${i}]`;
    if (!sections.has(q.s)) fail(`${where}.s must be one of ${[...sections].join(", ")}`);
    if (typeof q.q !== "string" || !q.q.trim()) fail(`${where}.q must be a non-empty string`);
    if (!Array.isArray(q.o) || q.o.length < 2) fail(`${where}.o must list at least two options`);
    if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.o.length) fail(`${where}.a must index one of its options`);
  });
  return spec;
}

const specPath = arg("spec");
const outPath = arg("out");
if (!specPath || !outPath) fail("usage: node sprintkit.mjs --spec spec.json --out app.html");

let spec;
try {
  spec = JSON.parse(readFileSync(specPath, "utf8"));
} catch (e) {
  fail(`cannot read spec: ${e.message}`);
}
validate(spec);

const template = readFileSync(join(HERE, "app-template.html"), "utf8");
const minutes = Number.isInteger(spec.minutes) ? spec.minutes : 5;

const fill = (tpl, token, value) => tpl.split(token).join(value);

const html = fill(
  fill(
    fill(
      fill(
        fill(template, "__TITLE__", escapeHtml(spec.title)),
        "__SUBTITLE__", escapeHtml(spec.subtitle || "")),
      "__MINUTES__", String(minutes)),
    "__FOOTER__", escapeHtml(spec.footer || "Sample content only. Progress is stored in this browser.")),
  "__SPEC__", JSON.stringify(spec));

writeFileSync(outPath, html);

const bySection = {};
spec.questions.forEach(q => { bySection[q.s] = (bySection[q.s] || 0) + 1; });
console.log(`wrote ${outPath}`);
console.log(`  ${spec.questions.length} questions across ${spec.sections.length} sections: ` +
  spec.sections.map(s => `${s} ${bySection[s] || 0}`).join(", "));
console.log(`  sprint length ${minutes} minutes, single file, no dependencies`);

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
