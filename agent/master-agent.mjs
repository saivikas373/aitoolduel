// MASTER TRAFFIC GROWTH AGENT
// Runs every 2-3 days automatically — publishes content, improves SEO, builds traffic
// Setup: node agent/master-agent.mjs --setup-scheduler
// Manual run: node agent/master-agent.mjs

import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { requestIndexing } from "./search-console.mjs";
import { comparisonErrors, generateValid, assertSiteBuilds, commitAndPush } from "./publish-guard.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

// Load .env.agent
const envFile = path.join(ROOT, ".env.agent");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split("\n")) {
    const [key, ...rest] = line.split("=");
    if (key && rest.length) process.env[key.trim()] = rest.join("=").trim();
  }
}

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
// "openrouter/free" is OpenRouter's own router slug — it always resolves
// to whatever free-tier models currently exist, so it doesn't go stale
// the way a specific "<model>:free" slug does when that model rotates
// out of the free lineup.
const MODEL = "openrouter/free";

if (!OPENROUTER_API_KEY) { console.error("❌ Missing OPENROUTER_API_KEY"); process.exit(1); }
if (!GITHUB_TOKEN) { console.error("❌ Missing GITHUB_TOKEN"); process.exit(1); }

const llm = new OpenAI({ apiKey: OPENROUTER_API_KEY, baseURL: "https://openrouter.ai/api/v1" });
const today = new Date().toISOString().split("T")[0];
const STATE_FILE = path.join(__dirname, "agent-state.json");

async function askLLM(prompt, systemInstruction) {
  const messages = [];
  if (systemInstruction) messages.push({ role: "system", content: systemInstruction });
  messages.push({ role: "user", content: prompt });

  const completion = await llm.chat.completions.create({
    model: MODEL,
    messages,
    response_format: { type: "json_object" },
  });
  let text = completion.choices[0].message.content.trim();
  text = text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
  return JSON.parse(extractJson(text));
}

// openrouter/free routes to whichever free model is live at that moment,
// and not all of them honor response_format: json_object — some prepend a
// safety tag or a chatty preamble before the actual JSON. Strip anything
// outside the outermost { } before parsing instead of trusting the model
// to return pure JSON.
function extractJson(text) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) return text;
  return text.slice(start, end + 1);
}

// ─── State management ────────────────────────────────────────────────────────

function getState() {
  if (!fs.existsSync(STATE_FILE)) return { runs: [], publishedComparisons: [], publishedNews: [] };
  return JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
}

function saveState(state) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

// ─── Topic queues ─────────────────────────────────────────────────────────────

const COMPARISON_QUEUE = [
  "claude vs gpt-4o",
  "notion ai vs chatgpt",
  "copilot vs chatgpt",
  "perplexity vs claude",
  "runway vs pika",
  "jasper vs chatgpt",
  "grammarly vs chatgpt",
  "adobe firefly vs midjourney",
  "stable diffusion vs midjourney",
  "google bard vs chatgpt",
  "bing ai vs chatgpt",
  "character ai vs chatgpt",
  "claude vs copilot",
  "gemini vs copilot",
  "chatgpt vs wolfram alpha",
  "notion ai vs jasper",
  "writesonic vs jasper",
  "copy ai vs jasper",
  "claude vs mistral",
  "gpt-4o mini vs claude haiku",
  "chatgpt vs google docs",
  "claude vs cursor",
  "perplexity vs google",
  "sora vs runway",
  "midjourney vs canva ai",
  "chatgpt vs notion",
  "github copilot vs tabnine",
  "claude vs gemini advanced",
  "openai o3 vs claude opus",
  "elevenlabs vs murf ai",
  "synthesia vs heygen",
  "otter ai vs fireflies ai",
  "chatpdf vs claude",
  "zapier ai vs make ai",
  "claude vs llama 3",
  "gpt-4o vs gemini 1.5 pro",
  "cursor vs windsurf",
  "perplexity vs you.com",
  "adobe express vs canva",
  "leonardo ai vs midjourney",
  "descript vs riverside",
  "notebooklm vs chatgpt",
  "grammarly vs quillbot",
  "gamma vs canva",
  "suno vs udio",
  "ideogram vs midjourney",
  "replit vs cursor",
  "bolt vs lovable",
  "deepl vs google translate",
  "clickup ai vs notion ai",
  "fathom vs otter ai",
];

// ─── Repair the field-name mistakes free models commonly make ────────────────

function normalizeComparison(data, slug) {
  data.slug = slug;
  data.canonicalPath = `/compare/${slug}`;
  for (const tool of [data.tool1, data.tool2]) {
    if (typeof tool?.freeTier === "boolean") tool.freeTier = tool.freeTier ? "Yes — free tier available" : "No free tier";
    if (tool && typeof tool.rating === "string") tool.rating = Number.parseFloat(tool.rating);
  }
  const fixSections = (sections) => (Array.isArray(sections) ? sections : []).map((s) => {
    const body = s?.paragraphs ?? s?.content ?? s?.body ?? s?.text;
    return { h2: s?.h2 || s?.heading || s?.sectionTitle || s?.title, paragraphs: Array.isArray(body) ? body : [body] };
  });
  data.introSections = fixSections(data.introSections);
  data.deepDiveSections = fixSections(data.deepDiveSections);
  return data;
}

// ─── Generate & publish comparison ───────────────────────────────────

const topicSlug = (topic) => topic.toLowerCase().trim().replace(/\s+/g, "-");

async function publishComparison(topic) {
  console.log(`\n📝 Publishing comparison: "${topic}"`);

  const [tool1Name, tool2Name] = topic.split(/\s+vs\s+/i).map(s => s.trim());
  const slug = topicSlug(topic);

  const data = await generateValid(async (feedback) => normalizeComparison(await askLLM(
    `Generate ComparisonData JSON for: "${tool1Name} vs ${tool2Name}"\nslug: "${slug}"\ncanonicalPath: "/compare/${slug}"${feedback}`,
    `You are an expert AI tool reviewer. Generate detailed, honest, SEO-optimized comparison data.
Never claim that you or the site tested, tried or measured the tools. If you are not sure of a price or limit, describe it generally and tell readers to check the official site.
Respond with ONLY valid JSON — no markdown. Match this exact structure with these fields:
slug, metaTitle (under 65 chars with 2026), metaDescription (140-160 chars), canonicalPath, h1, verdict, verdictWinner ("tool1"|"tool2"|"tie"),
tool1 and tool2 each with: name, tagline, pricing, freeTier, speed, bestFor, rating (1-5), pros (6-8 items), cons (4-6 items), ctaUrl, ctaLabel,
introSections (1 section: {"h2": string, "paragraphs": 3 strings}), deepDiveSections (3-4 sections, each {"h2": string, "paragraphs": 2-3 strings}), pickTool1 and pickTool2 (each {"heading": string, "reasons": 4-5 strings}),
recommendationSummary (2-3 sentences), faqs (5 objects, each {"question": string, "answer": string}).`
  ), slug), comparisonErrors);

  // Add to comparisons.ts
  const comparisonsPath = path.join(ROOT, "lib", "comparisons.ts");
  let content = fs.readFileSync(comparisonsPath, "utf8");
  const insertPoint = content.lastIndexOf("];");
  content = content.slice(0, insertPoint) + `\n  ${JSON.stringify(data, null, 2).replace(/^/gm, "  ").trim()},\n` + content.slice(insertPoint);
  fs.writeFileSync(comparisonsPath, content);

  // Create page
  const pageDir = path.join(ROOT, "app", "compare", slug);
  fs.mkdirSync(pageDir, { recursive: true });
  fs.writeFileSync(path.join(pageDir, "page.tsx"), `import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ComparisonPage from "@/components/ComparisonPage";
import { getComparison } from "@/lib/comparisons";

const data = getComparison("${slug}")!;

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  openGraph: { title: data.metaTitle, description: data.metaDescription, url: \`https://www.aitoolduel.com\${data.canonicalPath}\`, type: "article" },
  twitter: { card: "summary_large_image", title: data.metaTitle, description: data.metaDescription },
  alternates: { canonical: \`https://www.aitoolduel.com\${data.canonicalPath}\` },
};

export default function Page() {
  if (!data) notFound();
  return <ComparisonPage data={data} />;
}`);

  console.log(`✅ Comparison ready: /compare/${slug}`);
  return slug;
}

// ─── MAIN ────────────────────────────────────────────────────────────────────

if (process.argv[2] === "--setup-scheduler") {
  // Write Windows Task Scheduler script
  const ps1 = `# Auto-run master agent every 2 days
$taskName = "AIToolDuel-MasterAgent"
$nodePath = (Get-Command node).Source
$action = New-ScheduledTaskAction -Execute $nodePath -Argument '"${path.join(ROOT, "agent", "master-agent.mjs").replace(/\\/g, "\\\\")}"' -WorkingDirectory '${ROOT.replace(/\\/g, "\\\\")}'
$trigger1 = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday,Wednesday,Friday -At 8am
$settings = New-ScheduledTaskSettingsSet -ExecutionTimeLimit (New-TimeSpan -Hours 2)
Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger1 -Settings $settings -RunLevel Highest -Force
Write-Host "✅ Master agent scheduled: Mon/Wed/Fri at 8am"`;

  fs.writeFileSync(path.join(__dirname, "setup-master-scheduler.ps1"), ps1);
  console.log("✅ Created setup-master-scheduler.ps1");
  console.log("Run: powershell -ExecutionPolicy Bypass -File agent\\setup-master-scheduler.ps1");
  process.exit(0);
}

// Normal run
console.log(`\n🚀 Master Traffic Agent — ${today}`);
console.log("=".repeat(50));

try {
  const state = getState();
  const topic = COMPARISON_QUEUE.find(
    (t) => !state.publishedComparisons.includes(t) && !fs.existsSync(path.join(ROOT, "app", "compare", topicSlug(t)))
  );

  // News comes only from check-model-launches.mjs, which works from real
  // headlines. An LLM asked for "today's news" without a source invents it.
  if (!topic) {
    console.log("✅ Every queued comparison is published. Add topics to COMPARISON_QUEUE for more.");
    process.exit(0);
  }

  const slug = await publishComparison(topic);
  assertSiteBuilds();

  state.publishedComparisons.push(topic);
  state.runs.push({ date: today, action: "comparison", slug });
  saveState(state);
  commitAndPush(`feat: add comparison - ${topic}`, GITHUB_TOKEN);

  console.log("\n📡 Notifying search engines...");
  await requestIndexing(`/compare/${slug}`);

  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, "published=true\n");
  console.log(`\n✅ Master agent complete! ${state.publishedComparisons.length} comparisons published.`);
} catch (e) {
  console.error("❌ Master agent failed:", e.message);
  process.exit(1);
}
