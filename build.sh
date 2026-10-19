#!/usr/bin/env bash
# Builds the React site, then builds the Zola blog straight into dist/blog,
# so one folder (site/dist) can be deployed to misclassify.org.
set -euo pipefail
cd "$(dirname "$0")"

echo "=== Zola version check ==="
zola --version
echo "=========================="

(cd site && npm run build)

if [ "${VERCEL_ENV:-}" = "preview" ]; then
  # Preview deployments use root-relative URLs for the blog.
  (cd blog && zola build --base-url /blog/ --output-dir ../site/dist/blog)
else
  (cd blog && zola build --output-dir ../site/dist/blog)
fi

echo "Done. Deploy site/dist"
