# itaatamasyali.js — ptip() (satır 130)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function ptip(ad)
{
    if (PTIP[ad] === undefined)
    {
        try { PTIP[ad] = mappet.getParticleType(ad); } catch (e) { PTIP[ad] = null; }
    }

    return PTIP[ad];
}
```
