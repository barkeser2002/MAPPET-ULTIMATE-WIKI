# zihintasi.js — morphOnizleme() (satır 1286)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function morphOnizleme(S, m, x, y, w, h)
{
    if (m === null || m === undefined) return;

    try
    {
        var mw = S.ui.morph(m);

        mw.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);
        mw.position(0, 1, 0).rotation(12, 24).distance(3.0).fov(45);
        mw.enabled(false);
    }
    catch (err) { }
}
```
