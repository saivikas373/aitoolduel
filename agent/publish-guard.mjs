// Stops malformed AI output from reaching the live site.
import { execSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO_REMOTE = "saivikas373/aitoolduel";

const isText = (v) => typeof v === "string" && v.trim().length > 0;
const isTextList = (v, min) => Array.isArray(v) && v.length >= min && v.every(isText);

function checkSections(errors, label, sections, min) {
  if (!Array.isArray(sections) || sections.length < min) {
    errors.push(`${label}: needs at least ${min} section(s)`);
    return;
  }
  sections.forEach((s, i) => {
    if (!isText(s?.h2)) errors.push(`${label}[${i}].h2 is missing`);
    if (!isTextList(s?.paragraphs, 1)) errors.push(`${label}[${i}].paragraphs must be a non-empty list of text`);
  });
}

function checkFaqs(errors, faqs) {
  if (!Array.isArray(faqs) || faqs.length < 3) {
    errors.push("faqs: needs at least 3 entries");
    return;
  }
  faqs.forEach((f, i) => {
    if (!isText(f?.question) || !isText(f?.answer)) errors.push(`faqs[${i}] must be an object with question and answer`);
  });
}

const SLUG = /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/;

export function comparisonErrors(d) {
  const errors = [];
  for (const key of ["metaTitle", "metaDescription", "canonicalPath", "h1", "verdict", "recommendationSummary"]) {
    if (!isText(d?.[key])) errors.push(`${key} is missing`);
  }
  if (!SLUG.test(d?.slug ?? "")) errors.push("slug is invalid");
  if (!["tool1", "tool2", "tie"].includes(d?.verdictWinner)) errors.push('verdictWinner must be exactly "tool1", "tool2" or "tie"');
  for (const tool of ["tool1", "tool2"]) {
    const t = d?.[tool];
    for (const key of ["name", "tagline", "pricing", "freeTier", "speed", "bestFor", "ctaLabel"]) {
      if (!isText(t?.[key])) errors.push(`${tool}.${key} must be text`);
    }
    if (!/^https:\/\//.test(t?.ctaUrl ?? "")) errors.push(`${tool}.ctaUrl must be an https URL`);
    if (typeof t?.rating !== "number" || t.rating < 1 || t.rating > 5) errors.push(`${tool}.rating must be a number from 1 to 5`);
    if (!isTextList(t?.pros, 3)) errors.push(`${tool}.pros must be a list of text`);
    if (!isTextList(t?.cons, 3)) errors.push(`${tool}.cons must be a list of text`);
  }
  for (const pick of ["pickTool1", "pickTool2"]) {
    if (!isText(d?.[pick]?.heading) || !isTextList(d?.[pick]?.reasons, 3)) errors.push(`${pick} must be an object with heading and a list of reasons`);
  }
  checkSections(errors, "introSections", d?.introSections, 1);
  checkSections(errors, "deepDiveSections", d?.deepDiveSections, 3);
  checkFaqs(errors, d?.faqs);
  return errors;
}

export function articleErrors(a) {
  const errors = [];
  for (const key of ["title", "metaTitle", "metaDescription", "category", "badge", "summary"]) {
    if (!isText(a?.[key])) errors.push(`${key} is missing`);
  }
  if (!SLUG.test(a?.slug ?? "")) errors.push("slug is invalid");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a?.date ?? "") || Number.isNaN(Date.parse(a.date))) errors.push("date must be YYYY-MM-DD");
  checkSections(errors, "sections", a?.sections, 3);
  checkFaqs(errors, a?.faqs);
  return errors;
}

// Free models often get the shape wrong once and right the next time.
export async function generateValid(generate, findErrors, attempts = 4) {
  let feedback = "";
  for (let i = 1; i <= attempts; i++) {
    let errors;
    try {
      const data = await generate(feedback);
      errors = findErrors(data);
      if (errors.length === 0) return data;
    } catch (e) {
      errors = [e.message];
    }
    console.log(`⚠️  Attempt ${i}/${attempts} rejected: ${errors.slice(0, 6).join("; ")}`);
    feedback = `\n\nYour previous answer was rejected. Fix these problems: ${errors.slice(0, 12).join("; ")}`;
  }
  throw new Error(`No valid content after ${attempts} attempts — nothing was published`);
}

export function discardChanges() {
  execSync("git checkout -- app lib && git clean -fdq app lib", { cwd: ROOT });
}

export function assertSiteBuilds() {
  console.log("🏗️  Building the site before publishing...");
  try {
    execSync("npm run build", { cwd: ROOT, stdio: "pipe", maxBuffer: 64 * 1024 * 1024 });
  } catch (e) {
    const output = `${e.stdout ?? ""}${e.stderr ?? ""}`.slice(-3000);
    discardChanges();
    throw new Error(`Site build failed — nothing was published\n${output}`);
  }
}

export function commitAndPush(message, token) {
  const run = (cmd) => execSync(cmd, { cwd: ROOT, stdio: "pipe" });
  run(`git config user.email "agent@aitoolduel.com"`);
  run(`git config user.name "AI Agent"`);
  run("git add app lib agent/agent-state.json");
  if (!run("git diff --cached --name-only").toString().trim()) return;
  execSync("git commit -q -F -", { cwd: ROOT, input: message, stdio: ["pipe", "pipe", "pipe"] });
  try {
    run(`git push "https://saivikas373:${token}@github.com/${REPO_REMOTE}.git" HEAD:main`);
  } catch (e) {
    throw new Error(`Push to GitHub failed: ${String(e.stderr ?? "").replaceAll(token, "***").trim()}`);
  }
  console.log("✅ Pushed to GitHub — Vercel deploying...");
}
