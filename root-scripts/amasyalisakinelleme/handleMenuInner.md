# amasyalisakinelleme.js — handleMenuInner() (satır 286)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](handleMenuInner-2.md)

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

    var last = String(ctx.getLast());
    var st = p.getStates();

    if (last === "tabMain" || last === "tabSet") {
        st.setString(K_TAB, last === "tabSet" ? "set" : "main");
        openMenu(c);
        return;
    }

    if (last === "btnClose") {
        p.closeUI();
        return;
    }

    if (last === "btnOn") {
        if (!isAllowed(p)) {
            st.setString(K_MSG, "§cYetkin yok.");
        } else {
            enableEyes(c, p);
            st.setString(K_MSG, "§eSarı gözler açıldı!");
        }
        openMenu(c);
        return;
    }

    if (last === "btnOff") {
        disableEyes(c, p, true);
        st.setString(K_MSG, "§aGüç kapatıldı, herkes serbest.");
        openMenu(c);
        return;
    }

    if (last === "btnRelease") {
        releaseAll(c, p.getName(), true);
        st.setString(K_MSG, "§aDondurulanlar serbest bırakıldı.");
        openMenu(c);
        return;
    }

    // Ayarlar: trackpad (arayüzü yeniden çizme, sürüklemeyi bozmasın)
    if (last === "tpRange") {
        var v = Number(ctx.getData().getDouble("tpRange"));

        if (isNaN(v)) {
            return;
        }

        v = Math.max(5, Math.min(50, Math.round(v)));
        st.setNumber("ye_s_range", v);
        return;
    }
```
