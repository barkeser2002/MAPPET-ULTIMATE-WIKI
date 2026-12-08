# doom.js — yetAktif() (satır 625)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yetenek su an "acik" mi (HUD'da parlar)
function yetAktif(r, id)
{
    if (id === "kalkan") return r.kalkan;
    if (id === "tk") return r.tk !== null;
    if (id === "blast") return r.blast !== null;
    if (id === "bolt") return r.bolt;
    if (id === "isin") return r.isin;
    if (id === "ulti") return r.ulti !== null;
    if (id === "bot") return r.botlar.length > 0;
    if (id === "portal") return r.portalA !== null;

    return false;
}
```
