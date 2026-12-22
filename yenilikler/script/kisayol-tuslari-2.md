# Kısayol tuşlarını scriptten kurma (setHotkey)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](kisayol-tuslari.md) · [sonraki](kisayol-tuslari-3.md)

## Tuş kodları

| Tuş | Kod |
|---|---|
| Klavye | LWJGL kodu, 1–255: Q 16, W 17, E 18, R 19, A 30, S 31, D 32, F 33, G 34, Z 44, X 45, C 46, V 47 |
| Fare | düğme numarası − 100: sol −100, sağ −99, orta −98, yan düğmeler −97 ve −96 |

Tekerleği çevirmek tetikleyici olamaz. Tuşlar yalnızca ekranda pencere açık değilken çalışır (sohbet, envanter ve arayüz açıkken çalışmaz).

## Örnek: script kendi tuşlarını kursun

Scripti bir kez `/mp script exec <oyuncu> guc kur` ile çalıştır. Başka scriptin tuşunu ezmemek için önce tuşun boş ya da zaten kendisinin olup olmadığına bakar:

```javascript
// Dosya: guc.js
var TUSLAR = [
    { kod: 34, ad: "G", fonksiyon: "kalkan", birakmada: false },
    { kod: 16, ad: "Q", fonksiyon: "sarj", birakmada: true }
];

function tusDolu(sunucu, kod)
{
    var kodlar = sunucu.getHotkeys();

    for (var i = 0; i < kodlar.size(); i++)
    {
        if (kodlar.get(i) == kod) return true;
    }

    return false;
}

function kur(c)
{
    var sunucu = c.getServer();

    for (var i = 0; i < TUSLAR.length; i++)
    {
        var t = TUSLAR[i];
        var sahip = sunucu.getHotkeyScript(t.kod);

        if (tusDolu(sunucu, t.kod) && sahip != "guc")
        {
            c.send("§c" + t.ad + " tuşu dolu: " + (sahip || "script dışı tetikleyici"));
            continue;
        }

        sunucu.setHotkey(t.kod, "guc", t.fonksiyon, t.birakmada);
        c.send("§a" + t.ad + " → " + t.fonksiyon);
    }
}
```
