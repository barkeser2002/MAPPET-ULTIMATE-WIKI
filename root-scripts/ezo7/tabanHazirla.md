# ezo7.js — tabanHazirla() (satır 499)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function tabanHazirla(snbt) {
    var a = poseAyir(snbt);

    if (a === null || a.limbler.length === 0) {
        return varsayilanBaz(snbt);
    }

    return a;
}
```
