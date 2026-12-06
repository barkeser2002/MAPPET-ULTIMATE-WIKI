# test.js — tbEkle() (satır 2392)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function tbEkle(ui, id, x, y, w, h, deger, maxLen, tip) {
    var tb;
    var s = String(deger === null || deger === undefined ? "" : deger);
    if (tip === "area") tb = ui.textarea(s);
    else tb = ui.textbox(s);
    tb.id(id);
    tb.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h).anchor(0, 0);
    tb.updateDelay(120);
    try { tb.noBackground(); } catch (e) {}
    try { tb.color(0xe8f1ff); } catch (e2) {}
    if (maxLen && tip !== "area") {
        try { tb.maxLength(maxLen); } catch (e3) {}
    }
    return tb;
}
```
