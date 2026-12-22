# amasyalikoordinat.js — handleMenuInner() (satır 344)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleMenuInner(c) {
    var p = c.getSubject();

    if (p === null || p === undefined || !p.isPlayer()) {
        return;
    }

    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined || ctx.isClosed()) {
        return;
    }

    if (!isAllowed(p)) {
        p.closeUI();
        return;
    }

    var st = p.getStates();
    var data = ctx.getData();
    var last = String(ctx.getLast());

    // Arama kutusunda yazarken arayüzü yeniden çizme
    if (last === "txtFilter") {
        return;
    }

    if (last === "btnClose") {
        p.closeUI();
        return;
    }

    if (last === "btnRefresh") {
        openMenu(c);
        return;
    }

    if (last === "btnSearch") {
        var f = data.has("txtFilter") ? String(data.getString("txtFilter")).trim() : "";

        st.setString(K_FILTER, f);
        st.setNumber(K_PAGE, 0);
        openMenu(c);
        return;
    }

    if (last === "pgPrev" || last === "pgNext") {
        var cur = num(st, K_PAGE, 0);

        st.setNumber(K_PAGE, Math.max(0, cur + (last === "pgNext" ? 1 : -1)));
        openMenu(c);
        return;
    }

    if (last.indexOf("pl_") === 0) {
        var name = last.substring(3);

        if (/^[A-Za-z0-9_]{1,16}$/.test(name) && c.getServer().isOnline(name) && !isExempt(name)) {
            st.setString(K_SEL, name);
            st.setString(K_R1, "");
            st.setString(K_R2, "");
        }
        openMenu(c);
        return;
    }

    if (last === "btnLocate") {
        locate(c, p, st);
        openMenu(c);
    }
}
```
