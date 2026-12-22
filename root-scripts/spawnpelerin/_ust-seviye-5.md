# spawnpelerin.js — üst seviye kod

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
    this.hat(ox, oy, ox + yon * W0 * 0.38, oy - 20 * pay, 0x050203, 3, 0xff);
    for (i = 0; i < tips.length; i++)
    {
        this.hat(ox + yon * W0 * 0.38, oy - 20 * pay, ox + yon * W0 * tips[i][0], oy + tips[i][1] * pay, 0x050203, 2, 0xff);
    }
    // \u00fcst kenar parlamas\u0131
    for (dx = 0; dx < W0; dx += 3)
    {
        var ff = dx / W0;
        this.rect(yon > 0 ? ox + dx : ox - dx, oy - 50 * Math.sin(ff * Math.PI / 2) * pay, 2, 2, TH.red);
    }
};
// zincir (as\u0131l\u0131) halkalar\u0131
Pen.prototype.zincir = function (x, y, boy)
{
    for (var i = 0; i < boy; i += 5)
    {
        var dikey = (i / 5) % 2 === 0;
        if (dikey)
        {
            this.rect(x - 1, y + i, 4, 6, 0x2a2a30);
            this.rect(x, y + i + 1, 2, 4, TH.steel);
        }
        else
        {
            this.rect(x - 2, y + i + 1, 6, 4, 0x2a2a30);
            this.rect(x - 1, y + i + 2, 4, 2, TH.steel);
        }
    }
};
// sivri diken
Pen.prototype.diken = function (x, y, ang, boy, gen)
{
    for (var i = 0; i < boy; i++)
    {
        var w = Math.max(1, Math.round(gen * (1 - i / boy)));
        this.rect(Math.round(x + Math.cos(ang) * i - w / 2), Math.round(y + Math.sin(ang) * i - w / 2), w, w, i > boy - 3 ? TH.white : (i % 4 < 2 ? 0x080304 : TH.red));
    }
};
// Spawn b\u00fcst\u00fc: form + kost\u00fcm a\u00e7\u0131k m\u0131
Pen.prototype.spawn = function (cx, cy, form, acik, tt)
{
    var i;
    var a = acik ? 0xff : 0x60;
    // arka plan: kanat / pelerin
    if (acik && form === 2)
    {
        this.kanat(cx - 12, cy - 6, -1, 84, 1.0);
        this.kanat(cx + 12, cy - 6, 1, 84, 1.0);
    }
    else if (acik)
    {
        for (i = 0; i < 70; i++)
        {
```
