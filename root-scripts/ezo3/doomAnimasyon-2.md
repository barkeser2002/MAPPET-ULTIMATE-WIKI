# ezo3.js — doomAnimasyon() (satır 1141)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](doomAnimasyon.md)

```javascript
            snd(
                w,
                "entity.blaze.shoot",
                hand3.x, hand3.y, hand3.z,
                1.3, 0.6
            );

            enerjiTopu(
                c,
                d.targetName,
                hand3
            );
        }
    }

    // 4. AŞAMA: KOLU GERİ TOPLA

    else if (t <= bitis) {
        var returnTick = t - atisBitis;

        P = pozToparla(
            returnTick / CONFIG.toparlanmaTick
        );
    }

    // BİTİŞ: ORİJİNAL MORPH

    else {
        morphUygula(p, d.original);

        delete AKTIF_KISILER[oyuncuAdi];
        return;
    }

    // P.tb daima 1 olmalı.
    // Mevcut CustomPose değerleri korunur.

    P.tb = 1;

    morphUygula(
        p,
        nbtUret(d.baz, P)
    );

    d.tick++;

    c.scheduleScript(1, function (ctx) {
        doomAnimasyon(ctx, oyuncuAdi, token, d);
    });
}
```
