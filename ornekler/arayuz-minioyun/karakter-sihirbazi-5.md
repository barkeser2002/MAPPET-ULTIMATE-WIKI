# Örnek: Karakter sihirbazı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](karakter-sihirbazi-4.md) · [sonraki](karakter-sihirbazi-6.md)

## Kod (devam)

```javascript
function cubuk(g, i, puan, y)
{
    g.text(OZELLIK[i], 20, y + i * 16, 0xffaab2c4);
    g.rect(80, y + i * 16, 110, 8, 0xff2a3142);
    g.rect(80, y + i * 16, puan * 10, 8, [0xffe5564f, 0xff45c97a, 0xff4f8cff][i]);
    g.text(String(puan), 194, y + i * 16, 0xffffffff);
}

function temizAd(t)
{
    t = String(t).replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g, "");

    // "i" harfinin büyüğü Türkçede "İ"dir, toUpperCase "I" verir
    return (t.charAt(0) === "i" ? "İ" : t.charAt(0).toUpperCase()) + t.substring(1, 16);
}
```
