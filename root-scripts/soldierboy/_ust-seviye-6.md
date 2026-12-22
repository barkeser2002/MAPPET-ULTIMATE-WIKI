# soldierboy.js — üst seviye kod

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
            {
                var d = Math.sqrt(x * x + y * y);
                var ang = (Math.atan2(y, x) * 180 / Math.PI + 90 + 360) % 72;
                var fi = Math.min(ang, 72 - ang);
                var rs = R * (1 - 0.62 * (fi / 36));
                on = d <= rs;
            }
            if (on && x0 === null) x0 = x;
            if (!on && x0 !== null) { this.rect(cx + x0, cy + y, x - x0, 1, rgb, a); x0 = null; }
        }
    }
};
// reaktor cekirdegi: dolan halka + radyasyon isareti + Geiger kadrani
Pen.prototype.reaktor = function (cx, cy, R, frac, pulse)
{
    var i;
    var n = 72;
    var kritik = frac >= 0.999;
    // hare
    this.circle(cx, cy, R + 16, kritik ? TH.red : TH.green, kritik ? 0x18 : 0x0e);
    this.circle(cx, cy, R + 8, kritik ? TH.red : TH.yellow, 0x14);
    // dis halka (doluluk)
    for (i = 0; i < n; i++)
    {
        var an = -Math.PI / 2 + i * Math.PI * 2 / n;
        var f = i / n;
        var dolu = f < frac;
        var renk = f < 0.4 ? mixc(0x9cff2e, 0xffd400, f / 0.4) : (f < 0.75 ? mixc(0xffd400, 0xff8a1a, (f - 0.4) / 0.35) : mixc(0xff8a1a, 0xff2a2a, (f - 0.75) / 0.25));
        this.rect(cx + Math.round(Math.cos(an) * R) - 2, cy + Math.round(Math.sin(an) * R) - 2, 5, 5, dolu ? renk : 0x1c2230, 0xff);
        if (dolu) this.rect(cx + Math.round(Math.cos(an) * (R + 4)) - 1, cy + Math.round(Math.sin(an) * (R + 4)) - 1, 2, 2, renk, 0x70);
    }
    // olcek cizgileri
    for (i = 0; i <= 10; i++)
    {
        var a2 = -Math.PI / 2 + i * Math.PI * 2 / 10;
        var r0 = R - 7 - (i % 5 === 0 ? 3 : 0);
        this.rect(cx + Math.round(Math.cos(a2) * r0), cy + Math.round(Math.sin(a2) * r0), 2, 2, TH.dim, 0xa0);
    }
    // ic disk
```
