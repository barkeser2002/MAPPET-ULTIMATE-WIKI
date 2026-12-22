# athenastore.js — sekmeEtiketi() (satır 586)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function sekmeEtiketi(kod)
{
    if (kod === "tum") return "Tümü";
    if (kod === "fav") return "Favoriler";

    return kod;
}
```
