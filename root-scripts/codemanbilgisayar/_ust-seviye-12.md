# codemanbilgisayar.js — üst seviye kod

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 12/12 · [önceki](_ust-seviye-11.md)

```javascript
// =====================================================================
//  MAYIN TARLASI
// =====================================================================
var MAYIN_SEVIYE = { kolay: [9, 9, 10], orta: [14, 10, 22], zor: [18, 12, 40] };
var MAYIN_RENK = [0, 0xff4f8dff, 0xff3ecf8e, 0xffef5350, 0xff9b5de5, 0xffe8772e, 0xff0ea5c6, 0xffffffff, 0xffa3aab8];
// =====================================================================
//  ARAYUZ DURUMU (bellekte)
// =====================================================================
var TB = {
    tb_para:  { max: 40 },  tb_rara: { max: 24 }, tb_dara: { max: 24 },
    tb_kime:  { max: 120 }, tb_konu: { max: 60 }, tb_mesaj: { alan: true },
    tb_dosya: { alan: true }, tb_baslik: { max: 28 }, tb_modal: { max: 40 },
    tb_imza:  { alan: true }, tb_oto: { alan: true }, tb_hb: { max: 70 }, tb_hd: { alan: true }
};
var KATMANLAR = ["g_duvar", "g_ust", "g_app", "g_tuval", "g_ovl"];
// =====================================================================
//  CIZIM MOTORU
//  kat: { duvar, ust, app, ovl, tuval } -> sadece istenen katmanlar yeniden
//  cizilir; canli modda yalnizca degisenler oyuncuya gonderilir.
// =====================================================================
var KOMP = null;   // arayuz acilirken builder bilesenleri
```
