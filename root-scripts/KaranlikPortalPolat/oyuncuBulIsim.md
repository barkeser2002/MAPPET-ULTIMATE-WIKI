# KaranlikPortalPolat.js — oyuncuBulIsim() (satır 686)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// İsimden oyuncu bulur (büyük/küçük harf fark etmez, baş harfler yeter).
// Dönüş: { ad: "Ali" } | { belirsiz: ["Ali", "Alp"] } | null
function oyuncuBulIsim(c, isim)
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
