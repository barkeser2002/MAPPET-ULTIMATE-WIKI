# spatial_interference.js — anahtar() (satır 1169)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function anahtar(X, id, yazi, x, y, w, h, ipucu)
{
    var t = X.ui.toggle(yazi, X.nav.v[id] === true).id(id);

    yer(t, x, y, w, h);

    if (ipucu) t.tooltip(ipucu, 0);

    return t;
}
```
