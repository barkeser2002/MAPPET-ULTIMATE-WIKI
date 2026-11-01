# KlonlanmaLal.js — formationSlot() (satır 496)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function formationSlot(index, count) {
    if (count === 1) return { x: 0, z: 1.45 };

    var slots = [
        { x: -0.95, z: 0.75 },
        { x: 0.95, z: 0.75 },
        { x: -1.85, z: 1.05 },
        { x: 1.85, z: 1.05 },
        { x: -0.35, z: 1.65 },
        { x: 0.35, z: 1.65 },
        { x: -2.75, z: 1.55 },
        { x: 2.75, z: 1.55 },
        { x: -1.30, z: 2.25 },
        { x: 1.30, z: 2.25 },
        { x: -3.35, z: 2.30 },
        { x: 3.35, z: 2.30 },
        { x: -0.55, z: 3.00 },
        { x: 0.55, z: 3.00 },
        { x: -2.25, z: 3.15 },
        { x: 2.25, z: 3.15 }
    ];

    return slots[index % slots.length];
}
```
