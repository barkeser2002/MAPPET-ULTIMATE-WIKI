# spatial_interference.js — girdi() (satır 1142)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function girdi(X, id, x, y, w, h, maks)
{
    var d = X.nav.v[id];
    var tb = X.ui.textbox(d === undefined ? "" : String(d), maks || 40).id(id);

    tb.updateDelay(100);
    yer(tb, x, y, w, h);

    return tb;
}
```
