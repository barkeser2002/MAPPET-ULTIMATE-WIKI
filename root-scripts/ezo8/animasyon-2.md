# ezo8.js — animasyon() (satır 949)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](animasyon.md) · [sonraki](animasyon-3.md)

```javascript
        morphUygula(
            sahip,
            nbtUret(d.sahipBaz, ownerP)
        );

        // Zemine yaklaşınca yeşil enerji dağılır.

        if (tick >= fallEnd - 3 && tick % 2 === 0) {
            yereCarpma(
                w,
                d.zemin.x,
                d.zemin.y,
                d.zemin.z,
                1
            );
        }

        if (tick === fallEnd) {
            yereCarpmaDongu(
                c,
                d.zemin.x,
                d.zemin.y,
                d.zemin.z,
                0
            );

            snd(
                w,
                "entity.player.attack.knockback",
                d.zemin.x,
                d.zemin.y,
                d.zemin.z,
                1,
                0.65
            );
        }
    }

    // =============================================
    // 2. AŞAMA
    // HEDEF YERE OTURUR
    // =============================================

    else if (tick <= sitEnd) {
        var sitTick = tick - sitStart;
        var blend = sitTick / CONFIG.oturmaTick;

        try {
            hedef.setMotion(0, 0, 0);
            hedef.setPosition(
                d.zemin.x,
                d.zemin.y,
                d.zemin.z
            );
        } catch (e) {}

        var fallPose = dusmePozu(fallEnd);
        var sitting = oturmaPozu(sitTick);

        var P2 = pozKarisim(
            fallPose,
            sitting,
            yumusat(blend)
        );

        morphUygula(
            hedef,
            nbtUret(d.hedefBaz, P2)
        );

        morphUygula(
            sahip,
            d.sahipBase
        );
```
