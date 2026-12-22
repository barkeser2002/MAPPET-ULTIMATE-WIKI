# animasyonamasyali.js — tabanHazirla() (satır 320)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function tabanHazirla(snbt)
{
    var a = poseAyir(snbt);

    if (a === null || a.limbler.length === 0) return varsayilanBaz(snbt);

    return a;
}
```
