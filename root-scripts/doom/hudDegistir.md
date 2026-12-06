# doom.js — hudDegistir() (satır 3559)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudDegistir(p, r)
{
    var yeni = hudIstek(p) ? 0 : 1;

    try { p.getStates().setNumber("doom_hud", yeni); } catch (err) {}

    if (yeni === 0) hudKapat(p, r);
    else if (modAcik(p) && donguCanli(r)) hudAc(p, r);
}
```
