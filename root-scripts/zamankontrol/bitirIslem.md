# zamankontrol.js — bitirIslem() (satır 1964)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// Zamanı etkileyen işlemlerden sonra: log + (ayara göre) paneli kapat
function bitirIslem(c, p, mesaj)
{
    logEkle(p, mesaj);

    if (ayarSayi(p, "zs_kapat", 1) === 1)
    {
        p.closeUI();
        bildir(p, mesaj);

        return "KAPAT";
    }

    return basari(mesaj);
}
```
