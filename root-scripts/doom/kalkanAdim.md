# doom.js — kalkanAdim() (satır 4267)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkanAdim(c, p, r, w)
{
    if (!r.kalkan) return;

    r.tech = Math.max(0, r.tech - CFG.kalkanBedel / 20);
    r.sonT = r.t;

    var m = govde(p);
    var yr = CFG.kalkanYaricap;

    if (r.tech <= 0)
    {
        // Enerji bitti: kalkan parcalanir
        kalkanKapat(p, r);
        bekle(r, yetBul("kalkan"), CFG.kalkanKirilma);
        kure(w, RENK.beyaz, m, yr, 40);
        fxKalkanKir(r, w, m, yr);
        par(w, "fireworksSpark", m.x, m.y, m.z, 40, 0.8, 0.8, 0.8, 0.25);
        efekt(w, "kalkan_kir", m);
        bildir(p, "\u00a7cKalkan kirildi");

        return;
    }

    var gecen = r.t - r.kalkanT;

    if (gecen % 20 === 0) iksirVer(p, "resistance", 40, 3);
    if (gecen % 10 === 0) fxKalkan(p, r, w, yr);
    // Gorunum: kure + sirayla cizilen uc altigen kusak
    if (gecen % 4 === 0)
    {
        var sira = Math.floor(gecen / 4) % 3;
        var yuk = (sira - 1) * yr * 0.6;
        var cap = sira === 1 ? yr : yr * 0.8;

        kure(w, RENK.yesil, m, yr, 8);
        yildiz(w, RENK.acik, nokta(m.x, m.y + yuk, m.z), YATAY_U, YATAY_V, cap, 6, 1, r.t * 0.02 + sira * 0.5, 3);
    }

    // Yaklasani geri it
    if (gecen % 4 === 2)
    {
        var L = cevre(p, r, w, m, yr + 0.6);

        for (var i = 0; i < L.length; i++)
        {
            var q = govde(L[i].e);

            it(L[i].e, m, CFG.kalkanItme, 0.25);
            kure(w, RENK.beyaz, nokta(ara(m.x, q.x, 0.7), ara(m.y, q.y, 0.7), ara(m.z, q.z, 0.7)), 0.3, 5);
            fxKalkanVurus(r, w, nokta(ara(m.x, q.x, 0.7), ara(m.y, q.y, 0.7), ara(m.z, q.z, 0.7)));
        }

        if (L.length > 0) efekt(w, "kalkan_vurus", m, 0.6, 1.4);
    }
}
```
