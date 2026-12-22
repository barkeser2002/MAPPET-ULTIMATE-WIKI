# animasyonamasyali.js — üst seviye kod

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
var SGN_GOVDE = 1;            // +1: gövde / uçuş eğimi ÖNE doğru
var SGN_KOL = 1;              // +1: kollar "ileri" derken gerçekten ileri
var SGN_KOL_Z = 1;            // +1: kollar "açık" derken gerçekten dışa doğru
var SGN_BACAK = 1;            // +1: bacaklar "ileri" derken gerçekten ileri
var SGN_BANK = 1;             // +1: viraj alırken doğru yöne yatar
var EFEKT = true;             // Parçacık efektleri (yeşil enerji, iz, şok dalgası)
var SES = true;               // Sesler
var HIZ_GOSTER = false;       // true: actionbar'a hızları yazar (eşikleri ayarlamak için)
var DEBUG = false;            // true: durum değişimlerini actionbar'a yazar
// Oyuncu hiçbir morph'ta değilse ve okunamıyorsa kullanılacak yedek morph (boş = kullanma)
var YEDEK_MORPH = '';
var K_AKTIF = "anim_aktif";   // Oyuncu state: paket açık mı
var K_LOOP = "anim_loop";     // Oyuncu state: döngü kimliği
var K_NABIZ = "anim_nabiz";   // Oyuncu state: döngünün son çalışma zamanı
var K_ORIJ = "anim_orijinal"; // Oyuncu state: paketten önceki morph (geri dönmek için)
// Varsayılan Alex/Steve pozu (morph'ta CustomPose yoksa kullanılır)
var UZUV_SIRASI = ["anchor", "body", "head", "left_arm", "right_arm", "left_leg", "right_leg", "bodywear", "left_armwear", "right_armwear", "left_legwear", "right_legwear", "outer"];
var ALEX_P = {
    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0],
    left_arm: [5.5, -2, 0], right_arm: [-5.5, -2, 0], left_leg: [2, -12, 0], right_leg: [-2, -12, 0],
    bodywear: [0, -6, 0], left_armwear: [0, -4, 0], right_armwear: [0, -4, 0],
    left_legwear: [0, -6, 0], right_legwear: [0, -6, 0], outer: [0, 4, 0]
};
```
