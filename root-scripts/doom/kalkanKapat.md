# doom.js — kalkanKapat() (satır 3008)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkanKapat(p, r)
{
    r.kalkan = false;
    donguDur(p, r, "kalkan_dongu", 8);

    var t = iksir("resistance");

    if (t === null) return;

    try { p.removePotion(t); } catch (err) {}
}
```
