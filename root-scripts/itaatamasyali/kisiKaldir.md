# itaatamasyali.js — kisiKaldir() (satır 417)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kayitli birini kaldir (panel)
function kisiKaldir(c, lad)
{
    var liste = kayitOku(c);
    var e = liste[lad];

    if (!e) return false;

    var h = null;

    try { h = c.getServer().getPlayer(e.n); } catch (err) { h = null; }

    if (h === null || h === undefined) { delete liste[lad]; kayitYaz(c, liste); return true; }

    var states = h.getStates();

    if (e.faz === "kalk") return true;

    e.faz = "kalk";
    e.adim = 0;
    e.bp = Number(states.getNumber(K_PITCH));
    pozKaldir(h, states);
    liste[lad] = e;
    kayitYaz(c, liste);
    loopBaslat(c);

    return true;
}
```
