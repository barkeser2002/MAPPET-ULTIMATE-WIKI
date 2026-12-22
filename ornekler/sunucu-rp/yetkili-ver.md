# Örnek: Yetkili verme ve alma

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](yetkili-ver-2.md)

Bu bölümdeki yönetici komutlarının hepsi oyuncunun `rp_yetkili` state'ine bakar: değeri 1 olan yetkilidir. Bu script o işareti sohbetten yönetir. `!yetki ver <oyuncu>` yetki verir, `!yetki al <oyuncu>` geri alır, `!yetki liste` kayıtlı yetkilileri yazar.

## Kurulum

1. Mappet panelinde `yetkili-ver` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `yetkili-ver`, fonksiyon `main`.
3. İlk yetkiliyi sunucu konsolundan ekle: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için yetkili hesapla `!yetki liste` yaz, sonra başka bir oyuncuya `!yetki ver <oyuncu>` ile yetki ver.

## Kod

İndir: [yetkili-ver.js](../../raw/ornekler/sunucu-rp/yetkili-ver.js)

```javascript
// yetkili-ver.js: bu bölümdeki yönetici komutlarının baktığı rp_yetkili işaretini yönetir
// Tetikleyici: player_chat -> main
// Komutlar: !yetki ver <oyuncu>, !yetki al <oyuncu>, !yetki liste
// İlk yetkiliyi sunucu konsolundan ekle: /mp state set <oyuncu> rp_yetkili 1

var KAYIT = "rp_yetkililer";       // uuid -> ad; yalnız listelemek için
```
