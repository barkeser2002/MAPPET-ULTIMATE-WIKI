# spatial_interference.js — tpad() (satır 1153)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function tpad(X, id, x, y, w, h, min, max, tam, vars)
{
    var d = X.nav.v[id];
    var t = X.ui.trackpad(sayi(d, vars)).id(id);

    if (tam) t.limit(min, max, true);
    else t.limit(min, max);

    t.updateDelay(100);
    t.amplitudes(Math.max(0.05, (max - min) / 160));
    t.increment(tam ? 1 : 0.5);
    yer(t, x, y, w, h);

    return t;
}
```
