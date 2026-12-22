# TelsizByPolat.js — sohbetYazisi() (satır 139)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sohbeti ekranda gösterilecek yazıya çevirir. Tüm mesajlar yazıya girer,
// uzunluğu kaydırmalı kutu halleder.
function sohbetYazisi(c, satirlar, benimIsim)
{
    if (satirlar.length === 0)
    {
        return "[7Henüz mesaj yok. İlk mesajı sen yaz!";
    }

    var parcalar = [];

    for (var i = 0; i < satirlar.length; i++)
    {
        var idx = satirlar[i].indexOf("|");
        var kimden = satirlar[i].substring(0, idx);
        var metin = satirlar[i].substring(idx + 1);
        var ad = kimden === benimIsim ? "Sen" : etiket(c, kimden);

        parcalar.push((kimden === benimIsim ? "[a" : "[b") + ad + "[r: " + metin);
    }

    if (YENI_MESAJ_USTTE)
    {
        parcalar.reverse();
    }

    return parcalar.join("\n");
}
```
