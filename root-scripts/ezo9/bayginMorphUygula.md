# ezo9.js — bayginMorphUygula() (satır 500)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function bayginMorphUygula(h, hedefBase, t) {
    var P = bayginPozu(t);
    if (hedefBase) {
        var baz = tabanHazirla(hedefBase);
        if (morphUygula(h, nbtUret(baz, P))) return;
    }
    try {
        var sleepBaz = tabanHazirla(BAYGIN_SNBT);
        morphUygula(h, nbtUret(sleepBaz, P));
    } catch (e) {}
}
```
