# ezo6.js — üst seviye kod

[← ezo6.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  YEŞİL YAKALAMA & FIRLATMA v2 — 1 BLOK YAKIN KİLİT + ORTA/HIZLI TEMPO
// =====================================================================
//  KULLANIM : Oyuncu hasar aldığında tetiklenen event'e bağla -> main
//  AKIŞ     :
//    - Hasar iptal edilir ("OyuncuAdi" hasar yemez)
//    - Sağ / Sol / Ön vuruşta:
//        1) Saldırgan vurduğu yöne (sağ/sol) göre OyuncuAdi'in 1 blok yakınına
//           gelip kitlenir ve vurduğu eli havada/uzanmış kalır
//        2) OyuncuAdi gövdesini hiç oynatmadan ORTA hızda ilgili kolunu
//           uzatıp saldırganın elini/kolunu tutar
//        3) Tutulan kol BİRAZ HIZLI savrulur ve saldırgan geriye fırlatılır,
//           sonra kol ve pozlar normale döner
//    - Arkadan vurulursa: animasyonsuz normal geriye püskürtülür
// =====================================================================
var CONFIG = {
    sahip:          "OyuncuAdi",
    yakinaMesafe:   1.0,       // saldırganın senin kaç blok yakınına çekilip kitleneceği
    firlatmaGucu:   2.75,      // geriye fırlatma yatay gücü
    firlatmaYuk:    0.75,      // fırlatmada hafif yukarı ivme
    arkaItmeGucu:   1.9,       // arkadan vuruşta normal geriye püskürtme gücü
    arkaItmeYuk:    0.35,      // arkadan vuruşta hafif yukarı ivme
    tutmaSure:      10,        // elini havada tutup senin kolunun uzanma süresi (orta hız, tick)
    firlatmaSure:   6,         // kolunu tutup geriye fırlatma süresi (biraz hızlı, tick)
    boyut:          64
};
var K_KOL_AKTIF = "yesil_kol_aktif";
var K_KOL_LOOP  = "yesil_kol_loop";
var YESIL = [
    [0.04, 1.00, 0.22],
```
