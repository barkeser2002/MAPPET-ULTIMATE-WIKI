# KaranlikKollar.js — vurusKol() (satır 443)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Vuran kol: omuzdan dışa savrulup hedefe uzanır
function vurusKol(S, y, s, H)
{
    var ux = H.x - S.x, uy = H.y - S.y, uz = H.z - S.z;
    var ul = Math.sqrt(ux * ux + uy * uy + uz * uz);

    if (ul < 0.01) { ux = y.onX; uy = 0; uz = y.onZ; ul = 1; }

    ux /= ul; uy /= ul; uz /= ul;

    return {
        E: H,
        px: [S.x, S.x + y.yanX * 0.8 * s + y.onX * 0.3, H.x - ux * 1.0 + y.yanX * 0.5 * s, H.x],
        py: [S.y, S.y + 0.5, H.y - uy * 1.0 + 0.2, H.y],
        pz: [S.z, S.z + y.yanZ * 0.8 * s + y.onZ * 0.3, H.z - uz * 1.0 + y.yanZ * 0.5 * s, H.z]
    };
}
```
