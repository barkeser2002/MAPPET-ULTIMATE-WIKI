# zamantasi.js — doRelease() (satır 1375)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  ÇÖZME / ACİL DURUM
// ---------------------------------------------------------------------
function doRelease(c, s, st)
{
    var owner = s.getName();
    var n = 0;
    var i;

    for (i = freezes.length - 1; i >= 0; i--)
    {
        if (freezes[i].owner === owner) { endFreeze(freezes[i], s); freezes.splice(i, 1); n++; }
    }

    for (i = domes.length - 1; i >= 0; i--)
    {
        if (domes[i].owner === owner) { releaseDomeProjectiles(domes[i]); domes.splice(i, 1); n++; }
    }

    for (i = loops.length - 1; i >= 0; i--)
    {
        if (loops[i].owner === owner) { endLoop(loops[i]); loops.splice(i, 1); n++; }
    }

    return n > 0 ? "Zaman yeniden akıyor (" + n + " etki sonlandırıldı)." : "Sonlandırılacak etki yok.";
}
```
