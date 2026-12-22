# amasyalimentalhistory.js — üst seviye kod

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
    kalkan: { "oyuncuadi": 3 },        // ZİHİN KALKANI: oyuncu -> 0..3 (kalkan kadar anı seviyesi şifreli kalır)
    korumali: ["oyuncuadi"],           // makineye hiç bağlanamayacaklar
    sohbetKaydi: true,                // sohbet satırları kaydedilsin mi
    sohbetMin: 4,                     // bundan kısa mesajlar kaydedilmez
    konumAralikSn: 30,                // konum örnekleme aralığı
    mekanMesafe: 80,                  // bu kadar uzağa gidince "mekan" kaydı
    rutinKap: 320, onemliKap: 120,    // oyuncu başına saklanan olay sayısı
    maxAni: 30,                       // oyuncu başına en fazla anı
    oynatSn: 3,                       // otomatik oynatmada sahne süresi (saniye)
    sinemaSn: 4,                      // sinematik modda sahne süresi (saniye)
    sarsinti: true,                   // bağlantı bitince denek kısa süre sersemlesin
    direnc: true,                     // denek sohbetten direnebilsin (tarama yavaşlar / geri gider)
    direncGuc: 5,                     // her direnişte kaybedilen tarama yüzdesi (kalkan başına +3)
    direncBeklemeMs: 2500,            // iki direniş arası
    direncIfadeleri: ["direniyorum", "hayir", "dur", "birakin beni", "cikarin beni", "yeter", "cekil", "girme"],
    arsivMax: 20,                     // saklanabilen kimlik dosyası sayısı
    // Tarama derinlikleri: [ad, okunabilen en yüksek gizlilik, süre çarpanı]
    derinlikler: [["Yüzeysel", 1, 0.6], ["Derin", 2, 1.0], ["Mutlak", 3, 1.9]],
    athena: true,                     // Athena RP sistemi varsa sicil / RP kayıtlarını filme ekle
```
