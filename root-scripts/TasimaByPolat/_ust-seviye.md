# TasimaByPolat.js — üst seviye kod

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](_ust-seviye-2.md)

```javascript
/*
 * MORPH AKTAR - Mappet 1.12.2
 * Script adı: morph_aktar
 *
 * Scripti çalıştırınca (1. çalıştırma - BAŞLAT):
 *   - Sana en yakın oyuncu bulunur.
 *   - O oyuncunun morphu, üzerindeki morphun "anchor" limbine YENİ bir body part olarak eklenir.
 *     (Morphunda zaten anchor'a bağlı parçalar varsa onlara dokunulmaz.)
 *     (Hedefin morphu yoksa parça eklenmez; gamemode ve teleport yine uygulanır.)
 *   - O oyuncu otomatik olarak gamemode 3'e (spectator) alınır.
 *   - O oyuncu, her 5 tickte bir sana teleport edilir.
 *   - Eski morphun kaydedilir.
 *
 * Scripti tekrar çalıştırınca (2. çalıştırma - DURDUR):
 *   - O oyuncu gamemode 0'a (survival) alınır.
 *   - Teleport döngüsü durur.
 *   - Senin morphun eski haline döner.
 *
 * anchorTemizle: Anchor limbindeki SON body part'ı (en son eklenen) kaldırır.
 */
var MENZIL = 3;               // (bakilanVarlik yardımcısı için) bakma menzili
var MAKS_MESAFE = 3;          // en yakın oyuncu en fazla kaç blok uzakta aranır (0 = sınırsız)
var TP_ARALIK = 5;             // kaç tickte bir teleport
var BASLAT_GM = 3;             // başlatınca hedefin gamemode'u (3 = spectator)
var DURDUR_GM = 0;             // durdurunca hedefin gamemode'u (0 = survival)
// Oyuncunun state'lerinde tutulan değerler
var STATE_AKTIF = "ma_aktif";
var STATE_HEDEF = "ma_hedef";
var STATE_ESKI_MORPH = "ma_eski_morph";
var STATE_DONGU = "ma_dongu";   // teleport döngüsünün kimliği (eski döngüleri durdurmak için)
var ANCHOR_LIMB = "anchor";    // hedef morphun takılacağı limb
// Eklenecek yeni anchor parçasının dönüşü (R) ve konumu (T)
```
