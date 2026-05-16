#!/usr/bin/env bash
set -euo pipefail

env_name="${1:-}"
if [[ -z "$env_name" ]]; then
  echo "usage: ops/smoke.sh <preview|staging|production>" >&2
  exit 2
fi

if [[ -z "${UP_HEALTHCHECK_URL:-}" ]]; then
  echo "missing required env var: UP_HEALTHCHECK_URL" >&2
  exit 3
fi

status_code="$(curl -sS -o /tmp/statuswatch-smoke-body.txt -w '%{http_code}' "$UP_HEALTHCHECK_URL")"
if [[ "$status_code" != "200" ]]; then
  echo "smoke failed on $env_name: GET /up returned $status_code" >&2
  exit 4
fi

echo "smoke passed on $env_name: GET /up -> 200"
