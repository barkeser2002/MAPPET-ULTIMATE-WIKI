# ezo6.js — yakalaVeFirlat() (satır 508)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](yakalaVeFirlat.md) · [sonraki](yakalaVeFirlat-3.md)

```javascript
    var f = 0;
    var firlatildi = false;
    var toplamTick = CONFIG.tutmaSure + CONFIG.firlatmaSure;

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl) return;

            var pNow = pl.getPosition();
            var yawRad = Number(pl.getYaw()) * Math.PI / 180;
            var sagX = -Math.cos(yawRad), sagZ = -Math.sin(yawRad);
            var ileriX = -Math.sin(yawRad), ileriZ = Math.cos(yawRad);
            var kolSign = (kolTarafi === "sol") ? -1 : 1;

            var elX = Number(pNow.x) + ileriX * 0.85 + sagX * 0.42 * kolSign;
            var elY = Number(pNow.y) + 1.32;
            var elZ = Number(pNow.z) + ileriZ * 0.85 + sagZ * 0.42 * kolSign;

            if (f < CONFIG.tutmaSure) {
                // 1. AŞAMA (ORTA HIZ): Saldırgan 1 blok yakında kilitli, vurduğu eli havada, OyuncuAdi kolunu uzatıp tutuyor
                var tTut = sinirla(f / Math.max(1, CONFIG.tutmaSure - 1), 0, 1);

                try {
                    saldiran.setPosition(kilit.x, kilit.y, kilit.z);
                    saldiran.setMotion(0, 0, 0);
                    saldiran.setFallDistance(0);
                    try { saldiran.setRotation(kilit.yaw, 0); } catch (eR2) {}
                } catch (eK) {}

                if (oyuncuBaz) {
                    morphUygula(pl, nbtUret(oyuncuBaz, sahipKolPozu("tutma", tTut, kolTarafi)));
                }
                if (saldiranBaz) {
                    morphUygula(saldiran, nbtUret(saldiranBaz, saldirganElHavadaPozu("tutma", tTut, kolTarafi)));
                }
```
