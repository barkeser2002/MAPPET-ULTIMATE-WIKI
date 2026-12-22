# zihingucu.js — plist() (satır 1748)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function plist(ui, id, names, sel, x, y, w, h)
{
    var idx = names.indexOf(sel);

    if (names.length === 0) names = ["(\u00e7evrimi\u00e7i oyuncu yok)"];

    var sl = ui.stringList(names, Math.max(0, idx));

    sl.id(id);
    sl.background(0x88000000);
    sl.rx(0.5, x - PW / 2);
    sl.ry(0.5, y - PH / 2);
    sl.wh(w, h);

    return sl;
}
```
