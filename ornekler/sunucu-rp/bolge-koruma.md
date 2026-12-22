# Örnek: Bölge koruma

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](bolge-koruma-2.md)

Yetkili iki köşede durup bölgeyi kaydeder. Üye olmayanlar içeride blok kıramaz, koyamaz, sandık ve kapı gibi bloklara tıklayamaz, su ve lav dökemez. Bir bölgenin içine daha küçük bir bölge kaydedilirse orada küçüğün üyeleri geçerli olur.

## Kurulum

1. `bolge-koruma` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `block_break` ve `block_place` tetikleyicilerine script bloğu ekle: script `bolge-koruma`, fonksiyon `kirma`.
3. `block_interact` tetikleyicisine aynı scripti `kullanma` fonksiyonuyla ekle.
4. `player_item_interact` tetikleyicisine aynı scripti `kova` fonksiyonuyla ekle.
5. `player_chat` tetikleyicisine aynı scripti `main` fonksiyonuyla ekle.
6. İlk dört tetikleyicide bu blok listenin başında dursun. Olay iptal edilince alttaki scriptler (kazanç, günlük, kilit) çalışmaz.
7. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için alt köşede `!bolge 1`, karşı üst köşede `!bolge 2`, sonra `!bolge kaydet ev` yaz. Yetkisi olmayan bir oyuncuyla blok kır, `!bolge uye ev <oyuncu>` yazıp yeniden dene.

## Kod

İndir: [bolge-koruma.js](../../raw/ornekler/sunucu-rp/bolge-koruma.js)

```javascript
// bolge-koruma.js: oyun içinden seçilen bölgede kırma, koyma ve sandık açmayı yalnız üyelere açar
// Tetikleyiciler: block_break -> kirma, block_place -> kirma, block_interact -> kullanma,
//                 player_item_interact -> kova, player_chat -> main

var KAYIT = "rp_bolgeler";

// Korunan bölgede yabancının sağ tıklayamayacağı bloklar
var KILITLI = /chest|shulker_box|furnace|hopper|dispenser|dropper|door|fence_gate|lever|button|brewing_stand|anvil|beacon/;
```
