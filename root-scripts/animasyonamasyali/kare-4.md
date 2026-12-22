# animasyonamasyali.js — kare() (satır 1188)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](kare-3.md)

```javascript
    sarsinti(p, d);

    // --- morph'u dışarıdan değiştirildi mi? (her 10 karede bir kontrol) ---
    if (d.sayac % 10 === 0)
    {
        var cur = morphMetni(p);

        if (cur !== null && imza(cur) !== d.tabanImza)
        {
            d.baz = tabanHazirla(cur);
            d.tabanImza = imza(cur);
            d.sonNbt = "";

            try { p.sendActionBar("§b[Animasyon] §fYeni karakter algılandı, paket ona uyarlandı."); }
            catch (e3) {}
        }
    }

    // --- uygula (değişmediyse gönderme) ---
    var nbt = nbtUret(d.baz, cikis);

    if (nbt !== d.sonNbt)
    {
        if (morphUygula(p, nbt)) d.sonNbt = nbt;
    }
}
```
