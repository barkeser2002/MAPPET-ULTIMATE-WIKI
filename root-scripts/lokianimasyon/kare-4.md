# lokianimasyon.js — kare() (satır 1279)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](kare-3.md)

```javascript
        if (!sm.yapildi && d.t >= sm.t)
        {
            sm.yapildi = true;
            kopyaCak(p, sm);
        }
    }

    sarsinti(p, d);

    // --- morph'u d\u0131\u015far\u0131dan de\u011fi\u015ftirildi mi? (her 10 karede bir kontrol) ---
    if (d.sayac % 10 === 0)
    {
        var cur = morphMetni(p);

        if (cur !== null && imza(cur) !== d.tabanImza)
        {
            d.baz = tabanHazirla(cur);
            d.tabanImza = imza(cur);
            d.sonNbt = "";

            try { p.sendActionBar("\u00a7a[Loki] \u00a7fYeni karakter alg\u0131land\u0131, paket ona uyarland\u0131."); }
            catch (e3) {}
        }
    }

    // --- uygula (de\u011fi\u015fmediyse g\u00f6nderme) ---
    var nbt = nbtUret(d.baz, cikis);

    if (nbt !== d.sonNbt)
    {
        if (morphUygula(p, nbt)) d.sonNbt = nbt;
    }
}
```
