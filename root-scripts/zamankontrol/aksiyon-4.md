# zamankontrol.js — aksiyon() (satır 1987)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](aksiyon-3.md)

```javascript
        if (!/^[A-Za-z0-9_ ]{2,32}$/.test(ad)) return hata("Geçerli bir isim yaz (2-32 harf/rakam).");

        var ist = istisnaOku(c);

        for (var i = 0; i < ist.length; i++) if (lc(ist[i]) === lc(ad)) return hata(ad + " zaten listede.");

        ist.push(ad);
        istisnaYaz(c, ist);
        ayarMetinYaz(p, "zsd_f_istisna", "");

        return basari(ad + " artık etkilenmeyecek.");
    }

    if (id === "a_k_kaldir")
    {
        var hedefAd = String(v("f_istisna")).replace(/^\s+|\s+$/g, "");

        if (hedefAd === "") return hata("Kaldırmak istediğin ismi kutuya yaz.");

        var liste2 = istisnaOku(c);
        var yeniL = [];
        var silindi = false;

        for (var q = 0; q < liste2.length; q++)
        {
            if (!silindi && lc(liste2[q]) === lc(hedefAd)) silindi = true;
            else yeniL.push(liste2[q]);
        }

        if (!silindi) return hata(hedefAd + " listede yok.");

        istisnaYaz(c, yeniL);
        ayarMetinYaz(p, "zsd_f_istisna", "");

        return basari(hedefAd + " listeden çıkarıldı.");
    }

    if (id === "a_k_temizle")
    {
        istisnaYaz(c, []);

        return basari("Liste temizlendi.");
    }

    // ---------- acil ----------
    if (id === "a_acil")
    {
        var kisi = acilSifirla(c, p);

        logEkle(p, "ACİL SIFIRLAMA");

        return basari("Her şey sıfırlandı (" + kisi + " oyuncu kontrol edildi).");
    }

    return hata("Bilinmeyen işlem: " + id);
}
```
