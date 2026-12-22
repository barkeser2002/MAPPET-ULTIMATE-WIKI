# zumrutpazariv2amasyali.js — render() (satır 589)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](render.md)

```javascript
    ui.item(mappet.createItem(CFG.currency)).rx(0.5, -PW / 2 + 9).ry(0.5, -PH / 2 + 5).wh(20, 20).enabled(false);

    // --- sekmeler
    var tabs = ui.row(4);

    tabs.getCurrent().rx(0.5).ry(0.5, -PH / 2 + 38).wh(PW - 24, 18).anchor(0.5, 0);
    tabBtn(tabs, "buy", "Sat\u0131n Al", v.tab === "buy");
    tabBtn(tabs, "sell", "Sat\u0131\u015f Yap", v.tab === "sell");
    tabBtn(tabs, "mine", "\u0130lanlar\u0131m (" + mineCount + ")", v.tab === "mine");
    tabBtn(tabs, "hist", "Ge\u00e7mi\u015f", v.tab === "hist");

    // --- icerik
    var col = ui.column(3, 4);

    col.getCurrent().scroll().rx(0.5).ry(0.5, -PH / 2 + 62).wh(PW - 24, PH - 92).anchor(0.5, 0);

    if (v.tab === "sell") sellTab(col, p, v, all);
    else if (v.tab === "mine") mineTab(col, all, v, me, now);
    else if (v.tab === "hist") histTab(col, st, me, v);
    else buyTab(col, all, v, me, have, now, admin, mk);

    // --- bildirim cubugu (bir sonraki cizimde silinir)
    if (v.msg && String(v.msg).length > 0)
    {
        ui.label(v.msg).rx(0.5).ry(0.5, PH / 2 - 22).wh(PW - 24, 16).anchor(0.5, 0)
          .color(v.mok ? 0x69f0ae : 0xff8a80)
          .background(v.mok ? C(0xf0, 0x0b3d2b) : C(0xf0, 0x5a1414))
          .labelAnchor(0.5, 0.5);
    }

    v.msg = "";

    setView(name, v);
    p.openUI(ui);
}
```
