# doom.js — iksirVer() (satır 1741)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function iksirVer(e, isim, tick, seviye)
{
    var t = iksir(isim);

    if (t === null) return;

    try { e.applyPotion(t, tick, seviye, false); } catch (err) {}
}
```
