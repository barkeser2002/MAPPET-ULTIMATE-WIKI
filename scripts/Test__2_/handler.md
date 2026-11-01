# Test (2).js — handler() (satır 135)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c) {
    var p = c.getSubject();
    if (!isOwnerPlayer(p)) return;

    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = String(ctx.getLast());

    if (last === "close") {
        p.closeUI();
        return;
    }

    if (last === "refresh" || last === "back") {
        openMainMenu(c, p);
        return;
    }

    if (last === "start") {
        startLoop(c);
        p.send("\u00a77Lal loop yenilendi.");
        openMainMenu(c, p);
        return;
    }

    if (last === "kur") {
        kur(c);
        openMainMenu(c, p);
        return;
    }

    if (last === "kaldir") {
        kaldir(c);
        openMainMenu(c, p);
        return;
    }

    if (last === "yok") {
        yok(c);
        openMainMenu(c, p);
        return;
    }

    if (last === "allbreak") {
        allbreak(c);
        openMainMenu(c, p);
        return;
    }

    if (startsWith(last, "victim_")) {
        openTargetMenu(c, p, last.substring(7));
        return;
    }

    var target = p.getStates().getString("lal_ui_target");
    if (!target) {
        p.send("\u00a7cHedef yok.");
        return;
    }

    if (last === "pull") {
        pullByName(c, p, target);
        openMainMenu(c, p);
    } else if (last === "swap") {
        swapByName(c, p, target);
        openMainMenu(c, p);
    } else if (last === "free") {
        unlockByName(c, p, target);
        openMainMenu(c, p);
    }
}
```
