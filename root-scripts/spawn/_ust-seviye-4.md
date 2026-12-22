# spawn.js — üst seviye kod

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
        var w = Math.floor(Math.sqrt(r * r - dy * dy));
        this.rect(cx - w, cy + dy, w * 2 + 1, 1, rgb, a);
    }
};
// ye\u015fil alev \u015feridi: taban y'den yukar\u0131 do\u011fru
Pen.prototype.alev = function (x0, x1, base, yukseklik, seed, ust, alt, tersle)
{
    for (var x = x0; x < x1; x += 3)
    {
        var h = yukseklik * (0.45 + 0.55 * Math.abs(Math.sin(x * 0.11 + seed))) * (0.7 + 0.3 * Math.abs(Math.sin(x * 0.29 + seed * 2)));
        var kenar = Math.min(x - x0, x1 - x) / 14;
        h *= clamp(kenar, 0.15, 1);
        this.grad(x, base - Math.round(h), 3, Math.round(h), ust, alt);
        this.rect(x + 1, base - Math.round(h * 0.55), 1, Math.round(h * 0.55), mixc(ust, 0xffffff, 0.45), 0x90);
    }
};
// Necroplasm kafatas\u0131 amblemi: ye\u015fil alevler, kemik kafatas\u0131, yanan g\u00f6zler
Pen.prototype.kafatasi = function (cx, cy, r, frac, aura)
{
    var i;
    // hare
    if (aura)
    {
        this.circle(cx, cy, r + 38, TH.green, 0x0e);
        this.circle(cx, cy, r + 24, TH.green, 0x16);
    }
    // arka alevler (enerjiye g\u00f6re y\u00fckselir)
    var fh = (26 + 52 * frac) * (aura ? 1.25 : 1);
    this.alev(cx - r - 26, cx + r + 26, cy + r * 0.7, fh, 1.3, 0x39ff6e, 0x063a16);
    this.alev(cx - r - 10, cx + r + 10, cy + r * 0.7, fh * 0.72, 3.1, 0xa8ffc0, 0x0f8a3a);
    // kafatas\u0131: kafa
    this.circle(cx, cy - 2, r, 0x9a968a);
    this.circle(cx - 2, cy - 4, r - 2, TH.bone);
    this.circle(cx + 4, cy + 2, r - 8, 0xc8c4b4, 0x60);
    // y\u00fcz yanlar\u0131
    this.rect(cx - r + 4, cy + 8, 8, 16, TH.bone);
    this.rect(cx + r - 12, cy + 8, 8, 16, TH.bone);
    // \u00e7ene
    this.rect(cx - r + 10, cy + r * 0.55, r * 2 - 20, 14, TH.bone);
```
