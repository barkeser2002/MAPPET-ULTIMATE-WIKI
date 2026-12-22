# kaosparcalama.js — kurbanAdim() (satır 641)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kurbanAdim.md)

```javascript
    // g\u00f6rsel
    var ayrikK = ph === 1 ? k : (ph === 4 && rec.fr ? rec.fr.k : 1);
    var cizPh = ph === 4 ? rec.fr.ph : ph;

    if (ph !== 4) parcalariCiz(w, rec, ph, k, tt, 1.0);
    else toparlanmaCiz(w, rec, k, tt);

    if (ph <= 2 || ph === 4) iplikler(p, h, w, rec, ph, tt);

    if (ph >= 2 && ph !== 4) kanSis(w, rec, tt);

    return true;
}
```
