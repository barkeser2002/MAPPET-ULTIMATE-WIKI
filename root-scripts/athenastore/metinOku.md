# athenastore.js — metinOku() (satır 178)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function metinOku(st, anahtar)
{
    var s = String(st.getString(anahtar));

    return (s === "null" || s === "undefined") ? "" : s;
}
```
