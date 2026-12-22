# athenaarena.js — renderBattle() (satır 1216)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](renderBattle-2.md)

```javascript
    row2.getCurrent().rx(0.5).ry(0.5, 266 - PH / 2).wh(PW - 24, 20).anchor(0.5, 0);
    btn(row2, "Yenile", "bt.refresh", BTN.neu, 70, 20);

    if (!live) btn(row2, "Ma\u00e7\u0131 Kapat", "bt.leave", BTN.ok, 90, 20);

    btn(row2, "Men\u00fcye D\u00f6n", "bt.exit", BTN.neu, 90, 20);

    if (timeoutEligible(B, X.uid, X.now)) btn(row2, "Zaman A\u015f\u0131m\u0131 \u0130lan Et", "bt.to", BTN.gold, 140, 20);

    var hint = !live ? "Ma\u00e7 kaydedildi." : (side === "" ? "Canl\u0131 izliyorsun, ekran otomatik g\u00fcncellenir." :
        (myTurn ? "Bir hamle se\u00e7. Zarlar sunucuda at\u0131l\u0131r." : "Rakibin hamlesi bekleniyor, ekran otomatik g\u00fcncellenir."));

    g.text(hint, 14, PH - 20, 0x7a6a70);
    g.text("Hamle s\u00fcresi: " + CFG.turnSeconds + " sn  \u2022  Zar 20 = kritik, 1 = \u0131ska", PW - 14, PH - 20, 0x5a4a50, 1, 0);

    ui.label("").id("mk").rx(0.5).ry(0.5, PH / 2 - 2).wh(1, 1);

    X.v.cur = [];
    X.v.msg = "";
    setView(X.name, X.v);
    p.openUI(ui);
    ensureWatch(c, p);
}
```
