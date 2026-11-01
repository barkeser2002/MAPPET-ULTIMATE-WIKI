# chroma_trail.js — uiHandler() (satır 905)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](uiHandler-2.md)

```javascript
function uiHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var server = c.getServer();
    var last = String(ctx.getLast());
    var data = ctx.getData();
    var st = p.getStates();

    if (last === "close") {
        p.closeUI();
        return;
    }

    if (last === "preset") {
        st.setString(K_BLOCK, DEFAULT_BLOCK);
        st.setNumber(K_META, DEFAULT_META);
        openMenu(c, p);   // textbox'lar yeni degerle gelsin
        return;
    }

    if (last === "save") {
        var err = saveBlock(p, st, data);
        var spec = getSpec(st);
        setLabel(ctx, "msg", err ? "§c" + err : "§aKaydedildi: §f" + spec.id + ":" + spec.meta);
        return;
    }

    var d = 0;
    if      (last === "m5") d = -5;
    else if (last === "m1") d = -1;
    else if (last === "p1") d = 1;
    else if (last === "p5") d = 5;
    if (d !== 0) {
        var life = clampLife(getLife(st) + d);
        st.setNumber(K_LIFE, life);
        setLabel(ctx, "life", lifeText(life));
        return;
    }

    if (last === "toggle") {
        // Acarken textbox'taki blogu uygula; kapatirken dogrulama gerekmez
        if (!isOn(server, p)) {
            var err2 = saveBlock(p, st, data);
            if (err2) {
                setLabel(ctx, "msg", "§c" + err2);
                return;
            }
        }
        var err3 = toggleTrail(c, p);
        if (err3) setLabel(ctx, "msg", "§c" + err3);
        refreshStatus(ctx, server, p);
        return;
    }

    if (last === "clear") {
        clearAll(c, p);
```
