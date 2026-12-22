# Örnek: Meslek seçme menüsü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](meslek-menusu-2.md)

Bir iş bulma kurumu kurar. Oyuncu menüden meslek seçer ya da işten ayrılır, seçimi `rp_meslek` state'ine yazılır. Polis ve doktor menüde kapalı görünür, onları yetkili `!meslek ver` komutuyla atar. Bu bölümdeki bütün meslekli örnekler aynı state'i okur.

## Kurulum

1. `meslek-menusu` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Bir tetik bloğunun sağ tık alanına ya da NPC'nin etkileşim tetikleyicisine script bloğu ekle: script `meslek-menusu`, fonksiyon `main`.
3. `player_chat` tetikleyicisine aynı scripti `komut` fonksiyonuyla ekle.
4. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için bloğa sağ tıkla (yaratıcı modda eğilerek) ve bir meslek seç. Yetkili olarak `!meslek ver <oyuncu> polis` ve `!meslek sil <oyuncu>` yaz.

## Kod

İndir: [meslek-menusu.js](../../raw/ornekler/sunucu-rp/meslek-menusu.js)

```javascript
// meslek-menusu.js: meslek seçme menüsü, değiştirme bekleme süresi, izinli meslekler
// Tetikleyiciler: tetik bloğu ya da NPC tıklaması -> main, player_chat -> komut

var MESLEK = "rp_meslek";
var BEKLEME_MS = 24 * 3600000;     // meslek değiştirme aralığı
```
