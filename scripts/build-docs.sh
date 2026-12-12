#!/usr/bin/env bash
# Builds CV / Resume / Proposal (TH+EN): .docx into docs/, PDF into public/downloads/.
# Requires LibreOffice (soffice) and the Noto Sans + Noto Sans Thai fonts for correct Thai rendering.
set -euo pipefail
cd "$(dirname "$0")/.."
npx tsx scripts/build-docs.ts docs
for f in docs/*.docx; do zip -dq "$f" '*/' >/dev/null 2>&1 || true; done
soffice --headless --convert-to pdf --outdir public/downloads docs/*.docx >/dev/null
ls -1 public/downloads
