
#!/usr/bin/env bash

# Builds the React site, then builds the Zola blog straight into dist/blog,

# so one folder (site/dist) can be deployed to misclassify.org.

set -euo pipefail

cd "$(dirname "$0")"

(cd site && npm ci && npm run build)

git -C blog/themes/ametrine submodule update --init --recursive

if [ "${VERCEL_ENV:-}" = "preview" ]; then

  # Preview deployments live on a *.vercel.app URL, so use root-relative URLs

  # for the blog instead of the production base_url in blog/config.toml.

  (cd blog && zola build --base-url /blog/ --output-dir ../site/dist/blog --force)

else

  (cd blog && zola build --output-dir ../site/dist/blog --force)

fi

echo "Done. Deploy site/dist"

