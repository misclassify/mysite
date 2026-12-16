#!/usr/bin/env bash

# Builds the React site, then builds the Zola blog straight into dist/blog,
# so one folder (site/dist) can be deployed to misclassify.org.
set -euo pipefail

cd "$(dirname "$0")"

(cd site && npm ci && npm run build)

if [ "${VERCEL_ENV:-}" = "preview" ]; then
  # Preview deployments live on a *.vercel.app URL, so use root-relative URLs
  # for the blog instead of the production base_url in blog/config.toml.
  (cd blog && zola build --base-url /blog/ --output-dir ../site/dist/blog --force)
else
  (cd blog && zola build --output-dir ../site/dist/blog --force)

  # Root sitemap.xml: the homepage plus every blog URL from Zola's sitemap (skipping /page/N pagination).
  {
    echo '<?xml version="1.0" encoding="UTF-8"?>'
    echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    echo '  <url><loc>https://misclassify.org/</loc></url>'
    awk '/<url>/{b=""} {b=b $0 "\n"} /<\/url>/{ if (b !~ /\/blog\/page\//) printf "%s", b }' site/dist/blog/sitemap.xml
    echo '</urlset>'
  } > site/dist/sitemap.xml
fi

echo "Done. Deploy site/dist"
