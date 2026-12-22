# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 9/14 · [önceki](sahneleriKur-8.md) · [sonraki](sahneleriKur-10.md)

```javascript
    // ---- 9. VEDA ------------------------------------------------------
    sc.push({
        shots: [orbitS(sx, sy + 3, sz, R2 + 6, 3, 2.0, -0.9, 420)],
        olaylar: [
            E(20, function (S, c) { ayrac(S, c, "SON SÖZLER", "gray"); konus(S, c, "mikail", "Allah'ım', eğer bu son gecemizse... Bu şehri, bu insanları ve küçük kandillerini bağışla."); }),
            E(110, function (S, c) { konus(S, c, "ayse", "Sevgili şehir... Seninle çok güldüm, çok ağladım. Bir gün biri bu hastanede hâlâ ışıkların yandığını görürse, beni orada arasın."); }),
            E(210, function (S, c) { konus(S, c, "cemal", "(telsiz kaydı #1073) Eğer bunu duyan biri varsa... Biz buradaydık. Savaştık. Ve sevdik."); sesH(S, c, "block.note.pling", 1, 0.5); }),
            E(300, function (S, c) { konus(S, c, "defne", "Ben korkmuyorum. Çünkü hepiniz yanımdasınız."); }),
            E(370, function (S, c) { konus(S, c, "hasan", "Fener söndü... Fakat bu kez söndüren ben değildim."); sesH(S, c, "block.fire.extinguish", 1, 0.6); })
        ],
        her: function (S, c, t, w) {
            muzikKutusu(S, c, t, 20, true);
            S.doom.yaw = t * 1.0;
            for (var i = 0; i < 6; i++) fx(w, "snowshovel", S.cam.x + rnd(-10, 10), S.cam.y + rnd(0, 8), S.cam.z + rnd(-10, 10), 1, 0, -0.05, 0, 0.01);
            S.mak.coreR = 3.5 + 0.2 * Math.sin(t * 0.1);
        }
    });
```
