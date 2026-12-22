# zamantasi.js — doRepair() (satır 1166)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function doRepair(c, s, st)
{
    if (!st.snap) return "Kayıtlı bölge yok. Önce 'Bölgeyi Kaydet'.";
    if (!spend(st, 15)) return noEnergy(15, st);

    var n = repairRegion(s, st);

    if (n === 0) { st.energy += st.opts.energy ? 15 : 0; return "Bölgede fark yok, her şey zaten eski haline uygun."; }

    var p = s.getPosition();

    ps(s, "block.portal.trigger", p.x, p.y, p.z, 0.8, 0.7);
    clockFx(s, p.x, p.y, p.z, st.snap.R, 0, true);

    return "Bölge geri sarılıyor: " + n + " blok onarılıyor.";
}
```
