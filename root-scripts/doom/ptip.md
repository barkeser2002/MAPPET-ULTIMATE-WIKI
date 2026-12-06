# doom.js — ptip() (satır 305)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function ptip(isim)
{
    if (PT[isim] === undefined)
    {
        var t = null;

        try { t = mappet.getParticleType(isim); } catch (err) { t = null; }

        PT[isim] = (t === undefined) ? null : t;
    }

    return PT[isim];
}
```
