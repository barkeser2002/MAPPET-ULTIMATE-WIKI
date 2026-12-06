# doom.js — lanetAdim() (satır 2990)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function lanetAdim(c, p, r, w)
{
    for (var i = r.lanetler.length - 1; i >= 0; i--)
    {
        var L = r.lanetler[i];

        if (r.t >= L.bitis)
        {
            r.lanetler.splice(i, 1);

            continue;
        }

        var gecen = r.t - L.t0;
        var yr = CFG.lanetYaricap * Math.min(1, (gecen + 2) / 10);

        if (gecen % 4 === 0)
        {
            var a = gecen * 0.02;

            cember(w, RENK.koyu, L, YATAY_U, YATAY_V, yr, Math.round(8 + yr * 5), a);
            cember(w, RENK.yesil, L, YATAY_U, YATAY_V, yr * 0.85, Math.round(6 + yr * 4), -a);
            yildiz(w, RENK.yesil, L, YATAY_U, YATAY_V, yr * 0.85, 5, 2, a, Math.max(2, Math.round(yr * 1.6)));
            par(w, "witchMagic", L.x, L.y + 0.3, L.z, 3, yr * 0.4, 0.2, yr * 0.4, 0);
        }

        if (gecen % 10 !== 5) continue;

        var H = cevre(p, r, w, nokta(L.x, L.y + 1, L.z), CFG.lanetYaricap);

        for (var j = 0; j < H.length; j++)
        {
            var q = govde(H[j].e);

            iksirVer(H[j].e, "slowness", 30, CFG.lanetYavas);
            iksirVer(H[j].e, "weakness", 30, 0);
            vur(p, r, H[j].e, CFG.lanetHasar, true);
            par(w, "witchMagic", q.x, q.y, q.z, 4, 0.2, 0.4, 0.2, 0);
        }
    }
}
```
