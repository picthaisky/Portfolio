#!/usr/bin/env bash
# Builds CV / Resume / Proposal (TH+EN): .docx into docs/, PDF into public/downloads/.
# File names come from documentFileName() in src/content/profile.ts, the same function the website links use.
# Requires LibreOffice (soffice) and the Noto Sans + Noto Sans Thai fonts for correct Thai rendering.
set -euo pipefail
cd "$(dirname "$0")/.."

command -v soffice >/dev/null || { echo "soffice (LibreOffice) is required to convert documents to PDF" >&2; exit 1; }

# Generated outputs only; removing them first keeps renamed or dropped documents from lingering.
rm -f docs/*.docx public/downloads/*.pdf
mkdir -p public/downloads

npx tsx scripts/build-docs.ts docs
for f in docs/*.docx; do zip -dq "$f" '*/' >/dev/null 2>&1 || true; done
soffice --headless --convert-to pdf --outdir public/downloads docs/*.docx >/dev/null
ls -1 public/downloads
