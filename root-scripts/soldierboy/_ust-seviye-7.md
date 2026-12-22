# soldierboy.js — üst seviye kod

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 7/9 · [önceki](_ust-seviye-6.md) · [sonraki](_ust-seviye-8.md)

```javascript
    this.circle(cx, cy, R - 12, 0x07090f);
    this.circle(cx, cy, R - 14, 0x0e1320);
    this.circle(cx, cy, R - 18, kritik ? 0x2a0a0e : 0x101a14, 0xff);
    // radyasyon isareti (siyah kontur + sari)
    var tr = Math.round((R - 22) * (0.92 + pulse * 0.06));
    this.trefoil(cx, cy, tr + 2, 0x000000, 0xff);
    this.trefoil(cx, cy, tr, kritik ? TH.red : mixc(0xffd400, 0xff8a1a, frac * 0.6), 0xff);
    this.circle(cx, cy, Math.round(tr * 0.14), 0x000000, 0xff);
    // parlama
    this.circle(cx, cy, tr + 6, kritik ? TH.red : TH.yellow, Math.round(0x10 + 0x18 * frac));
};
// Geiger yarim kadran
Pen.prototype.geiger = function (cx, cy, R, frac)
{
    var i;
    for (i = 0; i <= 40; i++)
    {
        var f = i / 40;
        var an = Math.PI + f * Math.PI;
        var renk = f < 0.4 ? TH.green : (f < 0.75 ? TH.yellow : TH.red);
        this.rect(cx + Math.round(Math.cos(an) * R), cy + Math.round(Math.sin(an) * R), 2, 2, f <= frac ? renk : 0x2a3148, 0xff);
    }
    for (i = 0; i <= 10; i++)
    {
        var a2 = Math.PI + i * Math.PI / 10;
        var l = i % 5 === 0 ? 7 : 4;
        for (var j = 0; j < l; j++) this.rect(cx + Math.round(Math.cos(a2) * (R - 3 - j)), cy + Math.round(Math.sin(a2) * (R - 3 - j)), 1, 1, TH.dim, 0xb0);
    }
    // ibre
    var na = Math.PI + frac * Math.PI;
    for (i = 0; i <= R - 6; i++) this.rect(cx + Math.round(Math.cos(na) * i), cy + Math.round(Math.sin(na) * i), 2, 2, TH.red, 0xff);
    this.circle(cx, cy, 4, 0x2a3148, 0xff);
    this.circle(cx, cy, 2, TH.red, 0xff);
};
// Bilesik V sisesi
Pen.prototype.sise = function (x, y, seviye, parla)
{
    this.circle(x + 8, y + 22, 22, TH.vial, parla ? 0x28 : 0x10);
    this.rect(x + 3, y + 4, 10, 4, 0x6a6e84);
```
