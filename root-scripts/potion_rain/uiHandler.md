# potion_rain.js — uiHandler() (satır 657)

[← potion_rain.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](uiHandler-2.md)

```javascript
function uiHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = String(ctx.getLast());
    var data = ctx.getData();
    var st = p.getStates();
    var i;

    if (last === "close") {
        p.closeUI();
        return;
    }
    if (last === "fire") {
        p.closeUI();
        startRain(c, p);
        return;
    }
    if (last === "stop") {
        stopRain(p);
        setLabel(ctx, "msg", "§eDurdurma istendi.");
        return;
    }

    if (last.indexOf("tab") === 0) {
        i = Number(last.substring(3));
        if (i >= 0 && i < TABS.length) {
            st.setNumber(K_PAGE, i);
            openMenu(c, p);
        }
        return;
    }

    if (last.indexOf("kind") === 0) {
        i = Number(last.substring(4));
        if (i >= 0 && i < KINDS.length) {
            st.setNumber(K_KIND, i);
            for (var a = 0; a < KINDS.length; a++) setLabel(ctx, "kind" + a, kindText(a, i));
        }
    } else if (last.indexOf("pot") === 0) {
        i = Number(last.substring(3));
        if (i >= 0 && i < POTIONS.length) {
            st.setNumber(K_POT, i);
            for (var b = 0; b < POTIONS.length; b++) setLabel(ctx, "pot" + b, potionText(b, i));
        }
    } else if (last === "spin" || last === "ipot") {
        var key = last === "spin" ? K_SPIN : K_IPOT;
        var on = !getFlag(st, key, last === "spin");
        st.setNumber(key, on ? 1 : 0);
        setLabel(ctx, last, pick(on, last === "spin" ? "Donme / egim" : "Carpinca iksir"));
    } else if (/^(timed|mode|shape)[01]$/.test(last)) {
```
