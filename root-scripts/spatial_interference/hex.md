# spatial_interference.js — hex() (satır 355)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  İÇERİK ÜRETİCİLER: hata satırları, bozuk metin
// ---------------------------------------------------
function hex(n)
{
    var h = "0123456789ABCDEF";
    var s = "";

    for (var i = 0; i < n; i++) s += h.charAt(Math.floor(Math.random() * 16));

    return s;
}
```
