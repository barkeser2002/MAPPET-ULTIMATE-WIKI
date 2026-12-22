# Titanpoweramasyali.js — bar() (satır 361)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function bar(col, pct, color, w)
{
    w = w || CW;

    var f = Math.max(1, Math.round(w * clamp(pct, 0, 1)));
    var r = col.row(0);

    r.getCurrent().h(7);
    r.label("").w(f).h(7).background(C(0xff, color));

    if (w - f > 1) r.label("").w(w - f).h(7).background(C(0x55, 0xffffff));
}
```
