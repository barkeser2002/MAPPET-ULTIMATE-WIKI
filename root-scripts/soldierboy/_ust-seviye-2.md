# soldierboy.js — üst seviye kod

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   patlama     -> NUKLEER SALINIM (depo en az %20 dolu olmali)
//   sbGiris / sbCikis -> oyuncu girisi / cikisi tetikleyicileri
//   sbAcil      -> yonetici: suren patlamayi keser (guc alinanlari geri VERMEZ)
//
//   UYARI: yikim ayari AKTIFKEN gercek bloklar silinir. korumaBolgeleri'ni doldur, yedek al!
// =====================================================================
var AYAR = {
    sahipler: [],            // gucu kullanabilecekler (kucuk harf). Bos = esyaya sahip herkes. DOLDUR!
    yoneticiler: [],         // "Bilesik V geri ver" / super isaretleme yetkisi. Bos = sahipler
    korumali: [],            // patlamadan etkilenmeyecek oyuncular (kucuk harf)
    dongu: 2,                // dongu araligi (tick)
    sarjHizi: 18,            // saniyede dolan radyasyon (%)
    pasifSarj: 0.5,          // bosta saniyede dolan radyasyon (%) ...
    pasifTavan: 40,          // ... bu seviyeye kadar
    minPatlama: 20,          // en az bu kadar sarj gerekir (%)
    bekleMs: 20000,          // iki salinim arasi bekleme
    yaricap: [0, 18, 30, 48],        // guc seviyesi: taktik, standart, nukleer (blok)
    hasar: [0, 40, 80, 150],         // merkezdeki en yuksek hasar (HP), sarj oranina gore olceklenir
    yikimYukseklik: [0, 22, 32, 45], // zeminden yukari silinen yukseklik
    yikimDerinlik: 2,        // zeminin altina silinen derinlik
    kraterDerinlik: [0, 5, 8, 12],
    korumaBolgeleri: [],     // yikimdan korunan alanlar: [[x1, z1, x2, z2], ...]
    fallout: 400,            // serpinti suresi (tick)
    yikimKomutSayisi: 70,    // bir dongu adiminda calistirilacak en fazla /fill
    // BILESIK V: super sayilma ve guc silme
```
