# spawn.js — üst seviye kod

[← spawn.js](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
    this.rect(cx - r + 10, cy + r * 0.55 + 13, r * 2 - 20, 1, 0x6a665a);
    for (i = 0; i < 7; i++) this.rect(cx - r + 14 + i * Math.round((r * 2 - 28) / 7), cy + r * 0.55 + 3, 2, 10, 0x5a5648);
    // g\u00f6z yuvalar\u0131 + ye\u015fil ate\u015f
    this.circle(cx - r * 0.42, cy - 2, Math.round(r * 0.3) + 4, TH.green, 0x30);
    this.circle(cx + r * 0.42, cy - 2, Math.round(r * 0.3) + 4, TH.green, 0x30);
    this.circle(cx - r * 0.42, cy - 2, Math.round(r * 0.3), 0x020402);
    this.circle(cx + r * 0.42, cy - 2, Math.round(r * 0.3), 0x020402);
    this.circle(cx - r * 0.42, cy - 2, Math.round(r * 0.14), TH.green);
    this.circle(cx + r * 0.42, cy - 2, Math.round(r * 0.14), TH.green);
    this.circle(cx - r * 0.42, cy - 2, Math.max(1, Math.round(r * 0.06)), TH.white);
    this.circle(cx + r * 0.42, cy - 2, Math.max(1, Math.round(r * 0.06)), TH.white);
    // burun
    this.rect(cx - 3, cy + 8, 2, 7, 0x2a2820);
    this.rect(cx + 1, cy + 8, 2, 7, 0x2a2820);
    this.rect(cx - 1, cy + 6, 2, 4, 0x2a2820);
    // \u00e7atlak
    this.rect(cx + 6, cy - r + 3, 1, 9, 0x6a665a);
    this.rect(cx + 7, cy - r + 11, 3, 1, 0x6a665a);
    this.rect(cx + 9, cy - r + 12, 1, 6, 0x6a665a);
    // cehennem ate\u015fi taban\u0131 (turuncu)
    this.alev(cx - r - 30, cx + r + 30, cy + r + 34, 24 + 16 * frac, 5.2, 0xff8a2a, 0x7a1608);
};
// ikonlar
Pen.prototype.ikonOrb = function (cx, cy, r, rgb)
{
    this.circle(cx, cy, r + 4, rgb, 0x24);
    this.circle(cx, cy, r, mixc(rgb, 0x000000, 0.3));
    this.circle(cx, cy, r - 2, rgb);
    this.circle(cx - 2, cy - 2, Math.max(1, Math.round(r * 0.3)), TH.white, 0xe0);
};
Pen.prototype.ikonAlev = function (cx, cy, boy)
{
```
