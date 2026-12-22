# KaranlikKollar.js — listeBoy() (satır 102)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  LİSTE YARDIMCILARI (Java List de, dizi de çalışsın)
// ---------------------------------------------------
function listeBoy(l)
{
    if (l === null || l === undefined) return 0;

    return (typeof l.size === "function") ? l.size() : l.length;
}
```
