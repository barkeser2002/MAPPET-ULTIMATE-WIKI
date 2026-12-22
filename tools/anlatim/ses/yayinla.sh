#!/bin/bash
# GitHub'daki "yayinla" işi: seslendirme sürerken biten dersleri toplar, ders/hazir.json sırasıyla main'e koyar ve siteyi yeniler.
# Sırada bir ders eksikse sonrakiler onu bekler. Bütün dersler bitince (ya da durunca) çıkar.
#   yayinla.sh '<ders adlarının JSON dizisi>'   GH_TOKEN, GITHUB_REPOSITORY, GITHUB_RUN_ID gerekir
set -uo pipefail
cd "$(dirname "$0")/.."; dersler=$1; paket=${RUNNER_TEMP:-/tmp}/paketler; mkdir -p "$paket"; calisma="repos/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID"
git config user.name 'github-actions[bot]'; git config user.email '41898282+github-actions[bot]@users.noreply.github.com'

topla() {      # yeni paketleri indir
  gh api "$calisma/artifacts?per_page=100" --jq '.artifacts[]|select(.name|startswith("ders-"))|[.id,.name]|@tsv' | while IFS=$'\t' read -r id ad; do
    [ -f "$paket/$ad.zip" ] && continue
    gh api "repos/$GITHUB_REPOSITORY/actions/artifacts/$id/zip" > "$paket/$ad.zip" && unzip -q -o "$paket/$ad.zip" -d "$paket/$ad" || rm -rf "$paket/$ad.zip" "$paket/$ad"
  done
}
koy() {        # sırası gelenleri yayınla
  local konan
  for i in 1 2 3 4; do
    git fetch -q origin main && git reset -q --hard origin/main || return 1
    node ses/plan.mjs --topla "$paket" > /dev/null; git add ../../bootcamp/anlatim
    git diff --cached --quiet && return 0
    konan=$(git diff --cached --name-only | sed -n 's|^bootcamp/anlatim/\(.*\)\.json$|\1|p' | paste -sd' ')
    git commit -q -m "Bootcamp: sesli dersler hazır ($konan)"
    if git push -q origin HEAD:main; then
      gh workflow run site.yml --ref main; echo "Yayına giren: $konan"; echo "- $(date -u +%H:%M) yayına giren: $konan" >> "${GITHUB_STEP_SUMMARY:-/dev/null}"; return 0
    fi
    sleep 5
  done
  return 1
}

while :; do
  kalan=$(gh api "$calisma/jobs?per_page=100&filter=latest" --jq "[.jobs[]|select(.name as \$n|$dersler|index(\$n))]|(($dersler|length)-(map(select(.status==\"completed\"))|length))") || kalan=bilinmiyor
  topla; koy || echo 'Yayın bu turda olmadı, yeniden denenecek'
  [ "$kalan" = 0 ] && break
  sleep 90
done
# Eksik kaldıysa bu iş de kırmızı olsun: "başarısızları yeniden çalıştır" dediğinde ikisi birlikte yeniden çalışır
for d in $(node -p 'JSON.parse(process.argv[1]).join(" ")' "$dersler"); do [ -f "$paket/ders-$d/$d.json" ] || { echo "::error::$d kaydedilemedi, sonraki dersler onu bekliyor"; eksik=1; }; done
exit "${eksik:-0}"
