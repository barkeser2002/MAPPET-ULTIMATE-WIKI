# m3rhaba.js — tabanHazirla() (satır 240)

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

```javascript
function tabanHazirla(snbt) {
    var a = poseAyir(snbt);

    if (a === null || a.limbler.length === 0) {
        return varsayilanBaz(snbt);
    }

    return a;
}
```
