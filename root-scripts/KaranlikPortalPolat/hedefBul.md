# KaranlikPortalPolat.js — hedefBul() (satır 956)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hazır + sonradan eklenen butonlar arasından ismi bulur.
// Dönüş: { hedef: buton } | { belirsiz: [butonlar] } | null
function hedefBul(c, p, isim)
{
    var liste = hedefleriAl(c, p);
    var a = isimAnahtari(isim);

    if (a === "") return null;

    // 1) Tam eşleşme
    for (var i = 0; i < liste.length; i++)
    {
        if (isimAnahtari(liste[i].ad) === a) return { hedef: liste[i] };
    }

    // 2) Baş harflerle eşleşme (tek bir sonuç varsa)
    var adaylar = [];

    for (var j = 0; j < liste.length; j++)
    {
        if (isimAnahtari(liste[j].ad).indexOf(a) === 0) adaylar.push(liste[j]);
    }

    if (adaylar.length === 1) return { hedef: adaylar[0] };
    if (adaylar.length > 1) return { belirsiz: adaylar };

    return null;
}
```
