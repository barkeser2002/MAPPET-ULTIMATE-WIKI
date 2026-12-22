# zamantasi.js — doAnchorReturn() (satır 1070)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function doAnchorReturn(c, s, st)
{
    if (!st.anchor) return "Kayıtlı çıpa yok.";
    if (st.anchor.dim !== s.getDimension()) return "Çıpa farklı bir boyutta.";
    if (!spend(st, 10)) return noEnergy(10, st);

    var a = st.anchor;
    var p = s.getPosition();

    clockFx(s, p.x, p.y, p.z, 1.5, 0, true);
    s.setPosition(a.x, a.y, a.z);
    s.setHp(clamp(a.hp, 1, s.getMaxHp()));
    s.setFallDistance(0);
    s.executeCommand("effect @s resistance 3 4 true");

    clockFx(s, a.x, a.y, a.z, 1.5, 0, true);
    burst(s, a.x, a.y + 0.5, a.z, 1.0, 16);
    ps(s, "block.portal.trigger", a.x, a.y, a.z, 0.8, 1.4);

    return "Zaman çıpasına dönüldü.";
}
```
