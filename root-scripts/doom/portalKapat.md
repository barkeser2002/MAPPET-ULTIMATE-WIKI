# doom.js — portalKapat() (satır 2767)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalKapat(r, w)
{
    var L = [r.portalA, r.portalB];

    for (var i = 0; i < L.length; i++)
    {
        if (!L[i] || !w) continue;

        kure(w, RENK.acik, L[i], CFG.portalYaricap, 20);
        ses(w, "block.fire.extinguish", L[i], 0.6, 1.4);
    }

    r.portalA = null;
    r.portalB = null;
    r.bagisik = {};
}
```
