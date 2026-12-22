# athenastore.js — jsonOku() (satır 158)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function jsonOku(st, anahtar, vars)
{
    try
    {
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
