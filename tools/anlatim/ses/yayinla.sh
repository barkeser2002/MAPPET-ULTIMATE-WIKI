#!/bin/bash
# GitHub'daki "yayinla" işi: seslendirilmiş ve henüz siteye çıkmamış dersleri ders/hazir.json sırasıyla main'e koyar, siteyi yeniler.
# Paket hangi çalışmada kaydedilmiş olursa olsun bulunur. Sırada bir ders eksikse sonrakiler onu bekler; o ders bitince bu iş yeniden başlar.
#   yayinla.sh [--bak]   GH_TOKEN ve GITHUB_REPOSITORY gerekir. --bak: ne koyacağını söyler, dokunmaz
set -uo pipefail
cd "$(dirname "$0")/.."; paket=${RUNNER_TEMP:-/tmp}/paketler; C=../../bootcamp/anlatim; bak=${1:-}; mkdir -p "$paket"

# Her dersin en yeni paketi: ad, numara, kayıt zamanı
liste() { for s in 1 2 3 4 5; do gh api "repos/$GITHUB_REPOSITORY/actions/artifacts?per_page=100&page=$s" --jq '.artifacts[]|select((.name|startswith("ders-")) and (.expired|not))|[.name[5:],.id,.created_at]|@tsv' || return 1; done | sort -t$'\t' -k1,1 -k3,3r | awk -F'\t' '!g[$1]++'; }
indir() { [ -d "$paket/$1-$2" ] && return 0; gh api "repos/$GITHUB_REPOSITORY/actions/artifacts/$2/zip" > "$paket/$1.zip" && unzip -q -o "$paket/$1.zip" -d "$paket/$1-$2.yarim" && mv "$paket/$1-$2.yarim" "$paket/$1-$2"; rm -f "$paket/$1.zip"; [ -f "$paket/$1-$2/$1.json" ]; }

[ "$bak" ] || { git config user.name 'github-actions[bot]'; git config user.email '41898282+github-actions[bot]@users.noreply.github.com'; }
for tur in 1 2 3 4 5; do
  [ "$bak" ] || { git fetch -q origin main && git reset -q --hard origin/main; } || { sleep 5; continue; }
  liste > "$paket/liste" || { sleep 5; continue; }
  konan=''; eksik=''
  for s in $(node -p 'JSON.parse(fs.readFileSync("ders/hazir.json")).join(" ")'); do
    IFS=$'\t' read -r _ no zaman < <(grep -P "^$s\t" "$paket/liste") || no=''
    # Yayındaki ders ancak yayınlandıktan sonra yeniden kaydedildiyse değişir
    if git cat-file -e "HEAD:./$C/$s.json" 2>/dev/null; then [ "$no" ] && [ "$(date -d "$zaman" +%s)" -gt "$(git log -1 --format=%ct -- "$C/$s.json")" ] || continue; fi
    [ "$no" ] || { eksik=$s; break; }
    if [ "$bak" ]; then konan="$konan $s"; continue; fi
    indir "$s" "$no" || { echo "::warning::$s paketi inmedi"; eksik=$s; break; }
    rm -rf "${C:?}/$s"; cp -r "$paket/$s-$no/." "$C/"; konan="$konan $s"
  done
  konan=${konan# }; [ "$eksik" ] && echo "Sırada $eksik var, sonrakiler onu bekliyor." | tee -a "${GITHUB_STEP_SUMMARY:-/dev/null}"
  [ "$bak" ] && { echo "Konacak: ${konan:-yok}"; exit 0; }
  git add "$C"; git diff --cached --quiet && { echo 'Yayına girecek yeni ders yok.'; exit 0; }
  git commit -q -m "Bootcamp: sesli dersler hazır ($konan)"
  if git push -q origin HEAD:main; then gh workflow run site.yml --ref main; echo "Yayına giren: $konan" | tee -a "${GITHUB_STEP_SUMMARY:-/dev/null}"; exit 0; fi
  sleep 5
done
echo '::error::Dersler yayına konamadı'; exit 1
