# ZorlaBakis.js — aciFarki() (satır 16)

[← ZorlaBakis.js](index.md) · [← Master](../../wiki.md)

```javascript
function aciFarki(a, b)
{
    var f = b - a;

    while (f > 180) { f -= 360; }
    while (f < -180) { f += 360; }

    return f;
}
```
