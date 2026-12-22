# amasyalimentalhistory.js — filmKareleri() (satır 647)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](filmKareleri.md)

```javascript
    for (var j = 0; j < ev.length; j++)
    {
        var kk = KAT[ev[j].k] || KAT.rp;

        kareler.push({ k: ev[j].k, baslik: kk.ad === "SÖZ" ? "Bir şey söyledi" : kisalt(ev[j].m, 40), yazi: ev[j].m, zaman: tarih(ev[j].t), konum: ev[j].x !== undefined ? ev[j] : null });
    }

    return { kareler: kareler, gizlenen: gizlenen, seviye: sev };
}
```
