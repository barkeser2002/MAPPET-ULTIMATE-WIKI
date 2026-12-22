# GravitonCrush.js — kapat() (satır 331)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

```javascript
function kapat(c)
{
    var p = izin(c);

    if (!p) { return; }

    p.getStates().setNumber("gc_aktif", 0);
    p.send("Graviton Crush durduruldu.");
}
```
