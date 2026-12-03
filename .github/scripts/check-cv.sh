#!/usr/bin/env bash
set -euo pipefail

cd portfolio/cv
for lang in it en; do
  pdf="luca-muroni-cv-${lang}.pdf"
  for profile in software cloud; do
    cmp "$pdf" "luca-muroni-cv-${profile}-${lang}.pdf"
  done
  info=$(pdfinfo "$pdf")
  pages=$(awk '/^Pages:/ {print $2}' <<< "$info")
  (( pages >= 1 && pages <= 2 ))
  [[ "$info" == *"(A4)"* ]]
  for ((i=1; i<=pages; i++)); do
    content=$(pdftotext -f "$i" -l "$i" "$pdf" -)
    [[ "$content" =~ [[:alpha:]] ]]
  done
  content=$(pdftotext "$pdf" -)
  for expected in "First Point" Techcab ACMI CFT B1 TypeScript VMware Keycloak EfficientNetB3; do
    [[ "$content" == *"$expected"* ]]
  done
  if [[ "$lang" == it ]]; then [[ "$content" == *Università* ]]; fi
  echo "$pdf ($pages pages, A4); both profile aliases match."
done
