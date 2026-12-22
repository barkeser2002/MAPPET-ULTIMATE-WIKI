# zamankontrol.js — aksiyon() (satır 1987)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](aksiyon.md) · [sonraki](aksiyon-3.md)

```javascript
        var miktar = sayiOku(v("f_miktar"), 10);
        var maks = g.mod === 0 ? Math.floor(MAKS_KAYIT * KAYIT_ARALIGI_TICK / 20) : 500;

        if (miktar <= 0) return hata("0'dan büyük bir miktar yaz.");
        if (miktar > maks) return hata("En fazla " + maks + (g.mod === 0 ? " saniye" : " blok") + " geri sarılabilir.");
        if (!kayitAktifMi()) return hata("Zamangaç kapalı! Sağ üstten Zamangaç'ı aç.");

        var sayac = geriSarBaslat(c, p, { mod: g.mod, miktar: miktar, hiz: GERI_HIZLAR[g.hizIdx], hp: g.hp, efekt: g.efekt, hedef: g.hedef });

        if (sayac === 0) return hata("Geri sarılacak kayıt yok (kayıt henüz kısa ya da çevrede kimse yok).");

        return bitirIslem(c, p, "Geri sarıldı: " + sayac + " kişi, " + miktar + (g.mod === 0 ? " sn" : " blok"));
    }

    if (id === "a_ileri_at")
    {
        var o = ileriAyarlari(p);
        var mesafe = sayiOku(v("f_imesafe"), 10);

        if (mesafe <= 0 || mesafe > 100) return hata("Mesafe 1 ile 100 blok arasında olmalı.");

        var ik = ileriAtBaslat(c, p, { mesafe: mesafe, hiz: ILERI_HIZLAR[o.hizIdx], carp: o.carp, hedef: o.hedef });

        if (ik === 0) return hata("İleri atılacak kimse yok.");

        return bitirIslem(c, p, "İleri atıldı: " + ik + " kişi, " + mesafe + " blok");
    }

    if (id.indexOf("a_hiz_") === 0)
    {
        var kademe = Number(id.substring(6));

        if (!(kademe >= 0 && kademe < HIZ_KADEMELERI.length)) return hata("Bilinmeyen hız.");
```
