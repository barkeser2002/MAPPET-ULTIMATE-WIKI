# ezo_kiskac.js — seqPoz() (satır 376)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function seqPoz(kfs, t) {
    if (t <= kfs[0].t) return poz(kfs[0].o);
    for (var i = 0; i < kfs.length - 1; i++) {
        var a = kfs[i], b = kfs[i + 1];
        if (t <= b.t) return pozKarisim(poz(a.o), poz(b.o), yumusat((t - a.t) / Math.max(0.0001, b.t - a.t)));
    }
    return poz(kfs[kfs.length - 1].o);
}
```
