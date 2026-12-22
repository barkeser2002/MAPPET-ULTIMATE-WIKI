# zihintasi.js — hedefMorph() (satır 259)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefMorph(h)
{
    var hm = null;

    try { hm = h.getMorph(); } catch (err) { }

    if (hm !== null && hm !== undefined)
    {
        try { return hm.copy(); } catch (e2) { return hm; }
    }

    if (h.isPlayer())
    {
        try { return mappet.createMorph('{Name:"blockbuster.fred",Skin:"' + h.getSkin() + '"}'); } catch (e3) { }
    }

    return null;
}
```
