# ezo7.js — doomChokeLoop() (satır 1100)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](doomChokeLoop.md) · [sonraki](doomChokeLoop-3.md)

```javascript
        bogazHalkasi(w, target, t);

        if (t === 1) {
            var q = konum(p);

            snd(
                w,
                "block.beacon.activate",
                q.x, q.y, q.z,
                0.8, 0.75
            );
        }
    }

    // ==================================================
    // 2. AŞAMA
    // DOOM ELİNİ BİR ANDA KALDIRIR
    // HEDEF HAVAYA ÇIKAR
    // ==================================================

    else if (t < kaldirmaBitis) {
        var liftTick = t - kaldirmaBaslangic;

        var P2 = casterAniKaldir(
            liftTick / CONFIG.aniKaldirmaTick
        );

        morphUygula(
            p,
            nbtUret(d.sahipBaz, P2)
        );

        var progress = yumusat(
            liftTick / CONFIG.aniKaldirmaTick
        );

        try {
            target.setPosition(
                d.targetStart.x,
                d.targetStart.y + CONFIG.havayaKaldirma * progress,
                d.targetStart.z
            );

            target.setMotion(0, 0, 0);
            target.setFallDistance(0);
        } catch (e) {}

        morphUygula(
            target,
            nbtUret(d.hedefBaz, hedefHavadaPoz(liftTick))
        );

        var hand2 = kolEnerjisi(w, p, t, true);

        enerjiToplama(w, p, t);
        bogazHalkasi(w, target, t);

        if (liftTick === 1) {
            snd(
                w,
                "entity.endermen.teleport",
                d.targetStart.x,
                d.targetStart.y,
                d.targetStart.z,
                1.1, 0.55
            );
        }
    }
```
