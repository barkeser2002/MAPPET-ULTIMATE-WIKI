# TP.js — main() (satır 6)

[← TP.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
    // ---- Geçmiş ----
    ui.label("§7Son ışınlanmalar §8(tıkla = doldur)")
        .rxy(0.5, 0.68).wh(260, 12).anchor(0.5, 0)
        .labelAnchor(0.5, 0.5);

    var states = p.getStates();
    var history = parseHistory(states.getString(HISTORY_KEY));

    if (history.length === 0) {
        ui.label("§8(henüz geçmiş yok)")
            .rxy(0.5, 0.76).wh(260, 12).anchor(0.5, 0)
            .labelAnchor(0.5, 0.5);
    } else {
        var startY = 0.74;
        for (var i = 0; i < history.length; i++) {
            ui.button("§b" + history[i]).id("hist_" + i)
                .rxy(0.5, startY + i * 0.05).wh(200, 14).anchor(0.5, 0);
        }
    }

    ui.button("§c§lKAPAT").id("close")
        .rxy(0.5, 0.94).wh(260, 16).anchor(0.5, 0);

    p.openUI(ui);
}
```
