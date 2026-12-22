# RuhDegistirmePolat.js — ana() (satır 205)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ana.md)

```javascript
    if (!oyuncuMu(h1))
    {
        secimiTemizle(st);
        mesaj(p, "İlk seçilen oyuncu artık çevrimiçi değil. Baştan seç.");

        return;
    }

    if (String(h1.getUniqueId()) === String(h.getUniqueId()))
    {
        mesaj(p, "Aynı kişiyi iki kez seçemezsin. 2. kişiye bak.");

        return;
    }

    if (h1.getDimension() !== h.getDimension())
    {
        mesaj(p, "İki oyuncu farklı dünyalarda, takas yapılamaz.");

        return;
    }

    var red1 = hedefRedSebebi(c, h1);

    if (red1 !== "")
    {
        secimiTemizle(st);
        mesaj(p, red1 + " Baştan seç.");

        return;
    }

    baslat(c, p, h1, h);
}
```
