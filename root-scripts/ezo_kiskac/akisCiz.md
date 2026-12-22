# ezo_kiskac.js — akisCiz() (satır 440)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  EFEKT ÇİZİMLERİ
// =====================================================================
function akisCiz(w, A, B, f, t) {
    var dx = B.x - A.x, dy = B.y - A.y, dz = B.z - A.z, L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (L < 0.3) return;
    var d = { x: dx / L, y: dy / L, z: dz / L };
    var ux = -d.z, uz = d.x, ul = Math.sqrt(ux * ux + uz * uz);
    if (ul < 0.001) { ux = 1; uz = 0; ul = 1; }
    ux /= ul; uz /= ul;
    var vx = d.y * uz, vy = d.z * ux - d.x * uz, vz = -d.y * ux;
    var uzun = L * f, ara = 0.42, akis = (t * 0.14) % ara;
    for (var s = akis; s <= uzun; s += ara) {
        var kk = s / L, ang = s * 1.7 - t * 0.35, rad = 0.07 + 0.15 * Math.sin(Math.PI * kk);
        var cx = A.x + d.x * s, cy = A.y + d.y * s, cz = A.z + d.z * s;
        var c1 = Math.cos(ang) * rad, s1 = Math.sin(ang) * rad;
        yesil(w, cx + ux * c1 + vx * s1, cy + vy * s1, cz + uz * c1 + vz * s1, 1, 0.02);
        yesil(w, cx - ux * c1 - vx * s1, cy - vy * s1, cz - uz * c1 - vz * s1, 1, 0.02);
        if (((s / ara) | 0) % 2 === 0) yesil(w, cx, cy, cz, 1, 0.03);
    }
    if (f < 1) {
        var hx = A.x + d.x * uzun, hy = A.y + d.y * uzun, hz = A.z + d.z * uzun;
        yesil(w, hx, hy, hz, 7, 0.28);
        yesil(w, hx, hy, hz, 3, 0.08);
    }
}
```
