# sez.js — barUI() (satır 267)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  SİNEMATİK BANT
// =====================================================================
function barUI(c) {
    var ui = mappet.createUI(c, "barHandler");
    var H = CONFIG.cubuk;
    var ust = ui.graphics().id("ust");
    ust.rx(0.5, 0).ry(0, 0).wh(4000, H).anchor(0.5, 0);
    ust.rect(0, 0, 4000, H, 0xff000000);
    ust.rect(0, H - 2, 4000, 2, 0xff0e4a1a);
    var alt = ui.graphics().id("alt");
    alt.rx(0.5, 0).ry(1, 0).wh(4000, H).anchor(0.5, 1);
    alt.rect(0, 0, 4000, H, 0xff000000);
    alt.rect(0, 0, 4000, 2, 0xff0e4a1a);
    return ui;
}
```
