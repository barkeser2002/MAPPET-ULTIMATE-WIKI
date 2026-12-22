# guctasi.js — drawToast() (satır 1247)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawToast(g, X)
{
    var v = X.v;

    if (v.msg && String(v.msg).length > 0)
    {
        var col = v.mok ? 0x2ecc71 : 0xe74c3c;

        g.shadow(12, PH - 26, PW - 24, 18, C(0x60, col), C(0x00, col), 6);
        g.gradient(12, PH - 26, PW - 24, 18, C(0xf4, mix(col, 0x000000, 0.35)), C(0xf4, mix(col, 0x000000, 0.65)));
        edge(g, 12, PH - 26, PW - 24, 18, col, 0xe0);
        T(g, clip(v.msg, 84), PW / 2, PH - 21, 0xffffff, 0.5);
    }
    else
    {
        T(g, "Evrenin g\u00fcc\u00fc, senin ellerinde.", PW / 2, PH - 21, 0x6a5a7a, 0.5);
    }
}
```
