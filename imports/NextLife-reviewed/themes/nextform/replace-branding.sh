#!/usr/bin/env sh
set -eu

PORTAL_DIR="/app/portal/dist"
THEME_DIR="/opt/nextlife-theme"

if [ ! -d "$PORTAL_DIR" ]; then
  echo "[NextForm] Portal directory not found: $PORTAL_DIR" >&2
  exit 1
fi

echo "[NextForm] Applying NextLife branding..."

cp "$THEME_DIR/nextform.css" "$PORTAL_DIR/nextform.css"
cp "$THEME_DIR/nextid-sso.js" "$PORTAL_DIR/nextid-sso.js"
cp "$THEME_DIR/assets/nextform-logo.svg" "$PORTAL_DIR/nextform-logo.svg"
cp "$THEME_DIR/assets/nextform-mark.svg" "$PORTAL_DIR/nextform-mark.svg"

sed -i \
  -e 's#<title>Form.io - Open Source Developer Portal</title>#<title>NextForm Developer Portal</title>#' \
  -e 's#<link rel="icon" href="favicon.png" type="image/x-icon" />#<link rel="icon" href="nextform-mark.svg" type="image/svg+xml" />#' \
  -e 's#</head>#<link rel="stylesheet" href="nextform.css?v=2" /><script src="nextid-sso.js?v=1"></script></head>#' \
  "$PORTAL_DIR/index.html"

sed -i \
  -e 's/logo-formio-horizontal-lightbg\.svg/nextform-logo.svg/g' \
  -e 's/Open Source Developer Portal/NextForm Developer Portal/g' \
  "$PORTAL_DIR/bundle.js"

echo "[NextForm] Branding completed."
