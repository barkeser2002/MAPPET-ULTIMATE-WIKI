# spatial_interference.js — jsonOku() (satır 205)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function jsonOku(st, anahtar, vars)
{
    try
    {
        if (!st.has(anahtar)) return vars;

        var r = String(st.getString(anahtar));

        if (r === "" || r === "null" || r === "undefined") return vars;

        var o = JSON.parse(r);

        return (o === null || o === undefined) ? vars : o;
    }
    catch (err)
    {
        return vars;
    }
}
```
