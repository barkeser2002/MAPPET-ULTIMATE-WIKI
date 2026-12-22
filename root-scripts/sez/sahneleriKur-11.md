# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 11/14 · [önceki](sahneleriKur-10.md) · [sonraki](sahneleriKur-12.md)

```javascript
            if (t > 100) { cizgi(w, d.x, d.y + 1, d.z, sx, sy + 7, sz, 1.0, 0.9, 1.0, 0.7); fx(w, "endRod", d.x, d.y + 1, d.z, 4, 0.4, 0.4, 0.4, 0.05); }
            var rr = 3 + (t / 420) * 24;
            for (i = 0; i < 48; i++) { a = (i / 48) * TAU - t * 0.06; toz(w, sx + Math.cos(a) * rr, sy + 0.3, sz + Math.sin(a) * rr, 1.0, 0.85, 0.2, 1); }
            S.mak.coreR = 3.7 + 3.0 * easeIO(t / 420);
            S.mak.hiz = 0.03 + 0.05 * (t / 420);
            S.mak.k = [1.0, 1.0, 0.6];
            if (t % 40 === 0) sesH(S, c, "block.beacon.ambient", 1, 0.6);
        }
    });

    // ---- 11. SEZON BİTTİ (aşırı yüklenme) ------------------------------
    sc.push({
        shots: [orbitS(sx, sy + 7, sz, 22, 6, 0, 3.0, 300)],
        titre: function (t) { return 0.15 + t * 0.003; },
        olaylar: [
            E(20, function (S, c) { konus(S, c, "hasan", "Makine, uyuyan bir canavar gibi nefes aldı. Sonra bağırdı."); sesH(S, c, "entity.wither.spawn", 1, 0.5); }),
            E(100, function (S, c) { baslik(S, c, "§c§l3", "", 0, 22, 0); sesH(S, c, "block.note.pling", 1, 0.8); }),
            E(140, function (S, c) { baslik(S, c, "§c§l2", "", 0, 22, 0); sesH(S, c, "block.note.pling", 1, 1.0); }),
            E(180, function (S, c) { baslik(S, c, "§4§l1", "", 0, 22, 0); sesH(S, c, "block.note.pling", 1, 1.3); }),
            E(215, function (S, c) { konus(S, c, "doom", "Evren Yok Oldu..."); sesH(S, c, "entity.enderdragon.growl", 1, 0.5); }),
            E(230, function (S, c) { baslik(S, c, "§4§l0", "", 0, 50, 10); sesH(S, c, "entity.generic.explode", 1, 0.5); })
        ],
        her: function (S, c, t, w) {
            S.mak.hiz = 0.08 + t * 0.0015;
```
