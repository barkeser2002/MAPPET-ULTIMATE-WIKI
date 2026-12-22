# PolatCiftPortal.js — metin() (satır 161)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
function metin(st, anahtar)
{
    var r = String(st.getString(anahtar));

    return (r === "null" || r === "undefined") ? "" : r;
}
```
