# codemanbilgisayar.js — uiAc() (satır 4271)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](uiAc.md)

```javascript
        try { tb.color(yaziRenk); } catch (e3) {}
        if (!TB[id].alan) { try { tb.maxLength(TB[id].max || 40); } catch (e4) {} }
        try { tb.updateDelay(TB[id].alan ? 350 : 250); } catch (e5) {}
        tb.rxy(0.5, 0.5).wh(10, 10).visible(false);
        KOMP[id] = tb;
    }
    try {
        ciz(p, st, { duvar: 1, ust: 1, app: 1, tuval: 1, ovl: 1 }, null, null);
    } finally {
        KOMP = null;
    }
    durumYaz(p, st);
    p.openUI(ui);
    sesZorla(p, "minecraft:block.note.chime", 0.25, 1.6);
    try {
        var ad = pName(p), tok = st.token;
        c.scheduleScript(200, function (c2) { saatDongu(c2, ad, tok); });
    } catch (e6) {}
}
```
