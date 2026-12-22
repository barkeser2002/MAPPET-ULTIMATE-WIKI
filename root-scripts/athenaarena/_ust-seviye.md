# athenaarena.js — üst seviye kod

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  ATHENA ARENA  -  D\u00fcello, Zar ve Cephe Sistemi (Mappet, server-side)
//  Dosya adi: athena_arena.js
//
//  main(c)  -> Arena'yi acar (tusa / komuta / item'a bagla)
//
//  Neden var? RP'de en cok sorun cikan yer savaslar: "vurdum / vurmadin",
//  Power Gaming tartismalari. Arena bunu adil, sunucu tarafli zarlarla,
//  sira tabanli ve kayitli bir sistemle cozer:
//   - Efsane + seviye (athena_rp.js verileri) -> HP / Guc / Savunma / Hiz
//   - Canli sira tabanli duello (Dostluk / Dereceli / Savas modlari)
//   - RP Zari: karakter ozelliklerine gore zar at, yakindaki oyunculara
//     duyurulur, personel icin denetim gunlugu tutulur
//   - Elo reytingi, siralama, mac gecmisi, canli mac izleme
//   - Savas modunda birlikler arasi "cephe skoru" (fetih kararlarina destek)
//
//  athena_rp.js ile ayni sunucu verisini okur (profil, efsane, birlik,
//  roller). O dosya olmadan da calisir (varsayilan degerlerle).
//
//  Turkce karakterler \u kodlariyla yazilidir, dosya kodlamasi fark etmez.
// =====================================================================
var CFG = {
    owners: [],                  // yonetici oyuncu adlari (athena_rp.js ile ayni liste)
    turnSeconds: 90,             // bir hamle icin beklenen sure (sonra zaman asimi ilan edilebilir)
    challengeSeconds: 180,       // meydan okuma gecerlilik suresi
    voidIdleMinutes: 15,         // bu kadar suredir hamle yoksa mac hukumsuz sayilir
    startRating: 1000,
    kFactor: 24,
    winPts: 15,                  // dereceli / savas maci kazanana RP puani
    losePts: 3,                  // katilim puani
```
