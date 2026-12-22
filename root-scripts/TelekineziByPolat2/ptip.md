# TelekineziByPolat2.js — ptip() (satır 80)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function ptip(ad)
{
    if (PT_ONBELLEK[ad] === undefined)
    {
        var t = null;

        try { t = mappet.getParticleType(ad); } catch (err) { t = null; }

        PT_ONBELLEK[ad] = (t === undefined) ? null : t;
    }

    return PT_ONBELLEK[ad];
}
```
