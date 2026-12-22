# ezo6.js — geriyeIt() (satır 229)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
function geriyeIt(kaynak, hedef, yatayGuc, yukariGuc) {
    if (!hedef) return;
    try {
        var kp = kaynak.getPosition();
        var hp = hedef.getPosition();
        var dx = Number(hp.x) - Number(kp.x);
        var dz = Number(hp.z) - Number(kp.z);
        var len = Math.sqrt(dx * dx + dz * dz);
        if (len < 0.05) {
            var yaw = Number(kaynak.getYaw()) * Math.PI / 180;
            dx = -Math.sin(yaw);
            dz = Math.cos(yaw);
            len = 1;
        }
        hedef.addMotion((dx / len) * yatayGuc, yukariGuc, (dz / len) * yatayGuc);
        try { hedef.setFallDistance(0); } catch (eF) {}
    } catch (e) {}
}
```
