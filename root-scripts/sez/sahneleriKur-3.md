# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 3/14 · [önceki](sahneleriKur-2.md) · [sonraki](sahneleriKur-4.md)

```javascript
    // ---- 3. YARIK ----------------------------------------------------
    sc.push({
        shots: [lineS(P(10, 1.0, gy + 2), P(9, 1.4, gy + 3), [cx, gy + 78, cz], 260)],
        titre: function (t) { return t > 100 ? Math.min(0.5, (t - 100) * 0.004) : 0; },
        olaylar: [
            E(20, function (S, c) { konus(S, c, "hasan", "Gökyüzü bir kumaş gibi yırtıldı. Ardından yeşil bir ışık sızdı. Ve tüm şehir, aynı anda nefesini tuttu."); sesH(S, c, "entity.lightning.thunder", 1, 0.6); }),
            E(100, function (S, c) { konus(S, c, "doom", "Üç yıl boyunca küçük oyuncaklarımla oynadım."); sesH(S, c, "entity.wither.ambient", 1, 0.5); }),
            E(150, function (S, c) {
                baslik(S, c, "§2§lGOD EMPEROR DOOM", "§7Evrenin Efendisi", 10, 60, 20);
                sesH(S, c, "entity.wither.spawn", 1, 0.7); sesH(S, c, "entity.enderdragon.growl", 1, 0.6);
                konus(S, c, "doom", "Üç yıl boyunca sokaklarınızda gezdim, hikâyelerinizi dinledim.");
            }),
            E(215, function (S, c) { konus(S, c, "doom", "Şimdi perdeyi kapatma vakti."); sesH(S, c, "entity.lightning.thunder", 1, 0.5); })
        ],
        her: function (S, c, t, w) {
            yagur_(S, w);
            var rr = 2 + 12 * easeIO(t / 260), rc = [cx, gy + 78, cz], j, a;
            for (j = 0; j < 36; j++) { a = (j / 36) * TAU + t * 0.04; toz(w, rc[0] + Math.cos(a) * rr, rc[1] + Math.sin(a) * rr * 0.4, rc[2] + Math.sin(a) * rr, 0.2, 1.0, 0.4, 1); }
            fx(w, "endRod", rc[0], rc[1], rc[2], 4, rr * 0.3, rr * 0.2, rr * 0.3, 0.02);
            if (t % 22 === 0) {
                var bx = cx + rnd(-20, 20), bz = cz + rnd(-20, 20);
```
