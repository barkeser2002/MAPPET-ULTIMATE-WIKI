# Darklord.js — openBloodSpreadMenu() (satır 947)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](openBloodSpreadMenu.md)

```javascript
        .rx(0.5, -SPREAD_W / 2 + 22).ry(0.5, -SPREAD_H / 2 + 106).wh(96, 22).anchor(0, 0);

    panel.text("Sure sn", 136, 91, C_MUTED, 0.0, 0.0);
    ui.textbox(duration, 5).id("db_spread_duration")
        .rx(0.5, -SPREAD_W / 2 + 136).ry(0.5, -SPREAD_H / 2 + 106).wh(96, 22).anchor(0, 0);

    drawUiButton(panel, 254, 104, 72, 24, permanent ? "Gecici" : "Gecici", permanent ? C_MUTED : C_RED, permanent ? C_BUTTON_DARK : C_BUTTON);
    drawUiButton(panel, 336, 104, 72, 24, "Kalici", permanent ? C_RED : C_MUTED, permanent ? C_BUTTON : C_BUTTON_DARK);

    panel.text(permanent ? "Kalici secili: geri kapanmaz." : "Gecici secili: sure bitince nbt ile geri kapanir.", 22, 148, C_MUTED, 0.0, 0.0);

    drawUiButton(panel, 22, 190, 122, 28, "Yay", C_RED, C_BUTTON);
    drawUiButton(panel, 154, 190, 122, 28, "Geri Cek", C_TEXT, C_BUTTON_DARK);
    drawUiButton(panel, 286, 190, 122, 28, "Kapat", C_MUTED, C_BUTTON_DARK);

    p.openUI(ui, true);
}
```
