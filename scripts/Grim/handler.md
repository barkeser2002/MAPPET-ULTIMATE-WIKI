# Grim.js — handler() (satır 180)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c) {
    var p = c.getSubject();
    if (!p || !isOwner(p)) return;

    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = String(ctx.getLast());
    var data = ctx.getData();

    if (last === "close") {
        p.closeUI();
        return;
    }

    if (last === "players") {
        var selected = data.getString("players");
        if (selected) p.getStates().setString("skin_ayar_selected", selected);
        if (selected && ctx.get("target")) {
            try {
                ctx.get("target").label(selected);
                ctx.sendToPlayer();
            } catch (e) {}
        }
        return;
    }

    if (last === "start") {
        startLoop(c, true);
        p.send("\u00a7aKisisel skin loop yenilendi.");
        openMenu(c, p);
        return;
    }

    if (last === "apply") {
        var applyTarget = data.getString("target");
        if (!applyTarget || trim(applyTarget).length === 0) applyTarget = p.getStates().getString("skin_ayar_selected");
        applyOverride(c, p, applyTarget, data.getString("url"));
        openMenu(c, p);
        return;
    }

    if (last === "reset") {
        var resetTarget = data.getString("target");
        if (!resetTarget || trim(resetTarget).length === 0) resetTarget = p.getStates().getString("skin_ayar_selected");
        resetOverride(c, p, resetTarget);
        openMenu(c, p);
        return;
    }

    if (last === "clear") {
        clearAll(c, p);
        openMenu(c, p);
        return;
    }
}
```
