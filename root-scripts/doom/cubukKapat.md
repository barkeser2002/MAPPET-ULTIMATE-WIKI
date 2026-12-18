# doom.js — cubukKapat() (satır 2419)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function cubukKapat(p, r)
{
    if (r) { r.cubukAcik = false; r.cubukImza = []; }

    try { cubukGeriYukle(p); } catch (err) { hataYaz("cubukKapat", err); }

    secimHudKapat(p, r);
}
```
