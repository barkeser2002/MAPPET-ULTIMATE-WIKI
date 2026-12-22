# ezo7.js — doomChokeLoop() (satır 1100)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](doomChokeLoop-2.md)

```javascript
    // ==================================================
    // 3. AŞAMA
    // HEDEF HAVADA ÇIRPINIR
    // DOOM SAĞ ELİNİ HAVADA TUTAR
    // ==================================================

    else {
        var holdTick = t - kaldirmaBitis;

        var P3 = casterHavadaTut(holdTick);

        morphUygula(
            p,
            nbtUret(d.sahipBaz, P3)
        );

        kolEnerjisi(w, p, holdTick, true);

        hedefiYukariAl(
            target,
            d,
            holdTick
        );

        var P4 = hedefHavadaPoz(holdTick);

        morphUygula(
            target,
            nbtUret(d.hedefBaz, P4)
        );

        bogazHalkasi(w, target, holdTick);

        // Boğaz çevresinde hafif enerji hareketi.

        if (holdTick % 4 === 0) {
            var q2 = bogazKonumu(target);

            toz(
                w,
                q2.x + rnd(-0.15, 0.15),
                q2.y + rnd(-0.1, 0.1),
                q2.z + rnd(-0.15, 0.15),
                ACIK_YESIL,
                2
            );
        }

        // İlk hasar 1 saniye sonra gelir.

        if (holdTick > 0 &&
            holdTick % CONFIG.hasarAraligi === 0) {

            try {
                target.damage(CONFIG.hasarSaniyede);
            } catch (damageError) {}

            var q3 = konum(target);

            fx(
                w,
                "damageIndicator",
                q3.x, q3.y + 1.1, q3.z,
                2,
                0.2, 0.2, 0.2,
                0.02
            );
        }
    }

    d.tick++;

    c.scheduleScript(1, function (ctx) {
        doomChokeLoop(ctx, d);
    });
}
```
