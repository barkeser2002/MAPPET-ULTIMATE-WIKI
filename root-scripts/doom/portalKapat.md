# doom.js — portalKapat() (satır 4877)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalKapat(r, w)
{
    var L = [r.portalA, r.portalB];

    for (var i = 0; i < L.length; i++)
    {
        if (!L[i] || !w) continue;

        kure(w, RENK.acik, L[i], CFG.portalYaricap, 20);
        efekt(w, "portal_kapa", L[i]);
    }

    r.portalA = null;
    r.portalB = null;
    r.bagisik = {};
}
```
