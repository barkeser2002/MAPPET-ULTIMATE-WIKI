# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 5/14 · [önceki](sahneleriKur-4.md) · [sonraki](sahneleriKur-6.md)

```javascript
            E(335, function (S, c) { konus(S, c, "doom", "Gelin... Hepiniz benimsiniz artık."); })
        ],
        her: function (S, c, t, w) {
            yagmur(S, w, 10);
            if (S.doom.y > gy + 3) S.doom.y = lerp(gy + 30, gy + 3, easeIO(t / 80));
            S.doom.yaw = t * 2;
            if (t % 5 === 0 && t > 40) {
                for (var i = 0; i < S.oyuncular.length; i++) { var o = S.oyuncular[i]; if (o.px !== undefined) cizgi(w, S.doom.x, S.doom.y + 2, S.doom.z, o.px, o.py + 1.5, o.pz, 1.5, 0.2, 1.0, 0.35); }
            }
            for (var j = 0; j < 4; j++) fx(w, "happyVillager", cx + rnd(-R0, R0), gy + rnd(0, 3), cz + rnd(-R0, R0), 1, 0, 0, 0, 0);
        }
    });

    // ---- 5. SESSİZLİK -------------------------------------------------
    sc.push({
        shots: [orbitS(cx, gy + 2, cz, R0 + 3, 1.2, 2.0, 1.4, 200)],
        titre: function (t) { return t > 150 ? 0.3 : 0; },
        olaylar: [
            E(20, function (S, c) { konus(S, c, "hasan", "Kimse çığlık atmadı. Yalnızca yağmurun sesi vardı."); }),
            E(80, function (S, c) { konus(S, c, "defne", "Abi... neden kimse konuşmuyor? Abi?"); sesH(S, c, "block.note.bell", 1, 0.7); }),
            E(130, function (S, c) { konus(S, c, "doom", "Evrenin ortasına, benim makinemin başına götürüyorum sizi."); }),
            E(150, function (S, c) {
                S.cisim = "sahne"; S.kontrol = false;
                sesH(S, c, "block.portal.travel", 1, 0.6); sesH(S, c, "entity.endermen.teleport", 1, 0.5);
            })
        ],
        her: function (S, c, t, w) {
            yagmur(S, w, 8);
            if (S.doom) S.doom.yaw = t * 2;
            if (t > 120) {
```
