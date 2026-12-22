# spawnpelerin.js — tsAdim() (satır 1090)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tsAdim.md)

```javascript
    var dmg = AYAR.hasarSilah[ayar.dmg];

    if (vurulan !== null) istat(st, "lt_st_hasar", hasarVer(p, vurulan, dmg, ayar));

    // k\u00fc\u00e7\u00fck patlama alan\u0131
    var yakin = liste(w.getEntities(bitis[0], bitis[1], bitis[2], 1.6));

    for (var e = 0; e < yakin.length; e++)
    {
        if (!gecerli(p, yakin[e]) || (vurulan !== null && yakin[e].isSame(vurulan))) continue;

        istat(st, "lt_st_hasar", hasarVer(p, yakin[e], dmg * 0.5, ayar));
    }

    return rec.kal > 0;
}
```
