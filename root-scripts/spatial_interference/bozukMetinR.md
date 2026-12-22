# spatial_interference.js — bozukMetinR() (satır 403)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function bozukMetinR(r, uzunluk)
{
    var k = "#@%&*<>/\\|0123456789ABCDEF";
    var s = "";

    for (var i = 0; i < uzunluk; i++) s += k.charAt(Math.floor(r() * k.length));

    return s;
}
```
