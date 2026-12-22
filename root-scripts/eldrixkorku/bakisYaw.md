# eldrixkorku.js — bakisYaw() (satır 686)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// (dx, dz) yönüne bakmak için gereken yaw
function bakisYaw(dx, dz) { return Math.atan2(-dx, dz) * 180 / Math.PI; }
```
