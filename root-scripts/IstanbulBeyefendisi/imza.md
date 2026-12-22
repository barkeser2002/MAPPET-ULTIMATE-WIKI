# IstanbulBeyefendisi.js — imza() (satır 327)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
function imza(snbt)
{
    var a = poseAyir(snbt);

    return a === null ? snbt : a.once + "|" + a.sonra;
}
```
