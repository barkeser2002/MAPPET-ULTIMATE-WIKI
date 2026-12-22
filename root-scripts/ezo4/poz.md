# ezo4.js — poz() (satır 316)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

```javascript
function poz(o) {
    var P = bosPoz();
    P.tb = 1;
    for (var k in o) { if (o.hasOwnProperty(k)) P[k] = o[k]; }
    return P;
}
```
