# EBlackJack.js — _kartDeger() (satır 38)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

```javascript
function _kartDeger(kart)
{
    var d = kart % 13;
    if (d === 0) return 11;
    if (d >= 10) return 10;
    return d + 1;
}
```
