# NPCPolat.js — durumYaz() (satır 2268)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function durumYaz(uiContext, yazi, renk)
{
    try
    {
        var d = uiContext.get("durum");

        d.label(yazi);
        try { d.color(renk).background(0x88000000); } catch (err) {}
    }
    catch (err) {}
}
```
