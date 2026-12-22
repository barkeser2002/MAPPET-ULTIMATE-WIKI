# DwayneItem.js — durum() (satır 54)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function durum(st, anahtar)
{
    var v = String(st.getString(anahtar));

    return (v === "null" || v === "undefined") ? "" : v;
}
```
