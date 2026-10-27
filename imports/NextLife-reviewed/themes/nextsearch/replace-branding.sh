#!/usr/bin/env sh
set -eu

ROOT="/usr/share/opensearch-dashboards"

# Replace visible product strings in built Dashboards UI assets.
# This intentionally targets frontend/static text only. Lowercase technical
# keys such as opensearch.hosts and opensearchDashboards.branding are not changed.
find "$ROOT" \
  \( -path "$ROOT/data" -o -path "$ROOT/logs" \) -prune -o \
  -type f \
  \( -name "*.js" -o -name "*.json" -o -name "*.html" -o -name "*.css" -o -name "*.txt" -o -name "*.md" \) \
  -print | while IFS= read -r file; do
    sed -i \
      -e 's/OpenSearch Dashboards/NextSearch Dashboards/g' \
      -e 's/OpenSearch dashboards/NextSearch dashboards/g' \
      -e 's/OpenSearch dashboard/NextSearch dashboard/g' \
      -e 's/OpenSearch Dashboard/NextSearch Dashboard/g' \
      -e 's/OpenSearch/NextSearch/g' \
      "$file" 2>/dev/null || true
  done
