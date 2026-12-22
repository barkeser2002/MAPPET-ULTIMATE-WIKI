# lokipaket.js — üst seviye kod

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//     senin interpolation ayarini degistirmez. Ic ice morphlardaki (BodyParts) Animation
//     bloklari ve uzuvlardaki ek anahtarlar da olduklari gibi korunur.
//     (Istersen ANIM_ZORLA = true yaparak sabit bir Interp / Fn dayatabilirsin.)
//
//   FONKSIYONLAR
//   main       Paketi AC / KAPAT
//   animTest   Animasyonlari sirayla oynatir (denemek / yon ayari icin). Tekrar calistirinca durur.
//
//   NOTLAR
//   * Animasyonlar Blockbuster MODEL morphlarinda (CustomPose destekleyen) calisir.
//   * Kol/bacaklarin "Fixate" (F:1b) ayari animasyon sirasinda acilir, vanilla sallanma binmesin diye.
//   * Bir poz ters gorunuyorsa asagidaki SGN_ ayarlarindan ilgilisini -1 yap.
//     (Viraj yatisi ters ise SGN_BANK = -1.)
//   * Hiz esikleri sunucuna gore degisir: HIZ_GOSTER = true yap, actionbar'daki hizlara bak.
// =====================================================================
// ---------------------------------------------------
//  KIM KULLANABILIR
// ---------------------------------------------------
var SAHIP = "";               // bos = herkes. Isim yazarsan sadece o oyuncu kullanabilir
// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var ADIM_TICK = 1;            // Guncelleme sikligi (tick). 1 = en akici. Sunucu laglanirsa 2 yap
var GECIS_TICK = 4;           // Bir animasyondan digerine gecis suresi (tick)
// Karakterin ekli animasyonu (Interp / Fn / Animates) korunur. Sabit deger dayatmak istersen:
var ANIM_ZORLA = false;       // true: asagidaki degerleri tum pozlarda yaz (karakterinkini ezer)
var ANIM_INTERP = 10;         // ANIM_ZORLA acikken: Animation.Interp
```
