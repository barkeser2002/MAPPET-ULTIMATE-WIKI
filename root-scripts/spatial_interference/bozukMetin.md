# spatial_interference.js — bozukMetin() (satır 374)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function bozukMetin(uzunluk)
{
    var k = "#@%&*<>/\\|0123456789ABCDEF";
    var s = "";

    for (var i = 0; i < uzunluk; i++) s += k.charAt(Math.floor(Math.random() * k.length));

    return s;
}
```
