# ezo8.js — animasyon() (satır 949)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](animasyon-3.md)

```javascript
        try {
            hedef.setMotion(0, 0, 0);
            hedef.setPosition(
                d.zemin.x,
                d.zemin.y,
                d.zemin.z
            );
        } catch (e) {}

        var P4 = ayagaKalkPoz(standProgress);

        morphUygula(
            hedef,
            nbtUret(d.hedefBaz, P4)
        );

        morphUygula(
            sahip,
            d.sahipBase
        );

        if (standTick === 5 || standTick === 12) {
            var q3 = konum(hedef);

            snd(
                w,
                "block.stone.step",
                q3.x, q3.y, q3.z,
                0.45, 0.8
            );
        }
    }

    // =============================================
    // 5. AŞAMA
    // HER İKİ OYUNCU ORİJİNAL MORPH'A DÖNER
    // =============================================

    else {
        try {
            hedef.setMotion(0, 0, 0);
            hedef.setPosition(
                d.zemin.x,
                d.zemin.y,
                d.zemin.z
            );
        } catch (e) {}

        morphUygula(hedef, d.hedefBase);
        morphUygula(sahip, d.sahipBase);

        durumTemizle(sahip, hedef, d);

        mesaj(sahip, "Oyuncu serbest birakildi.");
        mesaj(hedef, "Bogma etkisi sona erdi.");

        return;
    }

    d.tick++;

    c.scheduleScript(1, function (ctx) {
        animasyon(ctx, d);
    });
}
```
