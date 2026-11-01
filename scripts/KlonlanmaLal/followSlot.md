# KlonlanmaLal.js — followSlot() (satır 474)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function followSlot(index) {
    var slots = [
        { x: -0.85, z: 1.05 },
        { x: 0.90, z: 1.20 },
        { x: -1.60, z: 1.70 },
        { x: 1.70, z: 1.85 },
        { x: -0.20, z: 2.35 },
        { x: 0.35, z: 2.65 },
        { x: -2.45, z: 2.15 },
        { x: 2.50, z: 2.25 },
        { x: -1.20, z: 3.05 },
        { x: 1.35, z: 3.20 },
        { x: -3.05, z: 2.90 },
        { x: 3.10, z: 3.00 },
        { x: -0.45, z: 3.85 },
        { x: 0.60, z: 4.05 },
        { x: -2.05, z: 4.00 },
        { x: 2.15, z: 4.15 }
    ];
    return slots[index % slots.length];
}
```
