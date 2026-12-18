# doom.js — tusKur() (satır 2735)

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tusKur.md)

```javascript
        if (CFG.tuslar[fn] === "" || plan[fn] !== undefined) continue;

        if (d.bizim[fn] !== undefined && bos(d.bizim[fn]))
        {
            al(fn, d.bizim[fn]);

            continue;
        }

        for (var j = 0; j < CFG.tusYedek.length && plan[fn] === undefined; j++)
        {
            kod = tusKodu(CFG.tusYedek[j]);

            if (bos(kod))
            {
                al(fn, kod);
                rapor.yedek.push({ fn: fn, istek: tusKodu(CFG.tuslar[fn]), kod: kod, kimde: d.dolu[tusKodu(CFG.tuslar[fn])] || "" });
            }
        }

        if (plan[fn] === undefined) rapor.atanamadi.push(fn);
    }

    // 4) Uygula: degisen tuslari yaz, bosalan Doom kayitlarini sil
    for (i = 0; i < fnler.length; i++)
    {
        fn = fnler[i];

        var eskiKod = d.bizim[fn];
        var yeniKod = plan[fn];

        if (yeniKod !== undefined && yeniKod !== eskiKod)
        {
            if (!s.setHotkey(yeniKod, id, TUS_ON + fn, tusToggle(fn))) continue;

            if (eskiKod === undefined) rapor.eklendi.push(fn);
            else rapor.tasindi.push(fn);
        }

        if (eskiKod !== undefined && eskiKod !== yeniKod && alinan[eskiKod] === undefined)
        {
            s.removeHotkey(eskiKod);

            if (yeniKod === undefined) rapor.silindi.push(fn);
        }
    }

    if (tam)
    {
        for (kod in d.eski)
        {
            if (d.eski.hasOwnProperty(kod) && alinan[kod] === undefined) s.removeHotkey(Number(kod));
        }
    }

    etiketYenile(plan);

    return rapor;
}
```
