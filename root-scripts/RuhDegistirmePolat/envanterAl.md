# RuhDegistirmePolat.js — envanterAl() (satır 598)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tüm slotların kopyasını alır. Oyuncu envanteri zırh/off-hand'i içermiyorsa
// (36 slot ya da daha az) onları ayrıca ekler.
function envanterAl(p)
{
    var inv = p.getInventory();
    var n = inv.size();
    var r = { slotlar: [], ekstra: null };

    for (var i = 0; i < n; i++) r.slotlar.push(kopya(inv.getStack(i)));

    if (n <= 36)
    {
        r.ekstra = {
            kask: kopya(p.getHelmet()), govde: kopya(p.getChestplate()), pantolon: kopya(p.getLeggings()),
            bot: kopya(p.getBoots()), sol: kopya(p.getOffItem())
        };
    }

    return r;
}
```
