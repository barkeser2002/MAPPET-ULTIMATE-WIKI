# doom.js — portalGecis() (satır 1453)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Isin acik portal ciftinden gecer mi: { t, giris, cikis, cikisNokta, cikisYon } ya da null
function portalGecis(r, s, d, maks)
{
    if (!r.portalA || !r.portalB) return null;

    var a = diskKesis(r.portalA, s, d, maks);
    var b = diskKesis(r.portalB, s, d, maks);
    var g, c, t;

    if (a >= 0 && (b < 0 || a <= b)) { g = r.portalA; c = r.portalB; t = a; }
    else if (b >= 0) { g = r.portalB; c = r.portalA; t = b; }
    else return null;

    var px = s.x + d.x * t - g.x, py = s.y + d.y * t - g.y, pz = s.z + d.z * t - g.z;
    var yan = px * g.rx + pz * g.rz;
    var dn = d.x * g.nx + d.z * g.nz, dr = d.x * g.rx + d.z * g.rz;
    var cy = { x: -dn * c.nx - dr * c.rx, y: d.y, z: -dn * c.nz - dr * c.rz };
    var cn = { x: c.x - yan * c.rx + cy.x * 0.35, y: c.y + py + cy.y * 0.35, z: c.z - yan * c.rz + cy.z * 0.35 };

    return { t: t, giris: g, cikis: c, cikisNokta: cn, cikisYon: cy };
}
```
