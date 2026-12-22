# KaranlikKollar.js — üst seviye kod

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](_ust-seviye-4.md)

```javascript
var BOSTA_ARKA       = 0.55;  // boştaki kolun ucu ne kadar arkada
var OMUZLUK          = true;  // false: omuz dikenleri kapanır
var AURA             = true;  // false: kolun etrafındaki duman kapanır
var MOR_VURGU        = true;  // false: koyu mor vurgu partikülleri kapanır
var PARTIKUL         = true;  // false: kol partikülleri kapanır
var SES              = true;  // false: vuruş sesi kapanır
var KARA      = [0.01, 0.0, 0.0];     // SİYAH (R sıfır olursa kırmızı görünür, o yüzden 0.01)
var KARA_GRI  = [0.12, 0.12, 0.12];   // koyu gri vurgu (derinlik hissi)
var KARA_MOR  = [0.30, 0.0, 0.42];    // koyu mor vurgu (parıltı hissi)
var DEBUG     = false;
var K_AKTIF = "kk_aktif";     // OYUNCU state: kollar açık mı
var K_LOOP  = "kk_loop";      // OYUNCU state: döngü kimliği
var K_NABIZ = "kk_nabiz";     // OYUNCU state: döngünün son çalışma zamanı (oyuncu çıkarsa takılı kalmasın)
// ---------------------------------------------------
//  PARTİKÜL YARDIMCILARI
//  Partikül adı yoksa / hata olursa sessizce atlanır, script bozulmaz.
// ---------------------------------------------------
var PT_ONBELLEK = {};
// ---------------------------------------------------
//  KOLLARIN GEOMETRİSİ
// ---------------------------------------------------
// ---------------------------------------------------
//  VURUŞ ALGILAMA
// ---------------------------------------------------
// ---------------------------------------------------
//  EK HASAR (fırlatılana NET SAVURMA_HASAR kadar)
// ---------------------------------------------------
```
