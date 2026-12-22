# pentagram.js — drawPentagram() (satır 72)

[← pentagram.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](drawPentagram.md)

```javascript
    // 5. KOSE DAIRELERI
    for (var k = 0; k < 5; k++) {
        var ka = rot + (k / 5.0) * 2.0 * Math.PI - (Math.PI / 2.0);
        var kvx = cx + PENTA.RADIUS_OUTER * Math.cos(ka);
        var kvz = cz + PENTA.RADIUS_OUTER * Math.sin(ka);
        drawPurpleCircle(world, pPortal, pRed, kvx, gy, kvz, PENTA.RADIUS_VERTEX, PENTA.VERTEX_PTS, -rot * 3);
    }

    // 6. RADYAL CIZGILER
    for (var r = 0; r < 5; r++) {
        var ra = rot + (r / 5.0) * 2.0 * Math.PI - (Math.PI / 2.0);
        var ix = cx + PENTA.RADIUS_INNER * Math.cos(ra);
        var iz = cz + PENTA.RADIUS_INNER * Math.sin(ra);
        var ox = cx + PENTA.RADIUS_OUTER2 * Math.cos(ra);
        var oz = cz + PENTA.RADIUS_OUTER2 * Math.sin(ra);
        drawPurpleLine(world, pPortal, pRed, ix, gy, iz, ox, gy, oz, 12);
    }
}
```
