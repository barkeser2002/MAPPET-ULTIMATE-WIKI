# uzaytasi.js — aksiyon() (satır 2241)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](aksiyon-3.md)

```javascript
    if (id === "a_t_istisna")
    {
        var adlar = String(v("f_istisna")).split(",");
        var kayitli = istisnaYaz(c, adlar);

        return basari(kayitli.length > 0 ? "Korunanlar: " + kayitli.join(", ") : "Korunan kişi listesi temizlendi.");
    }

    if (id === "a_acil")
    {
        return basari(etkilerKapat(c, null) + " etki kapatıldı.");
    }

    if (id === "a_sifirla")
    {
        if (ayarSayi(p, "uz_onay", 0) < simdi())
        {
            ayarYaz(p, "uz_onay", simdi() + 8000);

            return "§eKonumlar, ayarlar ve enerjin sıfırlanacak. Onaylamak için 8 sn içinde tekrar bas.";
        }

        var d = p.getStates();
        var anahtar = Java.from(d.keys());
        var adet = 0;

        for (var q = 0; q < anahtar.length; q++)
        {
            var kk = String(anahtar[q]);

            if (kk.indexOf("uz_") === 0 || kk.indexOf("uzd_") === 0 || kk.indexOf("uzs_") === 0) { d.reset(kk); adet++; }
        }

        return basari(adet + " kayıt silindi.");
    }

    return hata("Bilinmeyen işlem: " + id);
}
```
