# Darklord.js — handleMessageClick() (satır 353)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleMessageClick(c, p, ctx, point, data)
{
    if (inside(point, 380, 5, 18, 18) || inside(point, 274, 112, 116, 24))
    {
        p.closeUI();
        return;
    }

    if (inside(point, 146, 112, 116, 24))
    {
        openTelepathyMenu(c, p);
        return;
    }

    if (!inside(point, 18, 112, 116, 24)) return;

    var selected = "";
    try { selected = String(p.getStates().getString(SELECTED_TARGET_KEY) || ""); } catch (e1) {}

    var target = selected === GENERAL_TARGET_ID ? generalTarget() : roleById(selected);
    if (!target)
    {
        p.send(TAG + "\u00a7cHedef secimi kayboldu.");
        openTelepathyMenu(c, p);
        return;
    }

    var text = trim(getDataString(data, "telepathy_text", ""));

    if (text.length === 0)
    {
        p.send(TAG + "\u00a7eBos telepati gonderilmedi.");
        return;
    }

    sendTelepathy(c, p, target, text);
    p.closeUI();
}
```
