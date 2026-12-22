# KezarAda.js — cancelEvent() (satır 778)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function cancelEvent(c)
{
    try { if (c.cancel) { c.cancel(); return; } } catch (e1) {}
    try { if (c.setCanceled) { c.setCanceled(true); return; } } catch (e2) {}
    try { if (c.setCancelled) { c.setCancelled(true); return; } } catch (e3) {}
    try
    {
        var ev = c.getEvent ? c.getEvent() : null;
        if (ev && ev.setCanceled) ev.setCanceled(true);
        if (ev && ev.setCancelled) ev.setCancelled(true);
    }
    catch (e4) {}
}
```
