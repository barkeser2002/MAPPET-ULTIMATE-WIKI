# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 6/14 · [önceki](sahneleriKur-5.md) · [sonraki](sahneleriKur-7.md)

```javascript
                var rr = (t - 120) * 0.8;
                for (var j = 0; j < 40; j++) { var a = (j / 40) * TAU + t * 0.2; toz(w, cx + Math.cos(a) * rr, gy + 0.4 + (t - 120) * 0.1, cz + Math.sin(a) * rr, 0.6, 1.0, 0.6, 1); }
            }
            if (t === 150) fx(w, "fireworksSpark", S.cam.x, S.cam.y, S.cam.z, 80, 6, 3, 6, 0.3);
        }
    });

    // ---- 6. EVRENİN ORTASI --------------------------------------------
    sc.push({
        shots: [lineS([sx + 60, sy + 22, sz + 60], [sx + 30, sy + 14, sz + 30], SC, 300)],
        olaylar: [
            E(0, function (S, c) {
                baslik(S, c, "§8§lEVRENİN ORTASI", "§7Zaman burada durdu", 15, 70, 20);
                S.doom = { x: sx, y: sy + 3, z: sz, yaw: 0 }; S.mak.on = true; S.mak.L = 0.0;
                sesH(S, c, "ambient.cave", 1, 0.5);
            }),
            E(20, function (S, c) { konus(S, c, "hasan", "Bildiğimiz hiçbir yerde değildik. Ne gece vardı, ne gündüz. Yalnızca sonsuz bir boşluk... ve ortasında Doom."); }),
            E(110, function (S, c) { konus(S, c, "doom", "Burası evrenin tam ortası. Zamanın başladığı ve bitmesi gereken yer."); }),
            E(190, function (S, c) { konus(S, c, "orhan", "Bu... bu bir makine mi? Hayır... Bu devasa bir tetik! Neyi tetikliyor bu?"); }),
            E(250, function (S, c) { konus(S, c, "doom", "Her şeyi, mühendis. Her şeyi."); sesH(S, c, "entity.wither.ambient", 1, 0.5); })
        ],
        her: function (S, c, t, w) {
            for (var i = 0; i < 8; i++) fx(w, "endRod", S.cam.x + rnd(-60, 60), S.cam.y + rnd(-40, 40), S.cam.z + rnd(-60, 60), 1, 0, 0, 0, 0);
            S.mak.L = sinirla((t - 60) / 240, 0, 1) * 0.45;
            S.doom.yaw = t * 1.5;
```
