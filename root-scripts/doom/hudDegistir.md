# doom.js — hudDegistir() (satır 5687)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudDegistir(p, r)
{
    var yeni = hudIstek(p) ? 0 : 1;

    try { p.getStates().setNumber("doom_hud", yeni); } catch (err) {}

    if (yeni === 0) { hudKapat(p, r); secimHudKapat(p, r); }
    else if (modAcik(p) && donguCanli(r)) { hudAc(p, r); if (r.cubukAcik) secimHudAc(p, r); }
}
```
