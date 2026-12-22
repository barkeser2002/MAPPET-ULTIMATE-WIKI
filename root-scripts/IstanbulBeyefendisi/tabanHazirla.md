# IstanbulBeyefendisi.js — tabanHazirla() (satır 318)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
function tabanHazirla(snbt)
{
    var a = poseAyir(snbt);

    if (a === null || a.limbler.length === 0) return varsayilanBaz(snbt);

    return a;
}
```
