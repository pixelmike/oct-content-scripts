#!/usr/bin/env bash
d="$(dirname "$0")"
exec npx --no-install ts-node --project "$d/tsconfig.json" "$d/content-sdk.ts" "$@"
