# Örnek: Arsa satışı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](arsa-satisi-2.md)

Yetkili arsaların sınırlarını tabloya yazar, oyuncular içinde durup `!arsa al` ile satın alır. Arsada yalnız sahibi ve ortakları blok kırıp koyabilir. Satılmamış arsaya da kimse dokunamaz. `!arsa` bilgiyi gösterir, `!arsa sat` ödenen paranın yüzde 70'ini geri verir, `!arsa ortak <oyuncu>` ve `!arsa ayril <oyuncu>` ortakları yönetir.

## Kurulum

1. [Cüzdan](cuzdan.md) kurulu olsun, arsa parası `rp_para` state'inden kesilir.
2. `arsa-satisi` adlı bir script aç, aşağıdaki kodu yapıştır.
3. `ARSALAR` tablosuna kendi arsalarını yaz. Örnekteki koordinatlar uydurmadır.
4. `block_break` tetikleyicisine script bloğu ekle: script `arsa-satisi`, fonksiyon `koru`.
5. `block_place` tetikleyicisine de aynı scripti `koru` fonksiyonuyla ekle.
6. `player_chat` tetikleyicisine aynı scripti `main` fonksiyonuyla ekle.

Denemek için `rp_yetkili` değeri 0 olan bir oyuncuyla arsanın içinde blok kır, sonra `!arsa al` yazıp yeniden dene.

## Kod

İndir: [arsa-satisi.js](../../raw/ornekler/sunucu-rp/arsa-satisi.js)

```javascript
// arsa-satisi.js: tanımlı arsaları satma, sahibine ve ortaklarına inşaat izni verme
// Tetikleyiciler: block_break -> koru, block_place -> koru, player_chat -> main
// Komutlar: !arsa, !arsa al, !arsa sat, !arsa ortak <oyuncu>, !arsa ayril <oyuncu>

var PARA = "rp_para", KAYIT = "rp_arsalar";
var KISI_SINIRI = 2;               // bir oyuncu en çok kaç arsa alabilir
var IADE_ORANI = 0.7;              // geri satışta ödenen pay
var ORTAK_SINIRI = 8;              // bir arsada en çok kaç ortak olabilir
```
