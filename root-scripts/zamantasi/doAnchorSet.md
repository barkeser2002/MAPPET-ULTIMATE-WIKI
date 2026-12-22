# zamantasi.js — doAnchorSet() (satır 1056)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ÇIPA
// ---------------------------------------------------------------------
function doAnchorSet(c, s, st)
{
    if (!spend(st, 3)) return noEnergy(3, st);

    var p = s.getPosition();

    st.anchor = { x: p.x, y: p.y, z: p.z, dim: s.getDimension(), hp: s.getHp() };

    clockFx(s, p.x, p.y, p.z, 1.2, 0, true);
    ps(s, "block.note.chime", p.x, p.y, p.z, 0.8, 1.6);

    return "Zaman çıpası kaydedildi: " + Math.round(p.x) + ", " + Math.round(p.y) + ", " + Math.round(p.z);
}
```
