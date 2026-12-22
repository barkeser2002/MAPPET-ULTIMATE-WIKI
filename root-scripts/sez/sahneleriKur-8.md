# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 8/14 · [önceki](sahneleriKur-7.md) · [sonraki](sahneleriKur-9.md)

```javascript
    // ---- 8. PRANGA ----------------------------------------------------
    sc.push({
        shots: [orbitS(sx, sy + 3, sz, R2 + 9, 2, 0.5, -1.2, 150), lineS(Q(R2 + 3, 1.0, sy + 1.5), Q(R2 - 4, 1.0, sy + 3), SC, 150)],
        olaylar: [
            E(0, function (S, c) { S.kontrol = true; }),
            E(20, function (S, c) { konus(S, c, "doom", "Her ruh bir damla yakıt. Her hatıra bir kıvılcım."); sesH(S, c, "block.beacon.activate", 1, 0.5); }),
            E(90, function (S, c) { konus(S, c, "ayse", "Korkma Defne. Gözlerini kapat... ben buradayım."); }),
            E(150, function (S, c) { konus(S, c, "defne", "Abi, müzik kutusu durdu... Ama ben şarkıyı hâlâ hatırlıyorum."); }),
            E(220, function (S, c) { konus(S, c, "hasan", "O an anladım: Bu makine yalnızca bedenleri değil, şarkıları da yutacaktı."); })
        ],
        her: function (S, c, t, w) {
            muzikKutusu(S, c, t, 16, true);
            S.doom.yaw = t * 1.5;
            for (var i = 0; i < S.oyuncular.length; i++) {
                var o = S.oyuncular[i];
                if (o.px === undefined) continue;
                if (t % 3 === 0) cizgi(w, o.px, o.py + 1.4, o.pz, sx, sy + 7, sz, 1.8, 0.1, 0.6, 0.25);
                var f = ((t * 0.035) + i * 0.137) % 1;
                toz(w, lerp(o.px, sx, f), lerp(o.py + 1.4, sy + 7, f), lerp(o.pz, sz, f), 0.5, 1.0, 0.6, 2);
            }
            S.mak.coreR = 2.7 + 0.8 * easeIO(t / 300);
        }
    });
```
