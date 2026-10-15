#!/usr/bin/env bash
# Builds the React site, then builds the Zola blog straight into dist/blog,
# so one folder (site/dist) can be deployed to misclassify.org.
set -euo pipefail
cd "$(dirname "$0")"

(cd site && npm ci && npm run build)
(cd blog && RUST_BACKTRACE=full zola build --output-dir ../site/dist/blog)

echo "Done. Deploy site/dist"
