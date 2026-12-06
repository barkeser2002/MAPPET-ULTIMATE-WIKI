# doom.js — panelAdim() (satır 3599)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Panel acikken enerji cubuklarini canli tutar (10 tick'te bir)
function panelAdim(c, p, r, w)
{
    var ctx = null;

    try { ctx = p.getUIContext(); } catch (err) { ctx = null; }

    if (!ctx || ctx.isClosed())
    {
        r.panel = false;

        return;
    }

    var g = ctx.get("durum");

    if (!g)
    {
        r.panel = false;

        return;
    }

    panelDurum(g, p, r);
    ctx.sendToPlayer();
}
```
