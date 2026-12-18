# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 18/26 · [önceki](_ust-seviye-17.md) · [sonraki](_ust-seviye-19.md)

```javascript
// Kapatmak icin CFG.fx3d = false (eski parcacik efektleri her durumda calisir).
var FX = { kalan: 0, onbellek: {}, boyut: 0 };
// Renkler (ARGB): yesil Doom buyusu, turkuaz Tech, beyaz cekirdek, mor lanet, kizil, altin
var FXR = { yesil: 0xff3dff8a, turkuaz: 0xff3fe8ff, mavi: 0xff4d8dff, beyaz: 0xffffffff, mor: 0xffb04dff,
    koyu: 0xff1d7a3e, kizil: 0xffff4a3a, altin: 0xffffd24a, turuncu: 0xffff9a3a, duman: 0xaa707070 };
// ============================================================================
//  KARAKTER ANIMASYONLARI  (Doom morph'unun kemik pozlari)
// ============================================================================
// Her yetenek Doom morph'una kendi hareketini oynatir: kollar, govde, bas, bacaklar ve "anchor" (tum govde).
// Blockbuster ayni morph'un yeni pozunu alinca eski pozdan yenisine yumusak gecer (morph'taki Animation).
// Poz birimleri: R = derece [x, y, z]; x eksi = kol one/yukari, kol z: sag kol eksi / sol kol arti = yana acilir,
// govde x arti = one egilir. P = morph'taki yerine eklenen kayma (piksel), anchor P y arti = havalanir.
// Tek seferlik animasyon: kareler [tick, poz, gecis tick'i, egri]. Surekli durumlar (ucus, kalkan, isin ...)
// bitene kadar kendi pozunda kalir; bitince ANIM["<ad>_bit"] varsa onu oynatir.
// Egri numaralari (mclib Interpolation): 5 CUBIC_OUT, 8 EXP_OUT, 11 BACK_OUT, 14 ELASTIC_OUT, 21 SINE_INOUT.
var POZ = {
    giris1:   { right_arm: { R: [0, 0, -75] }, left_arm: { R: [0, 0, 75] }, head: { R: [-25, 0, 0] }, body: { R: [-8, 0, 0] } },
    giris2:   { right_arm: { R: [-15, 0, -20] }, left_arm: { R: [-15, 0, 20] }, head: { R: [5, 0, 0] } },
    hazir:    { right_arm: { R: [-20, 0, -12] }, left_arm: { R: [-20, 0, 12] }, body: { R: [6, 0, 0] }, head: { R: [-4, 0, 0] },
```
