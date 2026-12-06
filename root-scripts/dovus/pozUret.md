# dovus.js — pozUret() (satır 350)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function pozUret(ad, t) {
    var P = bosPoz(), d = POSE[ad] || POSE.notr;
    for (var k in d) P[k] = d[k];
    if (MOD[ad]) MOD[ad](P, t);
    return P;
}
```
