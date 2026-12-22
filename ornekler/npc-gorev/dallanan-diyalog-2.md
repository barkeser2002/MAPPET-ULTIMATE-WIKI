# Örnek: Dallanan diyalog penceresi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](dallanan-diyalog.md) · [sonraki](dallanan-diyalog-3.md)

## Kod (devamı)

```javascript
// Konuşma ağacı. kosul: seçenek ne zaman görünür. etki: seçilince ne olur. git: sonraki düğüm (yoksa kapanır).
var DUGUM = {
    giris: {
        metin: "Hoş geldin yolcu. Kusura bakma, köyün yarısı ateşler içinde yatıyor, başımı kaşıyacak vaktim yok.",
        secenek: [
            { yazi: "Ne oldu bu köye?", git: "hastalik" },
            { yazi: "Gelincikleri getirdim.", git: "tesekkur", kosul: otuVar, etki: otuVer },
            { yazi: "Bana da şifa ver.", git: "sifa", kosul: yardimEtti, etki: iyilestir },
            { yazi: "Kolay gelsin." }
        ]
    },
    hastalik: {
        metin: "Kuyuya bir şey karıştı. İlacı biliyorum ama gelinciğim bitti. Bana " + OT_ADET + " tane getirebilir misin?",
        secenek: [
            { yazi: "Getiririm, söz.", git: "soz", kosul: sozVermedi, etki: sozVer },
            { yazi: "Kuyuya kim ne karıştırmış olabilir?", git: "kuyu" },
            { yazi: "Benim işim değil.", git: "kirgin" }
        ]
    },
    kuyu: {
        metin: "Geçen gece kuyunun başında kapüşonlu birini gördüler. Eski değirmene doğru gitmiş.",
        secenek: [
            { yazi: "Değirmene bakarım.", etki: degirmeniOgren },
            { yazi: "Başka bir şey soracaktım.", git: "giris" }
        ]
    }
};
```
