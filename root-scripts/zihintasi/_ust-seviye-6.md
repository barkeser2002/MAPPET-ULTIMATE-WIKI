# zihintasi.js — üst seviye kod

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
        this.rect(cx - hw, cy + dy, hw, 1, light);
        this.rect(cx, cy + dy, hw, 1, dark);
    }
    // y\u00fczey \u00e7izgileri
    var lines = [[-0.45, 0xffffff, 0x70], [0.0, 0xfff7b8, 0x55], [0.45, 0x7a4d00, 0x70]];
    for (i = 0; i < lines.length; i++)
    {
        var yy = Math.round(r * lines[i][0]);
        var w2 = Math.round(r * 0.88 * (Math.abs(lines[i][0]) <= 0.45 ? 1 : 0.55));
        this.rect(cx - w2, cy + yy, w2 * 2, 1, lines[i][1], lines[i][2]);
    }
    this.rect(cx, cy - r, 1, r * 2, 0x7a4d00, 0x60);
    // i\u00e7 parlama + \u0131\u015f\u0131lt\u0131
    this.circle(cx - Math.round(r * 0.25), cy - Math.round(r * 0.3), Math.max(2, Math.round(r * 0.14)), 0xffffff, 0xc0);
    this.circle(cx, cy, Math.round(r * 0.3), 0xffffff, Math.round(0x40 * glow));
    for (i = 0; i < 6; i++)
    {
        var an = i * Math.PI / 3 + 0.4;
        this.rect(cx + Math.round(Math.cos(an) * (r + 10)), cy + Math.round(Math.sin(an) * (r + 10)), 2, 2, 0xfff3a0, Math.round(0xa0 * glow));
    }
};
// enerji halkas\u0131
Pen.prototype.ring = function (cx, cy, R, frac, col, bos)
{
    var n = 120;
    for (var i = 0; i < n; i++)
    {
        var an = -Math.PI / 2 + i * Math.PI * 2 / n;
        var dolu = i / n < frac;
        var x = cx + Math.round(Math.cos(an) * R), y = cy + Math.round(Math.sin(an) * R);
        this.rect(x - 1, y - 1, 3, 3, dolu ? col : bos, dolu ? 0xff : 0x80);
    }
};
Shell.prototype = Object.create(Pen.prototype);
Shell.prototype.constructor = Shell;
Shell.prototype.click = function (id, x, y, w, h, tip)
{
    var k = this.ui.click().id(id);
    k.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);
    if (tip) k.tooltip(tip);
};
```
