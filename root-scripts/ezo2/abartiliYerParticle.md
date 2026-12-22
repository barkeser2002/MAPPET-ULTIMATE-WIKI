# ezo2.js — abartiliYerParticle() (satır 171)

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yere değdiğinde patlayan aşırı yoğun yeşil reddust şovu
function abartiliYerParticle(ctx, pl, cx, cy, cz) {
    var ww = ctx.getWorld();
    snd(ww, SES.patla, cx, cy + 0.3, cz, 1.8, 0.75);
    snd(ww, SES.bas, cx, cy + 0.2, cz, 1.4, 0.6);

    // Anında dev yeşil bulut + küreler + sütunlar
    yesil(ww, cx, cy + 0.8, cz, 220, 1.8);
    yesilKure(ww, cx, cy + 1.0, cz, 1.4, 110);
    yesilKure(ww, cx, cy + 1.4, cz, 2.8, 130);
    yesilKure(ww, cx, cy + 1.8, cz, 4.2, 110);

    for (var s = 0; s < 24; s++) {
        var ang = (s / 24) * Math.PI * 2;
        var sx = cx + Math.cos(ang) * 1.8;
        var sz = cz + Math.sin(ang) * 1.8;
        for (var h = 0; h < 10; h++) {
            yesil(ww, sx, cy + 0.1 + h * 0.45, sz, 3, 0.25);
        }
    }

    hafifPatlama(ctx, pl, cx, cy, cz);

    // Genişleyen yeşil şok dalgaları ve sarmal sütunlar
    var dalga = 0;
    ctx.scheduleScript(1, function dalgaDongu(c2) {
        var w2 = c2.getWorld();
        var r1 = 1.2 + dalga * 0.65;
        var r2 = 2.0 + dalga * 0.85;

        yesilHalka(w2, cx, cy + 0.15, cz, r1, 36 + dalga * 4, 0.16);
        yesilHalka(w2, cx, cy + 0.75, cz, r2, 32 + dalga * 3, 0.22);
        yesilHalka(w2, cx, cy + 1.50, cz, r1 * 0.8, 24, 0.25);
        yesil(w2, cx, cy + 1.0, cz, 45, 1.4 + dalga * 0.2);

        if (dalga % 2 === 0) {
            yesilSutunSarmali(w2, cx, cz, cy, cy + 4.5, 1.5 + dalga * 0.15, dalga * 0.5);
        }

        dalga++;
        if (dalga < 18) c2.scheduleScript(1, dalgaDongu);
    });
}
```
