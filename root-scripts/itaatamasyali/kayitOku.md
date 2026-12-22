# itaatamasyali.js — kayitOku() (satır 105)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function kayitOku(c)
{
    var st = srv(c);

    if (!st.has("itaat.liste")) return {};

    try { var o = JSON.parse(String(st.getString("itaat.liste"))); return (o && typeof o === "object") ? o : {}; }
    catch (e) { return {}; }
}
```
