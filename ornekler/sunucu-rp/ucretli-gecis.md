# Örnek: Ücretli geçiş

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ucretli-gecis-2.md)

Oyuncu gişedeki bloğa sağ tıklar, 20 TL ödenir ve demir parmaklıklar beş saniye kalkar. Polis ve doktor ücretsiz geçer. Geçiş zaten açıkken tıklayandan ikinci kez para alınmaz.

## Kurulum

1. [Cüzdan](cuzdan.md) kurulu olsun, ücret `rp_para` state'inden kesilir.
2. `ucretli-gecis` adlı bir script aç, aşağıdaki kodu yapıştır.
3. Bariyeri demir parmaklıkla kur, yanına Mappet'in tetikleyici bloğunu koy.
4. `BAS` ve `SON` değerlerine bariyerin iki köşesini, tetikleyici bloğa göre kayma olarak yaz.
5. Yaratıcı modda tetikleyici bloğa sağ tıkla, sağ tık alanına script bloğu ekle: script `ucretli-gecis`, fonksiyon `main`.

Denemek için hayatta kalma modunda (ya da yaratıcı modda eğilerek) bloğa sağ tıkla.

## Kod

İndir: [ucretli-gecis.js](../../raw/ornekler/sunucu-rp/ucretli-gecis.js)

```javascript
// ucretli-gecis.js: ücret ödeyince bariyeri birkaç saniye açan gişe
// Tetikleyici: tetikleyici bloğun sağ tık (right click) alanı -> main

var PARA = "rp_para";
var UCRET = 20;
var ACIK_TICK = 100;               // bariyer kaç tick açık kalsın

// Bariyer blokları: iki köşe, tetikleyici bloğa göre kayma
var BAS = [1, 0, 2], SON = [1, 1, 4];
var BLOK = "minecraft:iron_bars";

// Ücretsiz geçen meslekler (rp_meslek state'i)
var MUAF = ["polis", "doktor"];
```
