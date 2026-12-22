# Örnek: Athena diyalog

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](athena-diyalog.md) · [sonraki](athena-diyalog-3.md)

## Kod

```javascript
// ATHENA DİYALOG - Harf harf yazılan konuşma ve dallanan seçenekler.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu NPC'nin tıklama tetikleyicisine bağla.

var KISI = "Demirci Hasan";
var HIZ = 3;                                 // 2 tick'te kaç harf yazılsın
var SATIR_BOYU = 46;                         // bir satırdaki en çok harf

// git: açılacak sahne, "" kapatır. yap: seçilince çalışan iş (isteğe bağlı).
var SAHNE = {
    giris: {
        yazi: "Hoş geldin yolcu! Ocağım bütün gün yanar, çekicim hiç susmaz. Sana nasıl yardım edebilirim?",
        secenek: [
            { yazi: "Bana iş ver", git: "is" },
            { yazi: "Bu kasaba neresi?", git: "kasaba" },
            { yazi: "Hoşça kal", git: "" }
        ]
    },
    kasaba: {
        yazi: "Burası Taşköprü. Köprüyü dedemin dedesi yapmış. Geceleri kuzey ormanına girme, oradan dönen az.",
        secenek: [{ yazi: "Başka bir şey soracağım", git: "giris" }, { yazi: "Teşekkürler", git: "" }]
    },
    is: {
        yazi: "Demirim bitti. Bana biraz demir getirirsen sana sağlam bir kılıç döverim. Anlaştık mı?",
        secenek: [
            { yazi: "Anlaştık", git: "kabul", yap: function (c, p) { p.getStates().setNumber("hasan_is", 1); } },
            { yazi: "Şimdi olmaz", git: "" }
        ]
    },
    kabul: { yazi: "Güzel! Madenler batı tepesinde. Yolun açık olsun.", secenek: [{ yazi: "Görüşürüz", git: "" }] }
};
```
