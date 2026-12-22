# guctasi.js — dslider() (satır 1045)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// kaydirici: cizilen etiket + gercek trackpad
function dslider(g, ui, X, id, label, x, y, w, min, max, def, unit)
{
    X.cur.push(id);

    var cur = X.v["in"][id];

    cur = (cur === undefined) ? def : clamp(Math.round(Number(cur)), min, max);
    T(g, label, x, y, 0xcdbfe3, 0);
    T(g, cur + (unit || ""), x + w, y, GOLD, 1);

    var t = ui.trackpad(cur).id("in." + id).limit(min, max, true);

    A(t, x, y + 10, w, 14);
}
```
