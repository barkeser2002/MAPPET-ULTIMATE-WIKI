# kilik.js — yer() (satır 235)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function yer(comp, x, y, w, h)
{
    comp.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(Math.round(w), Math.round(h));

    return comp;
}
```
