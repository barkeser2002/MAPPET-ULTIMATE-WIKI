# spatial_interference.js — yakinNokta() (satır 437)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  OYUNCU-ÖZEL EFEKTLER (sadece o oyuncuya gider)
// ---------------------------------------------------
function yakinNokta(p, yaricap)
{
    var pos = p.getPosition();

    return {
        x: Number(pos.x) + (Math.random() - 0.5) * 2 * yaricap,
        y: Number(pos.y) + 0.5 + Math.random() * 1.5,
        z: Number(pos.z) + (Math.random() - 0.5) * 2 * yaricap
    };
}
```
