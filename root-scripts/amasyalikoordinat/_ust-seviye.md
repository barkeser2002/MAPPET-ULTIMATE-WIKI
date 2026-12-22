# amasyalikoordinat.js — üst seviye kod

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  EXPOSING  -  Koordinat Bul
//
//  Mappet panelinde script adı:  koordinat_bul   (sonuna .js yazma)
//
//  * Scripti çalıştır -> GUI açılır.
//  * Listede sunucudaki tüm çevrimiçi oyuncular görünür (mesafe/boyut fark etmez).
//  * Oyuncuyu seç -> [Koordinatını Öğren] -> koordinat SADECE scripti
//    kullanan kişinin sohbetine düşer (X, Y, Z, boyut, mesafe, yön).
//  * Arama kutusu ile isme göre filtrele, sayfalar arasında gez.
//
//  GÜVENLİK
//   - ALLOWED_PLAYERS: boşsa herkes kullanır, doluysa sadece bu oyuncular.
//   - EXEMPT_PLAYERS : Listede hiç görünmeyen / koordinatı öğrenilemeyen oyuncular.
//   - Bekleme süresi (COOLDOWN_MS) ve sunucu loguna kayıt (kim kimi sorguladı).
//   - Yetki her tıklamada tekrar kontrol edilir.
// =====================================================================
var CFG = {
    ALLOWED_PLAYERS: [],       // Boş = herkes. Örn: ["Admin1", "Admin2"]
    EXEMPT_PLAYERS: [],        // Asla gösterilmeyecek / sorgulanamayacak oyuncular
    SHOW_SELF: false,          // Kendini de listede göster
    COOLDOWN_MS: 3000,         // İki sorgu arası bekleme (ms), 0 = kapalı
    NOTIFY_TARGET: false,      // true: hedefe "biri konumunu öğrendi" mesajı gider
    ROWS: 5,                   // Sayfa başına oyuncu sayısı (en fazla 5 önerilir)
    SOUND: true,               // Başarılı sorguda sadece kullanana ses çal
    LOG: true                  // Sunucu loguna yaz
};
var K_SEL = "kb_sel";          // Seçili oyuncu
var K_FILTER = "kb_filter";    // Arama metni
var K_PAGE = "kb_page";        // Sayfa
```
