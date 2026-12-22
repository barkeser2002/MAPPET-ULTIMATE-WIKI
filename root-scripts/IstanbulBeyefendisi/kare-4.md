# IstanbulBeyefendisi.js — kare() (satır 1144)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](kare-3.md)

```javascript
        if (cur !== null && imza(cur) !== d.tabanImza)
        {
            d.baz = tabanHazirla(cur);
            d.tabanImza = imza(cur);
            d.sonNbt = "";

            try { p.sendActionBar("\u00a76[Beyefendi] \u00a7fYeni karakter alg\u0131land\u0131, paket ona uyarland\u0131."); }
            catch (e3) {}
        }
    }

    // --- uygula (degismediyse gonderme) ---
    var nbt = nbtUret(d.baz, cikis);

    if (nbt !== d.sonNbt)
    {
        if (morphUygula(p, nbt)) d.sonNbt = nbt;
    }
}
```
