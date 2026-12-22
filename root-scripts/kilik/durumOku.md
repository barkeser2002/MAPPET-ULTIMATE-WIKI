# kilik.js — durumOku() (satır 242)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function durumOku(st, anahtar)
{
    try
    {
        var s = String(st.getString(anahtar));

        return (s === "null" || s === "undefined") ? "" : s;
    }
    catch (e) { return ""; }
}
```
