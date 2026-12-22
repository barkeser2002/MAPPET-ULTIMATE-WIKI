# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 6/17 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
    this.text(msg, x, (y || 130) + 14, TH.faint, 0.5);
};
// ---------------------------------------------------------------------
//  HARİTA EKRANI
//  Arazi katmanı bir kez gönderilir. Seçim, sahiplik, sağ panel ve hazine
//  çubuğu ayrı katmanlardır ve tıklayınca EKRAN YENİLENMEDEN güncellenir.
// ---------------------------------------------------------------------
var TS = 24;                       // karo boyutu
var MX = 12, MY = 66;              // harita başlangıcı
var PX = 312, PW2 = 198;           // sağ panel
var ACT_Y = 154;                   // eylem düğmeleri başlangıcı
// ---- piksel sprite'lar: satırlar + renk paleti
var SPR = {
    dag: { rows: ["....W....", "...WLD...", "..LLLDD..", ".LLLLDDD.", "LLLLLDDDD"], pal: { W: 0xffffff, L: 0x7d8497, D: 0x474d5f }, s: 2 },
    orman: { rows: ["..G...G..", ".GGG.GGG.", "GGGGGGGGG", "..T...T.."], pal: { G: 0x1e5a24, T: 0x5a3b1e }, s: 2 },
    ova: { rows: ["....g....", "g...g..g.", ".g.....g.", "...g.g..."], pal: { g: 0x3d7a2c }, s: 2 },
    col: { rows: ["...s.....", "s....s...", "..s....s.", ".....s..."], pal: { s: 0xa07c34 }, s: 2 },
    kar: { rows: ["..w...w..", "w.....w.w", "..w.w....", ".w.....w."], pal: { w: 0xffffff }, s: 2 },
    deniz: { rows: ["w..w.....", "..ww..w..", ".....ww.w"], pal: { w: 0x6fb0e6 }, s: 2 }
};
// ---------------------------------------------------------------------
//  EKRAN
// ---------------------------------------------------------------------
SCREENS.map = function (S, c, p, nav)
{
    var map = mapState(c), facs = facMap(c), i;
    var acts = provActions(c, p, nav);
    drawTerrain(new Pen(S.layer("terrain")));
    drawOwn(new Pen(S.layer("own")), map, facs);
```
