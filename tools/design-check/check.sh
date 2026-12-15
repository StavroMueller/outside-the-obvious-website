#!/usr/bin/env bash
# Design gate for DESIGN.md: one search per named rule, one FAIL block per rule that matches.
set -u
cd "$(dirname "$0")/../.."

STYLES="src/App.css src/index.css"
SCRIPTS="src"
failed=0

report() {
  local rule="$1" matches="$2"
  if [ -n "$matches" ]; then
    echo "FAIL  $rule"
    echo "$matches" | sed 's/^/      /'
    failed=1
  fi
}

outside_root() {
  awk 'FNR==1{inroot=0} /^:root[[:space:]]*\{/{inroot=1} {if(!inroot) print FILENAME":"FNR": "$0} inroot && /\}/{inroot=0}' $STYLES
}

report "Tokens only: color literal outside :root" \
  "$(outside_root | grep -E '#[0-9a-fA-F]{3,8}\b|rgba?\(' ; grep -rnE "['\"]#[0-9a-fA-F]{3,8}['\"]|rgba?\(" $SCRIPTS --include=*.js)"

report "One face, inherited from body: font-family named outside body" \
  "$(awk '/\{/{selector=$0} /font-family/ && $0 !~ /inherit/ && selector !~ /^body[[:space:]]*\{/ { print FILENAME":"FNR": "$0 }' $STYLES ; grep -rnE 'fontFamily' $SCRIPTS --include=*.js)"

report "The One Ground Rule: gradient, glow, blur or frosted glass" \
  "$(grep -nE 'gradient\(|backdrop-filter|blur\(|text-shadow' $STYLES)"

report "The Square Rule: a corner that is not 0" \
  "$(grep -nE 'border-radius' $STYLES | grep -vE 'border-radius:[[:space:]]*0;' ; grep -rnE 'borderRadius' $SCRIPTS --include=*.js)"

report "The Flat Rule: a shadow" \
  "$(grep -nE 'box-shadow' $STYLES | grep -vE 'box-shadow:[[:space:]]*none;' ; grep -rnE 'boxShadow' $SCRIPTS --include=*.js)"

report "The Floor Rule: a size in px, or under 0.85rem" \
  "$(grep -nE 'font-size:[^;]*[0-9]px' $STYLES ; grep -nE 'font-size:[[:space:]]*0?\.([0-7][0-9]*|8[0-4]?)rem' $STYLES ; grep -rnE "fontSize: '0?\.([0-7][0-9]*|8[0-4]?)rem'|fontSize: '[0-9.]+px'" $SCRIPTS --include=*.js)"

ACCENT_ROLES=':focus-visible|\.skip-link|\.poem-link|\.home-copy a|\.print-room-inquire-link|\.cta-button-accent'
report "The Rationed Accent Rule: accent outside its three roles" \
  "$(awk -v roles="$ACCENT_ROLES" '/\{/{selector=$0} /var\(--accent/{ if (selector !~ roles) print FILENAME":"FNR": "selector" ... "$0 }' $STYLES)"

if [ "$failed" -eq 0 ]; then
  echo "GATE PASS"
fi
exit "$failed"
