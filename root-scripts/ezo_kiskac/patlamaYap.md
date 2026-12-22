# ezo_kiskac.js — patlamaYap() (satır 576)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  PATLAMA
// =====================================================================
function patlamaYap(ctx, pl, h, B, zeminY) {
    var ww = ctx.getWorld();
    snd(ww, SES.patla, B.x, B.y, B.z, 3.2, 0.6);
    snd(ww, SES.kirBlok, B.x, B.y, B.z, 2.4, 0.8);
    snd(ww, SES.cam, B.x, B.y, B.z, 2.2, 0.5);
    snd(ww, SES.gok, B.x, B.y, B.z, 2.0, 1.3);
    yesil(ww, B.x, B.y, B.z, 90, 0.5);
    yesilKure(ww, B.x, B.y, B.z, 1.0, 60);
    yesilKure(ww, B.x, B.y, B.z, 2.0, 60);
    if (CONFIG.vanillaPatlama) fx(ww, "hugeexplosion", B.x, B.y, B.z, 2, 0.4, 0.4, 0.4, 0.05);
    for (var i = 0; i < 24; i++) yesil(ww, B.x, zeminY + i * 0.4, B.z, 3, 0.5);
    for (var q = 0; q < 4; q++) yesilHalka(ww, B.x, zeminY + 0.2, B.z, 1.2 + q * 1.4, 22 + q * 6, 0.2);

    var ents = ww.getEntities(B.x, B.y, B.z, CONFIG.patlamaYaricap);
    for (var k = 0; k < ents.size(); k++) {
        var e = ents.get(k);
        if (e.isSame(pl) || !e.isLivingBase()) continue;
        var ep = e.getPosition(), dx = ep.x - B.x, dz = ep.z - B.z, d = Math.sqrt(dx * dx + dz * dz);
        if (d < 0.1) { var ra = Math.random() * Math.PI * 2; dx = Math.cos(ra); dz = Math.sin(ra); d = 1; }
        if (CONFIG.hasar > 0) e.damage(CONFIG.hasar);
        e.addMotion(dx / d * CONFIG.geriItme, 0.7, dz / d * CONFIG.geriItme);
        e.setFallDistance(0);
    }
    patlat(ctx, B.x, zeminY + 0.3, B.z, CONFIG.kirmaYaricap);
    enkazBaslat(ctx, B);
}
```
