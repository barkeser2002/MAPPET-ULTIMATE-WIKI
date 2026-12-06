# sessizbotgokuwhite.js — quickPanel() (satır 899)

[← sessizbotgokuwhite.js](index.md) · [← Master](../../wiki.md)

```javascript
function quickPanel(c, p, data) {
    var ui = mappet.createUI(c, "quickHandler").background();
    var g = ui.graphics();
    g.rxy(0.5, 0.5).wh(392, 264).anchor(0.5);
    g.gradient(0, 0, 392, 264, 0xff542230 | 0, 0xff210c12 | 0);
    g.rect(0, 0, 392, 2, 0xfffc657e | 0);
    g.text("CodeMan / Hızlı Emirler", 16, 15, 0xffffedf1 | 0);
    g.text("Değiştir'e basarak yuvaya bir emir ata.", 16, 36, 0xffd9a4ae | 0);

    var slots = quickSlots(data);
    for (var i = 0; i < slots.length; i++) {
        var y = 58 + i * 49;
        g.rect(16, y, 360, 41, 0xff351722 | 0);
        g.text("YUVA " + (i + 1), 25, y + 7, 0xffff8a9e | 0);
        g.text(QUICK_NAMES[slots[i]], 25, y + 22, 0xffffffff | 0);
        textButton(ui, "slot_" + i, "Değiştir", 264, y + 10, 100, 0xff763245);
    }

    textButton(ui, "quick_back", "Komuta Dön", 251, 221, 125, 0xff502332);
    p.openUI(ui);
}
```
