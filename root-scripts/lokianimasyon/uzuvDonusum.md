# lokianimasyon.js — uzuvDonusum() (satır 916)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Poz parametrelerinden uzuv d\u00f6n\u00fc\u015f\u00fcmleri: { ad: {x, y, z, sabit} }
function uzuvDonusum(P)
{
    var arkaX = KOL_ARKA_X * P.ka;
    var arkaY = KOL_ARKA_Y * P.ka;

    return {
        anchor: { x: SGN_GOVDE * P.arx, y: P.ary, z: SGN_BANK * P.arz, sabit: false },
        body: { x: SGN_GOVDE * P.bx, y: P.by, z: P.bz, sabit: false },
        head: { x: SGN_GOVDE * P.hx, y: P.hy, z: P.hz, sabit: false },
        right_arm: { x: arkaX - SGN_KOL * P.rax, y: -arkaY + P.ray, z: SGN_KOL_Z * P.raz, sabit: true },
        left_arm: { x: arkaX - SGN_KOL * P.lax, y: arkaY + P.lay, z: -SGN_KOL_Z * P.laz, sabit: true },
        right_leg: { x: -SGN_BACAK * (P.rlx + P.arx * P.kom), y: P.rly, z: SGN_KOL_Z * P.rlz, sabit: true },
        left_leg: { x: -SGN_BACAK * (P.llx + P.arx * P.kom), y: P.lly, z: -SGN_KOL_Z * P.llz, sabit: true }
    };
}
```
