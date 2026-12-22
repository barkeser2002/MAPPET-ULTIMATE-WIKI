# TelsizByPolat.js — satirEkle() (satır 115)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function satirEkle(c, anahtar, isim, metin)
{
    var satirlar = satirlariOku(c, anahtar);

    satirlar.push(isim + "|" + metin);

    if (satirlar.length > MAKS_SAKLANAN_MESAJ)
    {
        satirlar = satirlar.slice(-MAKS_SAKLANAN_MESAJ);
    }

    // Kayıt çok büyürse en eski mesajları at (state kayıt sınırına takılmasın)
    while (satirlar.length > 1 && satirlar.join("\n").length > MAKS_KAYIT_KARAKTER)
    {
        satirlar.shift();
    }

    sunucuDurum(c).setString(anahtar, satirlar.join("\n"));

    return satirlar;
}
```
