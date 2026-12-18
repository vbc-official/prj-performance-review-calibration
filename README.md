# Conducting Bias-Checked Performance Reviews and Calibration Sessions (Đánh giá hiệu suất và điều phối phiên Calibration không thiên kiến)

> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-performance-review-calibration` | **License:** MIT

- **EN:** Runs fair, evidence-based performance review cycles and cross-team calibration sessions that neutralize recency bias, rating inflation, and inconsistent manager standards.
- **VI:** **Đánh giá hiệu suất và điều phối phiên Calibration không thiên kiến** - Vận hành chu kỳ đánh giá hiệu suất dựa trên bằng chứng và phiên hiệu chuẩn liên nhóm nhằm triệt tiêu thiên kiến gần đây, lạm phát điểm số và sự lệch chuẩn giữa các quản lý.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Conducting Bias-Checked Performance Reviews and Calibration Sessions** (**Đánh giá hiệu suất và điều phối phiên Calibration không thiên kiến**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Preparing mid-year or annual performance evaluations across multiple managers and teams.
- Running a calibration meeting where managers debate ratings for peers at the same career level.
- Eliminating rating drift where lenient managers give everyone top scores while strict managers penalize strong performers.

**Sample Prompts (EN / VI):**
- *"Use `prj-performance-review-calibration` to execute Conducting Bias-Checked Performance Reviews and Calibration Sessions for my current project."*
- *"Áp dụng skill `prj-performance-review-calibration` (Đánh giá hiệu suất và điều phối phiên Calibration không thiên kiến) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Conducting Bias-Checked Performance Reviews and Calibration Sessions."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Evaluate sustained performance across the entire review period against level expectations, not just the last 4 weeks (recency bias).
- Calibrate managers to a shared rubric before finalizing ratings and compensation links.
- Every rating above or below 'Meets Expectations' requires concrete, comparative evidence.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Rating Scale & Definitions** | Company rating tiers (e.g., 1-4 or 1-5) and level rubric expectations. |
| **Review Period & Scope** | Start/end dates and list of employees/managers in the calibration cohort. |
| **Evidence Inputs** | Self-reviews, peer feedback, OKR attainment, and project delivery records. |
| **Distribution Guidelines** | Expected rating distribution or calibration norms (without forced-ranking quotas unless mandated). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Rating Scale & Definitions": "<Company rating tiers (e.g., 1-4 or 1-5) and leve>",
  "Review Period & Scope": "<Start/end dates and list of employees/managers i>",
  "Evidence Inputs": "<Self-reviews, peer feedback, OKR attainment, and>",
  "Distribution Guidelines": "<Expected rating distribution or calibration norm>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Collect Multi-Source Evidence Across the Full Period
  - Gather self-assessments, 360 peer feedback, and project/OKR outcomes covering all months of the cycle.
  - Prompt managers to review early-cycle achievements to counter recency bias.

### Step 2: Draft Preliminary Ratings Anchored to Level Rubrics
  - Score each employee against their specific level expectations ('What' results + 'How' behaviors).
  - Flag promotion nominations separately from performance ratings (past performance != next-level readiness).

### Step 3: Facilitate Structured Calibration Sessions
  - Group discussions by career level (e.g., all L4s together) rather than by manager.
  - Start with outliers (top ratings and low ratings) and promotion cases, requiring 2-3 concrete evidence points per case.

### Step 4: Run Bias and Consistency Audits
  - Check for manager leniency/severity bias, gender/demographic skews, or penalties for remote/part-time staff.
  - Ensure identical behaviors receive identical ratings across different teams.

### Step 5: Finalize Reviews and Deliver Developmental Conversations
  - Update written reviews to reflect calibrated ratings and clear next-cycle growth priorities.
  - Separate the performance feedback delivery from compensation/bonus announcement if possible for clarity.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Level-First Rule: calibrate peers at the same level together so a strong L3 is not compared against L5 expectations.
- Evidence Rule: no 'Exceeds' or 'Needs Improvement' rating passes calibration without 2+ dated, cross-verified examples.
- Promotion Gate: promotion requires demonstrating consistent next-level scope for >= 6 months, not just excelling at current level.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Allowing the loudest or most articulate manager to win higher ratings for their team during calibration.
- [!] Evaluating an entire 12-month cycle based on one high-profile launch in the final month.
- [!] Surprising an employee with a low rating in the annual review that was never mentioned in 1:1s.

### Verification Checklist
- [ ] Performance Review Evidence Packet template (OKRs, peer input, full-year timeline).
- [ ] Calibration Session Facilitator Guide and cohort grouping sheet.
- [ ] Bias-check audit checklist (recency, leniency, demographic parity).
- [ ] Post-calibration review delivery script and growth plan template.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/prj-performance-review-calibration.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\prj-performance-review-calibration` (Windows) or `~/.gemini/config/plugins/prj-performance-review-calibration` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/prj-performance-review-calibration/` into `.agents/skills/prj-performance-review-calibration` or `.claude/skills/prj-performance-review-calibration`.

### Repository Layout / Cấu trúc tệp
```text
prj-performance-review-calibration/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/prj-performance-review-calibration/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
