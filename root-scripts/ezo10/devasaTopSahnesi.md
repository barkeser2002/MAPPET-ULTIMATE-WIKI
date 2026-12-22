# ezo10.js — devasaTopSahnesi() (satır 521)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](devasaTopSahnesi-2.md)

```javascript
// =====================================================================
//  ANA SAHNE
// =====================================================================
function devasaTopSahnesi(c, p, hedef) {
    var w = c.getWorld();
    var ad = pName(p);

    var p0 = p.getPosition();
    var startX = Number(p0.x);
    var startY = Number(p0.y);
    var startZ = Number(p0.z);
    var zeminY = yuzeyY(w, startX, startZ, startY);
    var tepeY  = zeminY + CONFIG.kalkmaYukseklik;

    var bakYaw = yawHesapla(hedef.x - startX, hedef.z - startZ);
    try { p.setRotation(bakYaw, 0); } catch (eR) {}

    var baseMorph = morphMetni(p);
    var baz = baseMorph ? tabanHazirla(baseMorph) : null;

    var f = 0;
    var fBuyume = CONFIG.kaldırmaSure;
    var fToplam = fBuyume + CONFIG.firlatmaSure;
    var topBaslangic = null;
    var patladi = false;

    snd(w, SES.hazir, startX, zeminY + 2.0, startZ, 1.6, 0.85);
    snd(w, SES.yuksel, startX, zeminY + 1.5, startZ, 1.4, 0.95);

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl) return;

            var curY;
            if (f < fBuyume) {
                var tB = sinirla(f / Math.max(1, fBuyume - 1), 0, 1);
                curY = lerp(zeminY, tepeY, yumusat(tB));

                try {
                    pl.setPosition(startX, curY, startZ);
                    pl.setMotion(0, 0, 0);
                    pl.setFallDistance(0);
                } catch (eP) {}

                if (baz) morphUygula(pl, nbtUret(baz, ikiElPozu(tB, false)));
```
