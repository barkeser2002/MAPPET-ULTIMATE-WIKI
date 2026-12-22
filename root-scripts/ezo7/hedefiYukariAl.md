# ezo7.js — hedefiYukariAl() (satır 1077)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefiYukariAl(target, d, tick) {
    var q = d.targetStart;

    var bob = Math.sin(tick * 0.20) * CONFIG.bobGucu;
    var sway = Math.sin(tick * 0.13) * 0.025;

    try {
        target.setMotion(0, 0, 0);

        target.setPosition(
            q.x + sway,
            q.y + CONFIG.havayaKaldirma + bob,
            q.z
        );

        target.setFallDistance(0);
    } catch (e) {}
}
```
