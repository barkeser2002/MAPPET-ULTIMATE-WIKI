# ceo_poster.js — uiHandler() (satır 586)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  UI HANDLER
// =====================================================================
function uiHandler(c)
{
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = String(ctx.getLast() || "");
    var sid = sidOf(c);

    if (last === "evet")
    {
        p.closeUI();
        openEvet(c, p, sid);
    }
    else if (last === "hayir")
    {
        p.closeUI();
        openEminMisin(c, p, sid);
    }
    else if (last === "eminim")
    {
        p.closeUI();
        kaybet(c, p);
    }
    else if (last === "kapat")
    {
        p.closeUI();
    }
}
```
