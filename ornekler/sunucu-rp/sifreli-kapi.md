# Örnek: Şifreli kapı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](sifreli-kapi-2.md)

Oyuncu kapının yanındaki bloğa sağ tıklar ve ekrana tuş takımı gelir. Doğru şifrede demir kapı dört saniye açılıp kapanır. Üç yanlış denemeden sonra oyuncu bir dakika bekler ve sunucu günlüğüne uyarı yazılır.

## Kurulum

1. `sifreli-kapi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Demir kapıyı kur, yanına Mappet'in tetikleyici bloğunu koy.
3. `KAPILAR` tablosuna bloğun koordinatını, şifreyi ve kapının alt yarısının koordinatını yaz.
4. Yaratıcı modda tetikleyici bloğa sağ tıkla, sağ tık alanına script bloğu ekle: script `sifreli-kapi`, fonksiyon `main`.

Denemek için hayatta kalma modunda (ya da yaratıcı modda eğilerek) bloğa sağ tıkla. Blok tabloda yoksa script koordinatını sohbete yazar, oradan kopyalayabilirsin.

## Kod

İndir: [sifreli-kapi.js](../../raw/ornekler/sunucu-rp/sifreli-kapi.js)

```javascript
// sifreli-kapi.js: tuş takımı ekranı; doğru şifrede demir kapı birkaç saniye açılır
// Tetikleyici: tetikleyici bloğun sağ tık (right click) alanı -> main

// Anahtar: tetikleyici bloğun koordinatı. kapi: demir kapının ALT yarısı
var KAPILAR = {
    "100,64,200": { sifre: "4721", kapi: [102, 64, 200] },
    "110,64,200": { sifre: "9035", kapi: [112, 64, 200] }
};

var ACIK_TICK = 80;
var DENEME = 3, KILIT_MS = 60000;  // üç yanlıştan sonra bir dakika bekleme
```
