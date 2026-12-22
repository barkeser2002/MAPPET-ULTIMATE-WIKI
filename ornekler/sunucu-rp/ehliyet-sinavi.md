# Örnek: Ehliyet sınavı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](ehliyet-sinavi-2.md)

Sürücü kursundaki bloğa ya da NPC'ye tıklayan oyuncu ücreti öder ve beş soruluk sınava girer. En az dört doğru yapan ehliyet alır (`rp_ehliyet` 1 olur). Kalan oyuncu yarım saat sonra yeniden deneyebilir.

## Kurulum

1. `ehliyet-sinavi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Bir tetik bloğunun sağ tık alanına ya da NPC'nin etkileşim tetikleyicisine script bloğu ekle: script `ehliyet-sinavi`, fonksiyon `main`.
3. [Cüzdan](cuzdan.md) scripti kurulu olsun, sınav 250 TL'dir.

Denemek için bloğa sağ tıkla (yaratıcı modda eğilerek). Yeniden denemeden önce state'leri sıfırla: `/mp state set <oyuncu> rp_sinav_an 0` ve `/mp state set <oyuncu> rp_ehliyet 0`.

## Kod

İndir: [ehliyet-sinavi.js](../../raw/ornekler/sunucu-rp/ehliyet-sinavi.js)

```javascript
// ehliyet-sinavi.js: çoktan seçmeli sınav menüsü, geçene ehliyet
// Tetikleyici: tetik bloğu ya da NPC tıklaması -> main

var UCRET = 250, GECME = 4;        // en az kaç doğru
var BEKLEME_MS = 30 * 60000;       // kalan kişi yarım saat sonra yeniden girer

// dogru: seçenek sırası (0'dan başlar). Doğru cevap istemciye hiç gönderilmez
var SORULAR = [
    { soru: "Kırmızı ışıkta ne yapılır?", secenek: ["Hızlanılır", "Durulur", "Korna çalınır"], dogru: 1 },
    { soru: "Şehir içinde hız sınırı kaçtır?", secenek: ["50", "90", "120"], dogru: 0 },
    { soru: "Ambulans arkadan geliyorsa?", secenek: ["Önü kesilir", "Yarışılır", "Yol verilir"], dogru: 2 },
    { soru: "Yaya geçidinde yaya varsa?", secenek: ["Durulur", "Selektör yapılır", "Devam edilir"], dogru: 0 },
    { soru: "Emniyet kemeri kime zorunludur?", secenek: ["Şoföre", "Öndekilere", "Herkese"], dogru: 2 }
];
```
