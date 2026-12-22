# TelekineziByPolat.js — üst seviye kod

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
var TELEKINEZI_MENZIL    = 20;   // hedef kilitleme ve kontrol mesafesi (blok)
var TELEKINEZI_ACI_ESIGI = 15;   // derece - crosshair'e ne kadar yakin olmali
var TELEKINEZI_ARALIK    = -1;   // kac tick'te bir hedef guncellensin
// --- PARTIKUL / SES (v2) ---
var PARTIKUL     = true;         // false: butun partikul efektleri kapanir
var SES          = true;         // false: efekt sesleri kapanir
var EFEKT_ARALIK = 2;            // isin + halkalar her kac adimda bir cizilsin (1 = her adim, daha agir)
var BENDEN_PARTIKUL = false;      // false: bizden (el/isin baslangici) partikul cikmaz, sadece hedefte gorunur
var ISIN_NOKTA   = 24;           // isinda en fazla kac kirmizi nokta
var KIRMIZI      = [1.0, 0.05, 0.05];   // ana kirmizi: R, G, B (0-1; R sifir olmasin)
var KOYU_KIRMIZI = [0.55, 0.02, 0.02];  // iz / gölge tonu
var PARLAK       = [1.0, 1.0, 1.0];     // BEYAZ (vurgu, kometlerin basi, patlama cekirdegi)
var PEMBE        = [1.0, 0.55, 0.55];   // acik kirmizi / pembe gecis tonu
var CESITLI = true;                     // 10 farkli partikul turu
var TURLER = ['reddust','endRod','crit','magicCrit','portal','enchantmenttable','flame','fireworksSpark','witchMagic','dragonbreath'];
var BEYAZ_KIVILCIM = true;              // endRod (beyaz parlayan kivilcim) efekti
var YOGUNLUK     = 1.0;                 // efekt yogunlugu carpani (0.5 = daha hafif/hizli, 2 = daha yogun)
var TON          = [KIRMIZI, PARLAK, PEMBE, KOYU_KIRMIZI, PARLAK];   // renk paleti: kirmizi + beyaz + pembe
// ---------------------------------------------------
//  PARTIKUL / SES YARDIMCILARI
//  Partikul ya da ses adi yoksa / hata olursa sessizce atlanir, telekinezi bozulmaz.
// ---------------------------------------------------
var PT_ONBELLEK = {};
```
