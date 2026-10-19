
#!/usr/bin/env bash

# Builds the React site, then builds the Zola blog straight into dist/blog,

# so one folder (site/dist) can be deployed to misclassify.org.

set -euo pipefail

cd "$(dirname "$0")"

(cd site && npm ci && npm run build)

echo "===== ZOLA DIAGNOSTICS ====="
pwd
zola --version

echo "===== BLOG FILES ====="
ls -la blog
ls -la blog/themes
ls -la blog/themes/ametrine

echo "===== AMETRINE SUBMODULE STATUS ====="
git -C blog/themes/ametrine submodule status --recursive

echo "===== AMETRINE DEPENDENCY DIRECTORIES ====="
find blog/themes/ametrine -maxdepth 3 -type d -print

echo "===== INITIALIZING AMETRINE DEPENDENCIES ====="
git -C blog/themes/ametrine submodule update --init --recursive

echo "===== BLOG CONFIGURATION ====="
grep -n 'theme\\|base_url' blog/config.toml

if [ "${VERCEL_ENV:-}" = "preview" ]; then

  # Preview deployments live on a *.vercel.app URL, so use root-relative URLs

  # for the blog instead of the production base_url in blog/config.toml.

  (cd blog && zola build --base-url /blog/ --output-dir ../site/dist/blog --force)

else

  (cd blog && zola build --output-dir ../site/dist/blog --force)

fi

echo "Done. Deploy site/dist"
