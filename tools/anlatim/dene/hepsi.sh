#!/bin/bash
# Bütün dersleri (ya da verilenleri) dener: dene/hepsi.sh <cevap|bastan> <mas|tel> [ders...]   Sonuç: .gecici/dene/<iş>-<kip>-<ders>.txt
cd "$(dirname "$0")/.."; is=$1; kip=$2; shift 2; mkdir -p .gecici/dene
l=("$@"); [ ${#l[@]} = 0 ] && l=($(ls ders/*.mjs | xargs -n1 basename -s .mjs | grep -v '^ortak$'))
printf '%s\n' "${l[@]}" | KIP=$kip IS=$is xargs -P "${ESZAMAN:-3}" -I{} bash -c 'DERS={} timeout 460 node dene/$IS.cjs $KIP $([ $IS = bastan ] && echo 2) > .gecici/dene/$IS-$KIP-{}.txt 2>&1; echo "$? {} $(tail -1 .gecici/dene/$IS-$KIP-{}.txt | cut -c1-200)"'
