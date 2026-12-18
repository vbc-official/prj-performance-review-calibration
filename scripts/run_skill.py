#!/usr/bin/env python3
"""Python runner and input validator for prj-performance-review-calibration."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
