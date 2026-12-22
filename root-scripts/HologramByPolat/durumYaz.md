# HologramByPolat.js — durumYaz() (satır 261)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function durumYaz(uiContext, yazi, renk)
{
    try
    {
        var d = uiContext.get("durum");

        d.label(yazi);
        try { d.color(renk); } catch (err) {}
    }
    catch (err) {}
}
```
