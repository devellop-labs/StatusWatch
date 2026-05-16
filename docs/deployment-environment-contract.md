# Deployment Environment Contract

## Environments

- `preview`: ephemeral validation
- `staging`: candidate release validation
- `production`: customer traffic

## Required secrets per environment

- `DEPLOY_TARGET`
- `UP_HEALTHCHECK_URL`

## Optional secrets per environment

- `SMOKE_BEARER_TOKEN`
- `ROLLBACK_CHANNEL_WEBHOOK`

## Rules

1. Never reuse production credentials in staging.
2. Production deployments and rollbacks are manual (`workflow_dispatch`).
3. All deploy evidence must include the deployed SHA and smoke result.

## Rollback path

1. Identify last stable SHA.
2. Run `rollback-production` with `stable_sha` and incident reference.
3. Validate smoke (`GET /up`).
4. Record incident and MTTR in issue timeline.
