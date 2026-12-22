# amasyalisakinelleme.js — buildMainTab() (satır 228)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function buildMainTab(c, ui, p, on) {
    var ls = lbl(ui, stateText(on), 0, -52, 280, 16, on ? 0xFFD43B : 0xFF6B6B);
    ls.id("lblState");

    lbl(ui, "§8Hareket, güç ve her işlev kilitlenir", 0, -36, 280, 12);

    var bOn = btn(ui, "§e§lGücü Aktif Et", "btnOn", 0, -12, 240, 26, 0x8C6B00, "Bakışınla canlıları dondurmaya başla");
    bOn.enabled(!on);

    var bOff = btn(ui, "§c§lGücü Kapat", "btnOff", 0, 20, 240, 26, 0x7A2222, "Gücü kapat, herkes normale dönsün");
    bOff.enabled(on);

    var bRel = btn(ui, "§bHepsini Serbest Bırak", "btnRelease", 0, 50, 240, 20, 0x1F4F6B, "Gücü açık tutarak dondurulanları çöz");
    bRel.enabled(on);

    lbl(ui, countText(c, p), 0, 72, 280, 12, 0x9FB4C7);
    lbl(ui, targetsText(c, p), 0, 86, 280, 12);
    lbl(ui, diagText(), 0, 100, 280, 12);
}
```
