# zamankontrol.js — paralizVer() (satır 663)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function paralizVer(c, e)
{
    var tamamdi = false;

    try
    {
        var po = potion(PARALIZ);

        if (po !== null && po !== undefined) { e.applyPotion(po, DONMA_SURESI_TICK, 255, true); tamamdi = true; }
    }
    catch (err) {}

    if (!tamamdi)
    {
        try { c.getServer().executeCommand("effect " + e.getUniqueId() + " " + PARALIZ + " " + DONMA_SURESI_TICK + " 255 true"); } catch (e2) {}
    }
}
```
