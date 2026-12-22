# KaranlikPortalPolat.js — butonKaydet() (satır 1493)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](butonKaydet.md)

```javascript
        if (bulundu === -1) genelListe.push({ ad: ad, komut: komut });
        else                genelListe[bulundu] = { ad: ad, komut: komut };

        ozelYaz(c, genelListe);
        p.send("§a[Portal] '" + ad + "' genel buton olarak kaydedildi.");
    }
    else
    {
        // KİŞİSEL buton: sadece bu oyuncuda görünür, oyuncunun kendi yetkisiyle çalışır
        var k = -1;

        for (var m = 0; m < benim.length; m++)
        {
            if (benim[m].ad.toLowerCase() === ad.toLowerCase()) k = m;
        }

        if (k === -1 && benim.length >= KISISEL_MAKS)
        {
            durumYaz(ctx, "En fazla " + KISISEL_MAKS + " kişisel buton ekleyebilirsin. Önce birini sil.", false);
            return;
        }

        if (k === -1 && VARSAYILAN.length + genelListe.length + benim.length >= MAKS_BUTON)
        {
            durumYaz(ctx, "Menüde yer kalmadı. Önce birini sil.", false);
            return;
        }

        if (k === -1) benim.push({ ad: ad, komut: komut });
        else          benim[k] = { ad: ad, komut: komut };

        kisiselYaz(p, benim);
        p.send("§a[Portal] '" + ad + "' kaydedildi (sadece sende görünür).");
    }

    menuAc(c, p);   // yeni buton hemen diğerlerinin yanında görünür
}
```
