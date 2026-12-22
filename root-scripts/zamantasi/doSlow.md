# zamantasi.js — doSlow() (satır 700)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  YAVAŞLATMA ALANI
// ---------------------------------------------------------------------
function doSlow(c, s, st)
{
    var R = Math.min(st.rad, radiusCap(st));
    var dur = Math.min(st.dur, durCap(st));
    var cost = 20 + R * 2 + dur * 0.5;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var p = s.getPosition();

    domes.push({ owner: s.getName(), center: { x: p.x, y: p.y, z: p.z }, R: R, until: gt + dur * 20, t: 0, projs: {} });

    ps(s, "block.portal.trigger", p.x, p.y, p.z, 0.8, 1.2);
    clockFx(s, p.x, p.y, p.z, R, 0, true);
    burst(s, p.x, p.y + 0.5, p.z, 1.0, 20);

    return "Yavaşlatma alanı kuruldu (" + dur + " sn, yarıçap " + R + ").";
}
```
