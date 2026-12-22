# ezo9.js — iskeletCikarSahnesi() (satır 534)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](iskeletCikarSahnesi.md) · [sonraki](iskeletCikarSahnesi-3.md)

```javascript
    snd(w, SES.tp, doomX, doomY + 1.0, doomZ, 1.5, 1.0);
    snd(w, SES.kilit, kilitPos.x, kilitPos.y + 1.0, kilitPos.z, 1.4, 0.85);
    yesil(w, doomX, doomY + 1.0, doomZ, 55, 1.0);
    yesilHalka(w, kilitPos.x, kilitPos.y + 0.2, kilitPos.z, 1.35, 24, 0.12);

    var doomBase = morphMetni(p);
    var doomBaz = doomBase ? tabanHazirla(doomBase) : null;
    var hedefBase = morphMetni(h);
    var iskeletMorph = iskeletMorfuOlustur();

    var f = 0;
    var fEnerji        = CONFIG.enerjiSure;
    var fSaplama       = fEnerji + CONFIG.saplamaSure;
    var fCikarma       = fSaplama + CONFIG.cikarmaSure;
    var fSolTutGotur   = fCikarma + CONFIG.solTutGoturSure;
    var fSolFirlat     = fSolTutGotur + CONFIG.solFirlatSure;
    var fIskeletFirlat = fSolFirlat + CONFIG.iskeletFirlatSure;
    var fToplam        = fIskeletFirlat + CONFIG.bayginSure;

    var iskeletPos = { x: kilitPos.x, y: kilitPos.y + 1.0, z: kilitPos.z };
    var solFirlatildi = false;
    var bayginKonum = { x: kilitPos.x, y: kilitPos.y, z: kilitPos.z };
    var iskeletBaslangic = null;
    var iskeletYokOldu = false;

    c.scheduleScript(1, function dongu(ctx) {
        try {
            var ww = ctx.getWorld();
            var pl = ctx.getServer().getPlayer(ad);
            if (!pl) return;

            var pp = pl.getPosition();
            var yawRad = Number(pl.getYaw()) * Math.PI / 180;
            var ileriX = -Math.sin(yawRad), ileriZ = Math.cos(yawRad);
            var sagX   = -Math.cos(yawRad), sagZ   = -Math.sin(yawRad);
            var solX   = -sagX, solZ = -sagZ;
```
