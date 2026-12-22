# viltrumalt.js — growBranch() (satır 153)

[← viltrumalt.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](growBranch.md)

```javascript
        // Dallanma şansı: yeni bir alt dal (kök) fırlat
        if (s > 1 && s < steps - 1 && Math.random() < 0.22) {
            var branchDir = {
                x: dir.x + (Math.random() - 0.5) * 1.2,
                y: dir.y - Math.random() * 0.3,
                z: dir.z + (Math.random() - 0.5) * 1.2
            };
            growBranch(carve, x, y, z, branchDir, Math.floor((steps - s) * 0.6), r * 0.7, depthLevel + 1);
        }
    }
}
```
