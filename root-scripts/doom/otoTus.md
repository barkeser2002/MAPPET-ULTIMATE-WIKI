# doom.js — otoTus() (satır 1701)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Mod acilirken / giriste: eksik tus varsa ekler (en cok 10 saniyede bir bakar)
function otoTus(c)
{
    if (!CFG.otoTus) return;

    var simdi = Date.now();

    if (simdi - TUS_SON.t < 10000) return;

    TUS_SON.t = simdi;

    try
    {
        var rapor = tusKur(c, false);

        if (rapor) tusRapor(c, rapor, rapor.eklendi.length > 0);
    }
    catch (err) { hataYaz("otoTus", err); }
}
```
