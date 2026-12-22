# zamankontrol.js — istisnaOku() (satır 330)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function istisnaOku(c)
{
    var st = c.getServer().getStates();

    if (!st.has("etkilenmeyenler")) return [];

    var p = String(st.getString("etkilenmeyenler")).split(",");
    var s = [];

    for (var i = 0; i < p.length; i++)
    {
        var t = String(p[i]).replace(/^\s+|\s+$/g, "");

        if (t !== "") s.push(t);
    }

    return s;
}
```
