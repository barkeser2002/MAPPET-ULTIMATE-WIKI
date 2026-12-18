# doom.js — portalAdim() (satır 4989)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalAdim(c, p, r, w)
{
    if (!r.portalA) return;

    // Sahibi baska boyuta gectiyse portallar kapanir
    if (Number(p.getDimension()) !== r.portalA.dim)
    {
        portalKapat(r, null);

        return;
    }

    var cift = r.portalB !== null;

    if (r.t % 2 === 0)
    {
        portalCiz(w, r.portalA, r.t, cift, RENK.yesil);
        if (cift) portalCiz(w, r.portalB, r.t, true, RENK.turkuaz);

        if (r.t % 4 === 0)
        {
            fxPortal(r, w, r.portalA, cift, FXR.yesil);
            if (cift) fxPortal(r, w, r.portalB, true, FXR.turkuaz);
        }
    }

    if (!cift) return;

    if (r.t % 40 === 0)
    {
        for (var k in r.bagisik)
        {
            if (r.bagisik[k] <= r.t) delete r.bagisik[k];
        }
    }

    portalGecir(p, r, w, r.portalA, r.portalB);
    portalGecir(p, r, w, r.portalB, r.portalA);
}
```
