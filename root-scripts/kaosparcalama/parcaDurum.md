# kaosparcalama.js — parcaDurum() (satır 310)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function parcaDurum(rec, i, ph, k, tt)
{
    var P = PARCA[i];
    var yaw = rec.yaw * Math.PI / 180;
    var yy = rec.yTut;                                  // havada tutulan taban y
    var d = P.d, sd = rec.seed;
    var boy = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || 1;
    var ayr = 2.7 * (0.7 + 0.3 * hr(sd, i, 1));
    var sp = [(hr(sd, i, 2) - 0.5) * 3.2, (hr(sd, i, 5) - 0.5) * 2.6, (hr(sd, i, 6) - 0.5) * 3.0];
    var yer = hedefYer(rec, i);
    var c0, c1, r0;

    if (ph === 0)
    {
        // kavrama: par\u00e7alar yerinde, hafif titrer
        var t = Math.sin(tt * 0.9 + i) * 0.015 * k;

        c0 = yerelDunya(rec, yaw, P.c, t, yy, t);

        return { c: c0, r: [yaw, 0, 0] };
    }

    // ayr\u0131lm\u0131\u015f konum (kopma sonu)
    var sepK = (ph === 1) ? ease(k) : 1;
    var off = [d[0] / boy * ayr * sepK, d[1] / boy * ayr * sepK + Math.sin(tt * 0.12 + i * 1.3) * 0.1 * sepK, d[2] / boy * ayr * sepK];
    var spinK = sepK;

    c1 = yerelDunya(rec, yaw, P.c, off[0], yy + off[1], off[2]);
    r0 = [yaw + sp[1] * spinK, sp[0] * spinK, sp[2] * spinK];

    if (ph === 1) return { c: c1, r: r0 };

    // yerdeki hedef
    var lyingYaw = hr(sd, i, 9) * Math.PI * 2;

    if (ph === 2)
    {
        var f = k * k;      // yer\u00e7ekimi h\u0131zlanmas\u0131

        return {
            c: [lerp(c1[0], yer[0], f), lerp(c1[1], yer[1], f), lerp(c1[2], yer[2], f)],
            r: [lerp(r0[0], lyingYaw, f), lerp(r0[1], Math.PI / 2, f), lerp(r0[2], 0, f)]
        };
    }

    // yerde: hafif nabız
    return { c: yer, r: [lyingYaw, Math.PI / 2, 0] };
}
```
