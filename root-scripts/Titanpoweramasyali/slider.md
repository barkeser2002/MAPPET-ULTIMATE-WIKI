# Titanpoweramasyali.js — slider() (satır 482)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function slider(col, X, id, label, min, max, def)
{
    X.cur.push(id);

    var cur = X.v["in"][id];

    cur = (cur === undefined) ? def : clamp(Math.round(Number(cur)), min, max);

    var r = col.row(4);

    r.getCurrent().h(16);
    r.label(label).w(110).h(16).color(0xb0bec5);
    r.trackpad(cur).id("in." + id).limit(min, max, true).h(16);
}
```
