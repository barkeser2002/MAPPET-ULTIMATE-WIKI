# zamantasi.js — jobsText() (satır 1574)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function jobsText(owner)
{
    var f = 0, d = 0, r = 0, l = 0, i;

    for (i = 0; i < freezes.length; i++) if (freezes[i].owner === owner) f++;
    for (i = 0; i < domes.length; i++) if (domes[i].owner === owner) d++;
    for (i = 0; i < rewinds.length; i++) if (rewinds[i].owner === owner) r++;
    for (i = 0; i < loops.length; i++) if (loops[i].owner === owner) l++;

    return "Donuk alan " + f + "  |  Yavaş alan " + d + "  |  Sarma " + r + "  |  Döngü " + l;
}
```
