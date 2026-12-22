# ezo7.js — bogazKonumu() (satır 914)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function bogazKonumu(p) {
    var q = konum(p);

    return {
        x: q.x,
        y: q.y + 1.42,
        z: q.z
    };
}
```
