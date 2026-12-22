# RuhDegistirmePolat.js — envanterVer() (satır 631)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function envanterVer(p, r, bos)
{
    var inv = p.getInventory();

    inv.clear();

    for (var i = 0; i < r.slotlar.length && i < inv.size(); i++)
    {
        if (r.slotlar[i] !== null) inv.setStack(i, r.slotlar[i]);
    }

    if (r.ekstra !== null)
    {
        slotAyarla(p, "setHelmet", r.ekstra.kask, bos);
        slotAyarla(p, "setChestplate", r.ekstra.govde, bos);
        slotAyarla(p, "setLeggings", r.ekstra.pantolon, bos);
        slotAyarla(p, "setBoots", r.ekstra.bot, bos);
        slotAyarla(p, "setOffItem", r.ekstra.sol, bos);
    }
}
```
