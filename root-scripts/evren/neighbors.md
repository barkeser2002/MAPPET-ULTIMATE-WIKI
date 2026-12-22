# evren.js — neighbors() (satır 325)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function neighbors(i)
{
    var W = CFG.MAP_W, H = CFG.MAP_H, x = i % W, y = Math.floor(i / W), out = [];

    if (y > 0) out.push(i - W);
    if (x < W - 1) out.push(i + 1);
    if (y < H - 1) out.push(i + W);
    if (x > 0) out.push(i - 1);

    return out;
}
```
