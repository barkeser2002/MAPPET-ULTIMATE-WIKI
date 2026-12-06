# codemanbilgisayar.js — tuvalAl() (satır 692)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function tuvalAl(p) {
    var l = lk(pName(p)), k = "pc_tuval_" + l;
    var t = yukle(k, null);
    var W = CONFIG.tuvalW, H = CONFIG.tuvalH;
    if (!t || typeof t.px !== "string" || t.px.length !== W * H) {
        var eski = yukle("pc_paint_" + l, null);
        t = { px: diziMi(eski) ? griddenPx(eski, W, H) : bosPx(W, H) };
        ONB[k] = t;
    }
    return t;
}
```
