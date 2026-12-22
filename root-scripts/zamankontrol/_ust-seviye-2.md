# zamankontrol.js — üst seviye kod

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
var DONDU_DONGU_TICK = 4;             // zaman durmuşken kontrol aralığı
// Hız kademeleri
var HIZ_KADEMELERI = [
    { ad: "Normal", walk: 0, fly: 0, motion: 1, pot: 0, kazma: 0, zaman: 0, rts: 0, ac: "Her şey normal akar" },
    { ad: "Çok Yavaş", walk: 0.012, fly: 0.006, motion: 0.1, pot: 6, kazma: 4, zaman: -8, rts: 1, ac: "Zaman neredeyse durmuş gibi sürünür" },
    { ad: "Yavaş", walk: 0.035, fly: 0.018, motion: 0.25, pot: 4, kazma: 2, zaman: -4, rts: 1, ac: "Her şey ağır çekimde" },
    { ad: "Hızlı", walk: 0.22, fly: 0.11, motion: 1.8, pot: 3, kazma: 1, zaman: 15, rts: 30, ac: "Her şey seri ve çevik" },
    { ad: "Çok Hızlı", walk: 0.35, fly: 0.18, motion: 2.6, pot: 5, kazma: 3, zaman: 40, rts: 60, ac: "Dünya sizin etrafınızda uçar" }
];
var MAKS_DIKEY_YAVAS = 0.3, MAKS_DIKEY_HIZLI = 3.2, MAKS_YATAY_YAVAS = 0.5, MAKS_YATAY_HIZLI = 3.0;
var DURDUR_SURELERI = [["Süresiz", 0], ["5 sn", 5], ["10 sn", 10], ["30 sn", 30], ["60 sn", 60], ["5 dk", 300]];
var GERI_HIZLAR = [1, 2, 4, 8];
var ILERI_HIZLAR = [0.5, 1, 2, 4];
// ---------------------------------------------------------------------
//  ŞİFRE KORUMASI (tuzlanmış SHA-256 özeti; düz şifre scriptte yoktur)
//  Doğru şifre bir kez girilince oyuncu kalıcı olarak yetkilenir.
// ---------------------------------------------------------------------
var SIFRE_TUZ = "BURAYA_KENDI_TUZUNU_YAZ";
var SIFRE_HASH = "BURAYA_KENDI_SIFRE_OZETINI_YAZ";
// ---------------------------------------------------------------------
//  EKRAN BAŞLIKLARI (varsayılanlar; eskiden kaydedilmiş özel yazılar varsa onlar kullanılır)
// ---------------------------------------------------------------------
```
