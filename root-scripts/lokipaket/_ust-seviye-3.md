# lokipaket.js — üst seviye kod

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var ANIM_FN = "";             // ANIM_ZORLA acikken: Animation.Fn (bos = yazilmaz)
var HIZLI_KOLLAR = "kanat";   // Ucusta kollar: "kanat" (elytra gibi acik) veya "ileri" (supermen)
var HOVER_ANIM = true;        // true: havada duragan icin ozel suzulme animasyonu.  false: karakterin kendi pozu
// Eller arkada (yavas yuruyus) kol donusu, derece. Karakterin kendi "eller arkada" degerleriyle ayni olsun
var KOL_ARKA_X = 45;
var KOL_ARKA_Y = 45;
// Hiz esikleri (blok/tick)
var HOVER_ESIK = 0.05;        // Ucarken bu yatay hizin alti (ve dikey hiz da dusukse) = havada duragan
var HOVER_DIKEY = 0.10;       // Ucarken bu dikey hizin alti sayilir "duragan"
var YAVAS_ESIK = 0.20;        // Ucarken bu yatay hizin alti (hover ustu) = YAVAS UCUS animasyonu
var KOSU_ESIK = 0.25;         // Yerde bu hizin ustu = kosu (Sprint basiliysa zaten kosu)
var HIZLI_ESIK = 0.62;        // Ucarken bu hizda elytra pozu tam yatay'a ulasir
// Yon isaretleri: bir animasyon ters yone gidiyorsa ilgili degeri -1 yap
var SGN_GOVDE = 1;            // +1: govde / ucus egimi ONE dogru
var SGN_KOL = 1;              // +1: kollar "ileri" derken gercekten ileri
var SGN_KOL_Z = 1;            // +1: kollar "acik" derken gercekten disa dogru
var SGN_BACAK = 1;            // +1: bacaklar "ileri" derken gercekten ileri
var SGN_BANK = 1;             // +1: viraj / yana giderken dogru yone yatar
var INIS_TICK = 26;           // Kahraman inisi suresi (tick)
var SELAM_TICK = 56;          // Loki selami suresi (tick)
var INIS_HIZ = 1.5;           // Kahraman inisi animasyon hizi (1 = eski hiz, buyudukce daha hizli)
var SELAM_HIZ = 1.5;          // Loki selami animasyon hizi (1 = eski hiz, buyudukce daha hizli)
```
