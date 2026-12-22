# trol.js — oyuncuBul() (satır 164)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
// İsimden oyuncu bulur (harf farkı yok, baş harfler yeter).
// Dönüş: { ad } | { belirsiz: [...] } | null
function oyuncuBul(c, isim)
{
    var kucuk = String(isim).toLowerCase();

    if (kucuk === "") return null;

    var adlar = cevrimiciIsimler(c, "");
    var kismi = [];

    for (var i = 0; i < adlar.length; i++)
    {
        var k = adlar[i].toLowerCase();

        if (k === kucuk) return { ad: adlar[i] };
        if (k.indexOf(kucuk) === 0) kismi.push(adlar[i]);
    }

    if (kismi.length === 1) return { ad: kismi[0] };
    if (kismi.length > 1) return { belirsiz: kismi };

    return null;
}
```
