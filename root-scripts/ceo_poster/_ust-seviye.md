# ceo_poster.js — üst seviye kod

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  ATHENA RULETI — KASA + KOMIK ODULLER  (Mappet 1.12.2 / Nashorn)
//  Calistirinca TUM oyunculara:
//   1) CS tarzi rulet: kartlar kayar, yavaslar, RASTGELE odul cikar
//      (CEO posteri, Kaybolma Esyasi, komik NBT'li esyalar).
//   2) Cikan odul oyuncuya verilir + odule ozel komik efekt.
//   3) CEO posteri cikarsa: "CEO'yu ogrenmek ister misin?"
//      [Evet]  -> davul + daktilo "C.E.O" + poster ZIPLAYARAK buyur + konfeti + fanfar
//      [Hayir] -> "Emin misin? :(" -> [Eminim] -> huzunlu trompet "wah wah wah",
//                 tavuk sesleriyle FIRLDONDURARAK 200 blok yukari roket.
//
//  ONEMLI: Script ID'si SCRIPT_ID ile ayni olmali (varsayilan "ceo_poster").
//  Java.type KULLANMAZ -> ClassFilter guvenlik yamasinda calisir.
//  Calistir: /mp script exec @p ceo_poster
// =====================================================================
var SCRIPT_ID  = "ceo_poster";   // Mappet'teki script adi
var POSTER_URL = "https://ornek.com/ceo-poster.jpg";
var POSTER_W   = 165;
var POSTER_H   = 195;
var UCUS_BLOK  = 200;
var UCUS_HIZ   = 4;
// --- kasa ---
var KART_SAYISI = 40;
var KAZANAN     = 34;
var KART_W      = 64;
var KART_H      = 84;
var ARALIK      = 6;
var PENCERE     = 160;
var SURE_TICK   = 110;
var BEKLE_TICK  = 40;
var HOLOGRAM_TICK = 160;
var PANEL_RENK  = 0xff101010;
// Odul havuzu: kisa = kart yazisi, renk = ARGB nadirlik, agirlik = cikma sansi,
// nbt = esya (createItemNBT), ses/mesaj = cikinca komik tepki.
// "ceo" = CEO posteri (soru menusu acar), "kaybolma" = verdigin NBT.
var ODULLER = [
    { kisa: "§6§lCEO", ad: "§6§lCEO POSTERI", renk: 0xffe4ae39, agirlik: 14, ozel: "ceo",
```
