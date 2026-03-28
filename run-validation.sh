#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# Talky Heads SDK — Integration Documentation Validation Runner
#
# Prerequisites:
#   1. Docs site running:  cd v0-talky-heads-landing-page && npx next dev -p 4000
#   2. Claude Code CLI available in PATH
#
# Usage:
#   bash run-validation.sh                   # run all frameworks
#   bash run-validation.sh react nextjs vue  # run specific frameworks
#
# Each framework gets up to 3 attempts. If the first attempt fails, the docs
# are reviewed and updated before retrying with a fresh agent.
#
# Results are written to results.json in this directory.
# ─────────────────────────────────────────────────────────────────────────────

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
RESULTS_FILE="$SCRIPT_DIR/results.json"
DOCS_URL="http://localhost:4000/docs/integration-examples/avatar"
MAX_ATTEMPTS=3

ALL_FRAMEWORKS=(react typescript nextjs javascript python php vue angular mobile html svelte)

# Use args if provided, otherwise run all
if [ $# -gt 0 ]; then
  FRAMEWORKS=("$@")
else
  FRAMEWORKS=("${ALL_FRAMEWORKS[@]}")
fi

echo "╔══════════════════════════════════════════════════════════════╗"
echo "║  Talky Heads SDK — Integration Doc Validation               ║"
echo "║  Docs URL: $DOCS_URL"
echo "║  Frameworks: ${FRAMEWORKS[*]}"
echo "║  Max attempts per framework: $MAX_ATTEMPTS"
echo "╚══════════════════════════════════════════════════════════════╝"
echo ""

# Check docs server is running
if ! curl -s --max-time 5 "$DOCS_URL" > /dev/null 2>&1; then
  echo "ERROR: Docs server not running at $DOCS_URL"
  echo "Start it with: cd v0-talky-heads-landing-page && npx next dev -p 4000"
  exit 1
fi

echo "Docs server is reachable. Starting validation..."
echo ""

# Initialize results
echo '{}' > "$RESULTS_FILE"

for framework in "${FRAMEWORKS[@]}"; do
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "Testing: $framework"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

  FRAMEWORK_DIR="$SCRIPT_DIR/$framework"
  mkdir -p "$FRAMEWORK_DIR"

  # Count existing attempts
  EXISTING=$(ls -d "$FRAMEWORK_DIR/${framework}_"* 2>/dev/null | wc -l | tr -d ' ')
  ATTEMPT=$((EXISTING + 1))

  if [ "$ATTEMPT" -gt "$MAX_ATTEMPTS" ]; then
    echo "  Skipping — already has $MAX_ATTEMPTS attempts. Delete folders to re-run."
    continue
  fi

  SAMPLE_DIR="$FRAMEWORK_DIR/${framework}_$(printf '%02d' $ATTEMPT)"
  mkdir -p "$SAMPLE_DIR"

  echo "  Attempt $ATTEMPT → $SAMPLE_DIR"
  echo ""

  # The prompt for the fresh agent
  AGENT_PROMPT="You are testing integration documentation for the Talky Heads SDK.

Your task:
1. Fetch the documentation page at: $DOCS_URL
2. On that page, find the '$framework' framework tab/section
3. Following ONLY the instructions from that documentation page, build a simple
   hello-world web application that shows a talking avatar (Barbara) in the browser.
4. Create all files in: $SAMPLE_DIR
5. Install dependencies and try to start the dev server.
6. Report whether the app builds and runs successfully.

IMPORTANT RULES:
- You must ONLY use the documentation at $DOCS_URL as your reference.
- Do NOT look at any other files, repos, or existing implementations.
- Do NOT use prior knowledge of the SDK — pretend you've never seen it before.
- The avatar ID to use is 'Barbara'.
- Create a minimal but complete application.
- After creating the files and installing dependencies, try to start the dev server
  and verify it at least compiles without errors.

Report your result as: SUCCESS or FAILURE with details."

  # In a real run, this would invoke claude-code CLI:
  # claude --print "$AGENT_PROMPT" --allowedTools "WebFetch,Bash,Write,Read"
  #
  # For now, this script documents the process. The actual validation
  # is run interactively from the Claude Code conversation.

  echo "  Agent prompt prepared. Run interactively or via CLI."
  echo ""
done

echo ""
echo "Validation runner complete."
echo "Results: $RESULTS_FILE"
