# ezo8.js — animasyon() (satır 949)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](animasyon-2.md) · [sonraki](animasyon-4.md)

```javascript
        if (sitTick % 4 === 0) {
            var q = konum(hedef);

            fx(
                w, "cloud",
                q.x, q.y + 0.1, q.z,
                2,
                0.15, 0.1, 0.15,
                0.01
            );
        }
    }

    // =============================================
    // 3. AŞAMA
    // HEDEF YERDE OTURUP NEFES TOPLAR
    // =============================================

    else if (tick <= sitHoldEnd) {
        var holdTick = tick - sitEnd;

        try {
            hedef.setMotion(0, 0, 0);
            hedef.setPosition(
                d.zemin.x,
                d.zemin.y,
                d.zemin.z
            );
        } catch (e) {}

        var P3 = oturmaPozu(holdTick);

        morphUygula(
            hedef,
            nbtUret(d.hedefBaz, P3)
        );

        morphUygula(
            sahip,
            d.sahipBase
        );

        // Nefes alıp verme efekti.

        if (holdTick % 5 === 0) {
            var q2 = konum(hedef);

            fx(
                w, "cloud",
                q2.x, q2.y + 1.25, q2.z,
                1,
                0.08, 0.05, 0.08,
                0.01
            );
        }
    }

    // =============================================
    // 4. AŞAMA
    // HEDEF YAVAŞÇA AYAĞA KALKAR
    // =============================================

    else if (tick <= standEnd) {
        var standTick = tick - sitHoldEnd;
        var standProgress = standTick / CONFIG.ayagaKalkmaTick;
```
