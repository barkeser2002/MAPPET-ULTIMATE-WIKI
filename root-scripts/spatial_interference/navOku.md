# spatial_interference.js — navOku() (satır 1083)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function navOku(p)
{
    var v = navVars();
    var o = jsonOku(p.getStates(), P_NAV, null);

    if (o === null || typeof o !== "object") return v;

    for (var k in v)
    {
        if (o[k] === undefined || o[k] === null) o[k] = v[k];
    }

    return o;
}
```
