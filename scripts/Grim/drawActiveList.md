# Grim.js — drawActiveList() (satır 161)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawActiveList(ui, s) {
    ui.label("\u00a77Aktif override").x(194).y(162).wh(130, 12).anchor(0, 0);

    var y = 180;
    var count = 0;
    for (var uuid in s.overrides) {
        var o = s.overrides[uuid];
        if (!o || !o.enabled) continue;
        ui.label("\u00a7f" + o.name).x(194).y(y).wh(160, 12).anchor(0, 0);
        y += 14;
        count++;
        if (count >= 4) break;
    }

    if (count === 0) {
        ui.label("\u00a78Yok.").x(194).y(180).wh(160, 12).anchor(0, 0);
    }
}
```
