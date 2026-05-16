#!/usr/bin/env bash
set -euo pipefail

env_name="${1:-}"
release_sha="${2:-}"

if [[ -z "$env_name" || -z "$release_sha" ]]; then
  echo "usage: ops/deploy.sh <preview|staging|production> <sha>" >&2
  exit 2
fi

case "$env_name" in
  preview|staging|production) ;;
  *)
    echo "invalid environment: $env_name" >&2
    exit 2
    ;;
esac

required_vars=(DEPLOY_TARGET UP_HEALTHCHECK_URL)
for var in "${required_vars[@]}"; do
  if [[ -z "${!var:-}" ]]; then
    echo "missing required env var: $var" >&2
    exit 3
  fi
done

mkdir -p .deploy/releases .deploy/state

release_file=".deploy/releases/${release_sha}.txt"
printf 'env=%s\nsha=%s\ndeployed_at=%s\n' "$env_name" "$release_sha" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" > "$release_file"

printf '%s\n' "$release_sha" > ".deploy/state/${env_name}-current"
cp "$release_file" ".deploy/state/${env_name}-last-release"

echo "deployed sha $release_sha to $env_name (target=$DEPLOY_TARGET)"
