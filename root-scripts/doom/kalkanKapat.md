# doom.js — kalkanKapat() (satır 2330)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkanKapat(p, r)
{
    r.kalkan = false;

    var t = iksir("resistance");

    if (t === null) return;

    try { p.removePotion(t); } catch (err) {}
}
```
