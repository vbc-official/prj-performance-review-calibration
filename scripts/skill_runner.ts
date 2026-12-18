import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "437",
  "slug": "prj-performance-review-calibration",
  "title": "Conducting Bias-Checked Performance Reviews and Calibration Sessions",
  "description": "Runs fair, evidence-based performance review cycles and cross-team calibration sessions that neutralize recency bias, rating inflation, and inconsistent manager standards.",
  "category": "Operations, Projects & Leadership",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Rating Scale & Definitions",
      "detail": "Company rating tiers (e.g., 1-4 or 1-5) and level rubric expectations."
    },
    {
      "field": "Review Period & Scope",
      "detail": "Start/end dates and list of employees/managers in the calibration cohort."
    },
    {
      "field": "Evidence Inputs",
      "detail": "Self-reviews, peer feedback, OKR attainment, and project delivery records."
    },
    {
      "field": "Distribution Guidelines",
      "detail": "Expected rating distribution or calibration norms (without forced-ranking quotas unless mandated)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Collect Multi-Source Evidence Across the Full Period",
      "actions": [
        "Gather self-assessments, 360 peer feedback, and project/OKR outcomes covering all months of the cycle.",
        "Prompt managers to review early-cycle achievements to counter recency bias."
      ]
    },
    {
      "stepTitle": "Draft Preliminary Ratings Anchored to Level Rubrics",
      "actions": [
        "Score each employee against their specific level expectations ('What' results + 'How' behaviors).",
        "Flag promotion nominations separately from performance ratings (past performance != next-level readiness)."
      ]
    },
    {
      "stepTitle": "Facilitate Structured Calibration Sessions",
      "actions": [
        "Group discussions by career level (e.g., all L4s together) rather than by manager.",
        "Start with outliers (top ratings and low ratings) and promotion cases, requiring 2-3 concrete evidence points per case."
      ]
    },
    {
      "stepTitle": "Run Bias and Consistency Audits",
      "actions": [
        "Check for manager leniency/severity bias, gender/demographic skews, or penalties for remote/part-time staff.",
        "Ensure identical behaviors receive identical ratings across different teams."
      ]
    },
    {
      "stepTitle": "Finalize Reviews and Deliver Developmental Conversations",
      "actions": [
        "Update written reviews to reflect calibrated ratings and clear next-cycle growth priorities.",
        "Separate the performance feedback delivery from compensation/bonus announcement if possible for clarity."
      ]
    }
  ],
  "rules": [
    "Level-First Rule: calibrate peers at the same level together so a strong L3 is not compared against L5 expectations.",
    "Evidence Rule: no 'Exceeds' or 'Needs Improvement' rating passes calibration without 2+ dated, cross-verified examples.",
    "Promotion Gate: promotion requires demonstrating consistent next-level scope for >= 6 months, not just excelling at current level."
  ],
  "pitfalls": [
    "Allowing the loudest or most articulate manager to win higher ratings for their team during calibration.",
    "Evaluating an entire 12-month cycle based on one high-profile launch in the final month.",
    "Surprising an employee with a low rating in the annual review that was never mentioned in 1:1s."
  ],
  "checklist": [
    "Performance Review Evidence Packet template (OKRs, peer input, full-year timeline).",
    "Calibration Session Facilitator Guide and cohort grouping sheet.",
    "Bias-check audit checklist (recency, leniency, demographic parity).",
    "Post-calibration review delivery script and growth plan template."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
