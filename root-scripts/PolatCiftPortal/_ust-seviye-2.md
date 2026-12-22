# PolatCiftPortal.js — üst seviye kod

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//       -> döngü durur
//
//  Önemli:
//     * HERKES kullanabilir (HERKES_KULLANSIN = true). Sadece sen istersen false yap:
//       o zaman SAHIP_ADI ve YETKILILER kullanır.
//     * Hedef YERDEYSE önce otomatik 5 blok havaya çıkarılır, sonra döngü başlar.
//     * "koruma_sistemi.js" ile koruması AÇIK olan oyuncuya uygulanmaz (IGNORE_KORUMA = true
//       yaparsan korumayı da yok sayar; ama koruma ışınlanmayı geri alacağı için zaten bozulur).
//     * 40 hasar normal bir oyuncuyu (20 can) ilk geçişte öldürür. Döngü, oyuncu ölünce biter.
//       Daha uzun sürmesini istiyorsan HASAR değerini düşür.
//     * Yaratıcı moddaki / uçan oyuncu süzülmeyi uçarak bozabilir.
// ============================================================================
// --- YETKİ ---
var HERKES_KULLANSIN = true;   // true: script herkese açık | false: sadece SAHIP_ADI ve YETKILILER kullanır
var SAHIP_ADI     = "OyuncuAdi";   // HERKES_KULLANSIN = false iken kullanabilen kişi (büyük/küçük harf fark etmez)
var YETKILILER    = [];        // başka kullanabilecekler. Örn: ["Ali", "Veli"]
var IGNORE_KORUMA = false;     // true: koruma_sistemi.js ile korunan oyuncuyu da dahil et
// --- HEDEF SEÇİMİ ---
var MENZIL        = 64;        // baktığın oyuncu en fazla kaç blok uzakta olabilir
var TOLERANS      = 0.9;       // nişan toleransı (blok): oyuncunun gövdesine yakın bakman yeterli
// --- DÖNGÜ ---
var HASAR         = 40;        // her geçişte alınan hasar
var SUZUL_SEVIYE  = 230;       // iniş hızı: 254 = çok yavaş (~1 blok/sn) | 253 = ~2 blok/sn | 252 = ~3 blok/sn (varsayılan)
```
