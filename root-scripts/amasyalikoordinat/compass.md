# amasyalikoordinat.js — compass() (satır 122)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
function compass(dx, dz) {
    var ang = Math.atan2(dx, -dz) * 180 / Math.PI;

    if (ang < 0) {
        ang += 360;
    }

    var names = ["Kuzey", "Kuzeydoğu", "Doğu", "Güneydoğu", "Güney", "Güneybatı", "Batı", "Kuzeybatı"];
    return names[Math.round(ang / 45) % 8];
}
```
