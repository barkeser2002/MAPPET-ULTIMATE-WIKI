# lati.js — drawPentagram() (satır 161)

[← lati.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](drawPentagram-2.md)

```javascript
// =========================================================================
// PENTAGRAM: MOR/MAVİMSİ (portal + reddust renk modu)
// =========================================================================
function drawPentagram(world, pPortal, pRed, cx, cy, cz, tick) {
    var gy = cy + PENTA.GROUND_Y;
    var rot = tick * PENTA.ROT_SPEED;

    // 1. DIŞ ÇİFT HALKA
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_OUTER, PENTA.OUTER_PTS, rot);
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_OUTER2, PENTA.OUTER2_PTS, rot);

    // 2. İÇ HALKA
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_INNER, PENTA.INNER_PTS, -rot);

    // 3. MERKEZ DAİRESİ
    drawPurpleCircle(world, pPortal, pRed, cx, gy, cz, PENTA.RADIUS_CENTER, PENTA.CENTER_PTS, rot * 2);

    // 4. PENTAGRAM YILDIZI (0→2→4→1→3→0)
    var verts = [];
    for (var v = 0; v < 5; v++) {
        var va = rot + (v / 5.0) * 2.0 * Math.PI - (Math.PI / 2.0);
        verts.push({
            x: cx + PENTA.RADIUS_OUTER2 * Math.cos(va),
            z: cz + PENTA.RADIUS_OUTER2 * Math.sin(va)
        });
    }
    var order = [0, 2, 4, 1, 3, 0];
    for (var s = 0; s < order.length - 1; s++) {
        var from = verts[order[s]];
        var to = verts[order[s + 1]];
        drawPurpleLine(world, pPortal, pRed, from.x, gy, from.z, to.x, gy, to.z, PENTA.LINE_STEPS);
    }
```
