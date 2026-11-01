# Mayintarlasi.js — drawControls() (satır 217)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawControls(uiContext, states) {
    var ctl = uiContext.get("controls");
    ctl.removeAll();
    ctl.rect(0, 0, CW, BOT_H, PANEL_HI);
    ctl.rect(0, 0, CW, 1, LINE);

    var flagMode = states.getString("flagMode");
    // Flag mode indicator
    if (flagMode === "on") {
        ctl.rect(4, 4, 60, 20, CELL_FLAG);
        ctl.text("Flag ON", 34, 7, PANEL, 0.5, 0.0);
    } else {
        ctl.rect(4, 4, 60, 20, LINE);
        ctl.text("Flag OFF", 34, 7, TEXT_DIM, 0.5, 0.0);
    }
}
```
