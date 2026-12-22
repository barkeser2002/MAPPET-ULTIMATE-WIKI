# trol.js — stOku() (satır 121)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
function stOku(p, anahtar)
{
    var r = String(p.getStates().getString(anahtar));

    return (r === "null" || r === "undefined") ? "" : r;
}
```
