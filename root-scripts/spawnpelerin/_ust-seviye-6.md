# spawnpelerin.js — üst seviye kod

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
            var wd = 30 + Math.round(i * 0.55);
            var shade = i % 12 < 6 ? 0xa0121a : 0x72090f;
            this.rect(cx - wd, cy + 6 + i, wd * 2, 1, shade);
            this.rect(cx - wd, cy + 6 + i, 2, 1, 0x050203);
            this.rect(cx + wd - 2, cy + 6 + i, 2, 1, 0x050203);
        }
    }
    // g\u00f6vde: omuzlar ve g\u00f6\u011f\u00fcs
    for (i = 0; i < 52; i++)
    {
        var w2 = i < 10 ? 38 + i * 0.6 : 44 - (i - 10) * 0.28;
        this.rect(Math.round(cx - w2), cy + 18 + i, Math.round(w2 * 2), 1, mixc(0x14080a, 0x050203, i / 52), a);
    }
    // omuz zırhı / simbiyot kenarlar\u0131
    this.rect(cx - 46, cy + 18, 22, 8, 0x0a0405, a);
    this.rect(cx + 24, cy + 18, 22, 8, 0x0a0405, a);
    this.rect(cx - 46, cy + 18, 22, 1, TH.red, a);
    this.rect(cx + 24, cy + 18, 22, 1, TH.red, a);
    // g\u00f6\u011f\u00fcs kafatas\u0131 amblemi
    this.circle(cx, cy + 40, 7, 0xe8e0d8, acik ? 0xe0 : 0x40);
    this.rect(cx - 4, cy + 38, 3, 3, 0x050203, a);
    this.rect(cx + 2, cy + 38, 3, 3, 0x050203, a);
    this.rect(cx - 2, cy + 44, 5, 2, 0x050203, a);
    // kırmızı \u015feritler
    this.rect(cx - 2, cy + 18, 4, 52, TH.crimson, acik ? 0x90 : 0x30);
    // bo\u011faz + ba\u015f: maske
    this.rect(cx - 6, cy + 8, 12, 12, 0x0a0405, a);
    this.circle(cx, cy - 6, 20, TH.red, acik ? 0x70 : 0x20);
    this.circle(cx, cy - 6, 19, 0x060304, 0xff);
    this.rect(cx - 15, cy - 20, 30, 6, 0x0c0506);
    // maske ya\u015fartma izleri
    this.rect(cx - 12, cy + 4, 2, 10, TH.red, acik ? 0xc0 : 0x40);
    this.rect(cx + 10, cy + 4, 2, 10, TH.red, acik ? 0xc0 : 0x40);
    // ye\u015fil g\u00f6zler
    var gz = acik ? TH.green : 0x1a5a30;
```
