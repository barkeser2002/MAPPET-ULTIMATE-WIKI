# lokipaket.js — kare() (satır 962)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](kare-3.md)

```javascript
    surekliEfekt(p, d.durum, d);

    // --- morph'u disaridan degistirildi mi? (her 10 karede bir kontrol) ---
    if (d.sayac % 10 === 0)
    {
        var cur = morphMetni(p);

        if (cur !== null && imza(cur) !== d.tabanImza)
        {
            d.baz = tabanHazirla(cur);
            d.metin = cur;
            d.animasyon = animasyonYakala(cur);
            d.tabanImza = imza(cur);
            d.sonNbt = "";

            try { p.getStates().setString(K_ANIM, d.animasyon); }
            catch (e3) {}

            try { p.sendActionBar("§b[Animasyon] §fYeni karakter algilandi, paket ona uyarlandi."); }
            catch (e4) {}
        }
    }

    // --- uygula (degismediyse gonderme) ---
    var nbt;
    var hamPoz = (d.durum === "bekle") || (d.durum === "hover" && !HOVER_ANIM);

    if (hamPoz && d.gecBas === null && !ANIM_ZORLA)
    {
        // Hicbir sey yapma: morph birebir orijinal haliyle kalir (kendi animasyonuyla)
        nbt = d.metin;
    }
    else
    {
        nbt = nbtUret(d.baz, cikis);
        nbt = ANIM_ZORLA ? animasyonZorla(nbt, d.animasyon) : animasyonKoru(nbt, d.animasyon);
    }

    if (nbt !== d.sonNbt)
    {
        if (morphUygula(p, nbt)) d.sonNbt = nbt;
    }
}
```
