# eldrixkorku.js — sahne_karanlik() (satır 1990)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Karanlık fısıltı: ekran kararır, satırlar tek tek belirir
function sahne_karanlik(ui, i, n, tohum, metin)
{
    var satirlar = metinSatirlari(metin, "Gerçek değil...|Hepsi sahte.|Etrafına bak.|Kimse yok.");

    tamGrafik(ui).rect(argb(0xF2, 0x000000));

    for (var j = 0; j < satirlar.length && j <= i; j++)
    {
        var yeni = (j === i);

        ortaEtiket(ui, (yeni ? S + "f" : S + "8") + satirlar[j], (j - (satirlar.length - 1) / 2) * 18, 0xFFFFFF, 420);
    }
}
```
