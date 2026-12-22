# soldierboy.js — ekleSegment() (satır 1194)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekleSegment(rec, x1, x2, y1, y2, z)
{
    if (x2 < x1) return;
    if (bolgeKesisir(x1, x2, z)) return;

    rec.yq.push([x1, y1, z, x2, y2]);
}
```
