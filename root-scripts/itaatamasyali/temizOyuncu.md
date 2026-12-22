# itaatamasyali.js — temizOyuncu() (satır 660)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GIRIS / ACIL DURUM
// ---------------------------------------------------
function temizOyuncu(c, p)
{
    var states = p.getStates();

    try { p.unlockRotation(); } catch (e1) {}
    try { p.unlockPosition(); } catch (e2) {}

    A = ayarOku(c);
    pozKaldir(p, states);
    states.setNumber(K_AKTIF, 0);
}
```
