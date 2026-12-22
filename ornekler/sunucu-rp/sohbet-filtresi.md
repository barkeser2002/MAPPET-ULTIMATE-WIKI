# Örnek: Sohbet filtresi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](sohbet-filtresi-2.md)

Yasak kelime içeren, izin verilmeyen bir adresi paylaşan, çok hızlı ya da aynı mesajı tekrar yazan oyuncunun mesajını iptal eder ve nedenini yalnız ona söyler. `KÖTÜ`, `k0tu`, `k.ö.t.ü` ve `k ö t ü` gibi yazımlar aynı kelime sayılır. Yetkililere uygulanmaz.

## Kurulum

1. Mappet panelinde `sohbet-filtresi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `YASAK` listesini kendi kelimelerinle doldur.
3. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `sohbet-filtresi`, fonksiyon `main`. [Susturma](susturma-uyari.md) bloğunun altında, bütün komut scriptlerinin üstünde dursun.

Denemek için yetkisiz bir hesapla `kötükelimeler` yaz. Yetkiliysen mesajın süzülmez.

## Kod

İndir: [sohbet-filtresi.js](../../raw/ornekler/sunucu-rp/sohbet-filtresi.js)

```javascript
// sohbet-filtresi.js: yasak kelime, bağlantı, tekrar ve büyük harf denetimi
// Tetikleyici: player_chat -> main (sohbet zincirinde susturmadan hemen sonra)

// Kelimenin tamamı eşleşir. Sonuna * koyarsan ekli hâlleri de yakalar: "kotukelime*" -> "kötükelimeler"
var YASAK = ["kotukelime*", "digerkelime"];
var IZINLI_ADRES = ["example.com"];
var KONUSMA = ["!b", "!f", "!me", "!do", "!ooc"];    // hız ve tekrar sınırı bu komutlara da uygulanır
var MUAF = ["!rapor"];             // raporda kötü söz alıntılanabilir
var ARA_MS = 700;                  // iki mesaj arası en az süre
var TEKRAR_MS = 15000;             // aynı mesaj bu süre içinde tekrar yazılamaz
```
