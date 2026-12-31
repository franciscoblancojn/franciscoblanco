#!/usr/bin/env bash
# PreToolUse(Bash): commit/push nunca son automáticos. Exige confirmación humana cada vez.
cmd=$(jq -r '.tool_input.command // ""')
if printf '%s' "$cmd" | grep -Eq '(^|[;&|(]|\s)git(\s+-[^ ]+(\s+[^ -][^ ]*)?)*\s+(commit|push)\b|\bgh\s+pr\s+(merge|close)\b'; then
  jq -n '{hookSpecificOutput:{hookEventName:"PreToolUse",permissionDecision:"ask",permissionDecisionReason:"Regla del proyecto: no se hace commit ni push automáticamente. Confirma solo si Francisco lo pidió explícitamente."}}'
fi
exit 0
