# spawnpelerin.js — üst seviye kod

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 7/9 · [önceki](_ust-seviye-6.md) · [sonraki](_ust-seviye-8.md)

```javascript
    this.circle(cx - 8, cy - 7, 7, TH.green, acik ? 0x30 : 0x10);
    this.circle(cx + 8, cy - 7, 7, TH.green, acik ? 0x30 : 0x10);
    for (i = 0; i < 4; i++)
    {
        this.rect(cx - 13 + i * 2, cy - 9 + (i < 2 ? 0 : 0) + Math.round((3 - i) * 0.6), 2, 4 - (i > 2 ? 1 : 0), gz);
        this.rect(cx + 6 + i * 2, cy - 9 + Math.round(i * 0.6), 2, 4 - (i < 1 ? 1 : 0), gz);
    }
    // forma \u00f6zg\u00fc
    if (!acik) return;
    if (form === 0)
    {
        // iki omuzdan sarkan zincirler + g\u00f6\u011fs\u00fcn \u00fczerinde \u00e7apraz
        this.zincir(cx - 42, cy + 28, 52);
        this.zincir(cx + 42, cy + 28, 52);
        this.hat(cx - 40, cy + 28, cx + 8, cy + 66, TH.steel, 2, 0xc0);
        this.hat(cx + 40, cy + 28, cx - 8, cy + 66, TH.steel, 2, 0xc0);
    }
    else if (form === 1)
    {
        // omuz, ba\u015f ve kol dikenleri
        this.diken(cx - 40, cy + 18, -Math.PI * 0.8, 24, 6);
        this.diken(cx + 40, cy + 18, -Math.PI * 0.2, 24, 6);
        this.diken(cx - 32, cy + 20, -Math.PI * 0.62, 20, 5);
        this.diken(cx + 32, cy + 20, -Math.PI * 0.38, 20, 5);
        this.diken(cx - 12, cy - 22, -Math.PI * 0.6, 14, 4);
        this.diken(cx, cy - 25, -Math.PI * 0.5, 17, 4);
        this.diken(cx + 12, cy - 22, -Math.PI * 0.4, 14, 4);
        this.diken(cx - 46, cy + 40, Math.PI, 18, 5);
        this.diken(cx + 46, cy + 40, 0, 18, 5);
        this.diken(cx - 44, cy + 56, Math.PI * 0.9, 14, 4);
        this.diken(cx + 44, cy + 56, Math.PI * 0.1, 14, 4);
    }
    else if (form === 3)
    {
        // sa\u011f kol top
        this.rect(cx + 40, cy + 36, 46, 12, 0x24242a);
        this.rect(cx + 40, cy + 36, 46, 2, TH.steel);
```
