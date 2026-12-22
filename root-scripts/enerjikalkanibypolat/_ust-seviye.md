# enerjikalkanibypolat.js — üst seviye kod

[← enerjikalkanibypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================
//  ENERJİ KALKANI  (Mappet script - 1.12.2 Forge)
//  Scripti çalıştır -> kalkan AÇILIR
//  Tekrar çalıştır  -> kalkan KAPANIR
// =====================================================
var ISIM = "Source";        // Chat mesajında görünen isim
var SCRIPT_ADI = "enerjikalkanibypolat";        // Mappet'teki bu scriptin adı. Boşsa otomatik bulmaya çalışır,
                            // "zamanlama hatası" çıkarsa buraya yaz. Örn: "kalkan"
var R = 3;                  // Kalkanın yatay yarıçapı (blok) -> (2R+1) x (2R+1) alan
var ALT = 1;                // Oyuncunun kaç blok altına insin
var UST = 4;                // Oyuncunun kaç blok üstüne çıksın
var MESAJ_MENZIL = 15;      // Chat mesajını duyanların mesafesi
var BAR = "═══════════════════════════";
var _cmdHata = 0;
```
