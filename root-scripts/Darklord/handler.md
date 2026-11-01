# Darklord.js — handler() (satır 239)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handler-2.md)

```javascript
function handler(c)
{
    var p = getPlayer(c);
    if (!p || !isMemberPlayer(p.getName())) return;

    var ctx = null;
    try { ctx = p.getUIContext(); } catch (e1) {}
    if (!ctx || ctx.isClosed()) return;

    var last = "";
    try { last = String(ctx.getLast() || ""); } catch (e2) {}

    if (last === "click")
    {
        var data = null;
        try { data = ctx.getData(); } catch (e3) {}

        var point = readClickPoint(data);
        if (!point) return;

        var mode = "";
        try { mode = String(p.getStates().getString(UI_MODE_KEY) || ""); } catch (e4) {}

        if (mode === "message")
        {
            handleMessageClick(c, p, ctx, point, data);
        }
        else if (mode === "blood_spread")
        {
            handleBloodSpreadMenuClick(c, p, ctx, point, data);
        }
        else
        {
            handleMenuClick(c, p, point);
        }

        return;
    }

    if (startsWith(last, "target_"))
    {
        var roleId = last.substring("target_".length);
        var targetRole = roleId === GENERAL_TARGET_ID ? generalTarget() : roleById(roleId);
        if (!targetRole) return;

        p.getStates().setString(SELECTED_TARGET_KEY, targetRole.id);
        openMessageMenu(c, p, targetRole);
        return;
    }

    if (last === "send")
    {
        var selected = "";
        try { selected = String(p.getStates().getString(SELECTED_TARGET_KEY) || ""); } catch (e5) {}

        var target = selected === GENERAL_TARGET_ID ? generalTarget() : roleById(selected);
        if (!target)
        {
            p.send(TAG + "\u00a7cHedef secimi kayboldu.");
            openTelepathyMenu(c, p);
```
