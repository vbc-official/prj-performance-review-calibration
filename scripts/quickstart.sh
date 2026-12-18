#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="437"
SKILL_SLUG="prj-performance-review-calibration"
REPO_URL="https://github.com/vbc-official/prj-performance-review-calibration.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Rating Scale & Definitions" "Company rating tiers (e.g., 1-4 or 1-5) and level rubric expectations."
  printf '  - %s: %s\n' "Review Period & Scope" "Start/end dates and list of employees/managers in the calibration cohort."
  printf '  - %s: %s\n' "Evidence Inputs" "Self-reviews, peer feedback, OKR attainment, and project delivery records."
  printf '  - %s: %s\n' "Distribution Guidelines" "Expected rating distribution or calibration norms (without forced-ranking quotas unless mandated)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Performance Review Evidence Packet template (OKRs, peer input, full-year timeline)."
  printf '%s\n' "2. [ ] Calibration Session Facilitator Guide and cohort grouping sheet."
  printf '%s\n' "3. [ ] Bias-check audit checklist (recency, leniency, demographic parity)."
  printf '%s\n' "4. [ ] Post-calibration review delivery script and growth plan template."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
