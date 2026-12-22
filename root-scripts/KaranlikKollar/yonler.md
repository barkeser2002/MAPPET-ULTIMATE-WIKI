# KaranlikKollar.js — yonler() (satır 404)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun yönleri: yan (sağı) ve ön vektörü
function yonler(rot)
{
    var yawRad = rot.z * (Math.PI / 180);   // gerçek kafa yaw'ı

    return { yanX: -Math.cos(yawRad), yanZ: -Math.sin(yawRad), onX: -Math.sin(yawRad), onZ: Math.cos(yawRad) };
}
```
