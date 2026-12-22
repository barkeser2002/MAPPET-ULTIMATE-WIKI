# Örnek: Kelepçe

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](kelepce-2.md)

Mesleği polis olan oyuncu yakındaki birine bakıp `!kelepce` yazar. Kelepçelenen yavaşlar, polisten uzaklaşınca yanına çekilir, blok kıramaz ve koyamaz, kapı açamaz, eşya kullanamaz ve kimseye vuramaz. Herhangi bir polis `!coz` ile çözer.

## Kurulum

1. `kelepce` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `kelepce`, fonksiyon `main`.
3. `server_tick` tetikleyicisine `cek` fonksiyonuyla ekle, `Frequency` 10 olsun.
4. Şu beş tetikleyiciye `engelle` fonksiyonuyla ekle: `block_break`, `block_place`, `block_interact`, `player_item_interact`, `entity_damaged`. Bu bloklar öteki scriptlerden önce dursun.
5. Kendini polis yap: `/mp state set <oyuncu> rp_meslek polis`.

Denemek için ikinci bir oyuncu gerekir. Ona bakıp `!kelepce` yaz, sonra 5 bloktan fazla uzaklaş.

## Kod

İndir: [kelepce.js](../../raw/ornekler/sunucu-rp/kelepce.js)

```javascript
// kelepce.js: polis baktığı oyuncuyu kelepçeler; kelepçeli peşinden gelir, blok kullanamaz
// Tetikleyiciler: player_chat -> main (!kelepce, !coz), server_tick (Frequency 10) -> cek,
//                 block_break, block_place, block_interact, player_item_interact, entity_damaged -> engelle

var MENZIL = 4;                    // kelepçe takma uzaklığı
var IP = 5;                        // bundan uzaklaşınca polisin yanına çekilir
var YAVASLIK = 2;                  // yavaşlık iksirinin gücü (0 en hafif)
```
