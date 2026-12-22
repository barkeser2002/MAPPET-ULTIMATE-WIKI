# evren.js — drawSel() (satır 1366)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- katman 3: seçim çerçevesi
function drawSel(pen, nav)
{
    if (nav.sel < 0) return;

    var x = tx(nav.sel), y = ty(nav.sel);

    pen.rect(x, y, TS, TS, 0xffffff, 0x22);
    pen.rect(x - 1, y - 1, TS + 2, 2, TH.gold);
    pen.rect(x - 1, y + TS - 1, TS + 2, 2, TH.gold);
    pen.rect(x - 1, y - 1, 2, TS + 2, TH.gold);
    pen.rect(x + TS - 1, y - 1, 2, TS + 2, TH.gold);
}
```
