# ezo_kiskac.js — poz() (satır 370)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function poz(o) {
    var P = bosPoz();
    P.tb = 1;
    for (var k in o) { if (o.hasOwnProperty(k)) P[k] = o[k]; }
    return P;
}
```
