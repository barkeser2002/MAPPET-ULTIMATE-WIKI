# doom.js — iksir() (satır 1558)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function iksir(isim)
{
    if (IKSIR[isim] === undefined)
    {
        var t = null;

        try { t = mappet.getPotion(isim); } catch (err) { t = null; }

        IKSIR[isim] = (t === undefined) ? null : t;
    }

    return IKSIR[isim];
}
```
