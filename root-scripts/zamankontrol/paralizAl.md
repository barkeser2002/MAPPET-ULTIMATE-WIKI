# zamankontrol.js — paralizAl() (satır 681)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function paralizAl(c, e)
{
    var tamamdi = false;

    try
    {
        var po = potion(PARALIZ);

        if (po !== null && po !== undefined) { e.removePotion(po); tamamdi = true; }
    }
    catch (err) {}

    if (!tamamdi)
    {
        try { c.getServer().executeCommand("effect " + e.getUniqueId() + " " + PARALIZ + " 0"); } catch (e2) {}
    }
}
```
