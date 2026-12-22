# soldierboy.js — yikimIzni() (satır 1162)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function yikimIzni(rec)
{
    if (rec.dim !== 0) return false;

    return !bolgeKesisir(Math.floor(rec.x), Math.floor(rec.x), Math.floor(rec.z));
}
```
