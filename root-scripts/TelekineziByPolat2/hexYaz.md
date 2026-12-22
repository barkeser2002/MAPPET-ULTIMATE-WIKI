# TelekineziByPolat2.js — hexYaz() (satır 66)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function hexYaz(n)
{
    var s = (Math.floor(n) & 0xffffff).toString(16).toUpperCase();

    while (s.length < 6) s = "0" + s;

    return s;
}
```
