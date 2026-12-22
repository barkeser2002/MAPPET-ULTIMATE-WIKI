# sonsuzlukeldiveni.js — ptip() (satır 156)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function ptip(ad)
{
    if (PT[ad] === undefined)
    {
        try { PT[ad] = mappet.getParticleType(ad); } catch (err) { PT[ad] = null; }
    }

    return PT[ad];
}
```
