# bifrost.js — drawBifrostColumn() (satır 77)

[← bifrost.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](drawBifrostColumn.md)

```javascript
            if (pDust !== null) {
                world.spawnParticles(pDust, true, px, py, pz, 0, rgb.r, rgb.g, rgb.b, 1);
            }
        }
    }

    // 3. MERKEZ ISIK CEKIRDEGI (endrod, dikey parlak cizgi)
    if (pEnd !== null && tick % 2 === 0) {
        var coreH = ((tick * 0.5) % BIFROST.HEIGHT);
        world.spawnParticles(pEnd, true, cx, cy + coreH, cz, 1, 0.05, 0.05, 0.05, 0.01);
    }

    // 4. HAFIF PORTAL PARILTISI (sutun etrafinda rastgele hissi)
    if (pPortal !== null && tick % 3 === 0) {
        var sparkH = BIFROST.HEIGHT * Math.random();
        var sparkA = Math.random() * 2.0 * Math.PI;
        var sparkR = BIFROST.RADIUS * 1.4;
        var sx = cx + sparkR * Math.cos(sparkA);
        var sz = cz + sparkR * Math.sin(sparkA);
        world.spawnParticles(pPortal, true, sx, cy + sparkH, sz, 1, 0.02, 0.02, 0.02, 0);
    }
}
```
