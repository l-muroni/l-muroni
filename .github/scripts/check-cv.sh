#!/usr/bin/env bash
set -euo pipefail

cd portfolio/cv
for lang in it en; do
  cmp "luca-muroni-cv-${lang}.pdf" "luca-muroni-cv-software-${lang}.pdf"
  for profile in software cloud; do
    pdf="luca-muroni-cv-${profile}-${lang}.pdf"
    pages=$(pdfinfo "$pdf" | awk '/^Pages:/ {print $2}')
    (( pages >= 1 && pages <= 2 ))
    for ((i=1; i<=pages; i++)); do
      content=$(pdftotext -f "$i" -l "$i" "$pdf" -)
      [[ "$content" =~ [[:alpha:]] ]]
    done
    content=$(pdftotext "$pdf" -)
    for expected in "First Point" Techcab ACMI CFT B1; do
      [[ "$content" == *"$expected"* ]]
    done
    if [[ "$lang" == it ]]; then [[ "$content" == *Università* ]]; fi
    echo "$pdf ($pages pages)"
  done
done
