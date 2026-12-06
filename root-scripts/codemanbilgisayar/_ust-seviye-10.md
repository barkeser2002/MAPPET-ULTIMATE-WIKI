# codemanbilgisayar.js — üst seviye kod

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 10/12 · [önceki](_ust-seviye-9.md) · [sonraki](_ust-seviye-11.md)

```javascript
    if (ikon) { this.i(ikon, x + 10, y + h / 2, aktif ? t.vurgu2 : t.soluk); tx = x + 20; }
    var sw = 0;
    if (sayi) {
        var s = sayi > 99 ? "99+" : String(sayi);
        sw = gen(s) + 6;
        this.yr(x + w - sw - 3, y + R((h - 9) / 2), sw, 9, sayiRenk === undefined ? (aktif ? t.vurgu : t.pan3) : sayiRenk);
        this.t(s, x + w - 3 - sw / 2, y + R((h - 9) / 2) + 1, 0xffffffff, 0.5);
    }
    this.tk(etiket, tx, ty, w - (tx - x) - sw - 6, aktif ? t.yazi : t.soluk, 0);
    this.hov(x, y, w, h, 0x14ffffff);
    this.hit(x, y, w, h, act);
};
// yazi alani zemini (uzerine textbox oturur)
K.alan = function (x, y, w, h, t, ipucu, odak) {
    this.yr(x, y, w, h, odak ? t.vurgu : t.cizgi);
    this.yr(x + 1, y + 1, w - 2, h - 2, koyu(t.bg, 0.2));
    this.r(x + 2, y + 1, w - 4, 1, 0x30000000);
};
// textbox iste (cizimden sonra konum/gorunurluk uygulanir)
K.tb = function (id, x, y, w, h) { this.tbs.push([id, R(x), R(y), R(w), R(h)]); };
// ilerleme cubugu
K.bar = function (x, y, w, h, oran, c, t) {
    this.yr(x, y, w, h, koyu(t.bg, 0.3));
    var f = Math.max(0, Math.min(1, oran));
    if (f > 0) this.yr(x, y, Math.max(3, R(w * f)), h, c);
};
// onay kutusu / anahtar
K.anahtar = function (x, y, acikMi, t) {
    this.yr(x, y, 22, 11, acikMi ? t.vurgu : t.pan3);
    this.r(x + 1, y, 20, 1, 0x22ffffff);
    this.yr(acikMi ? x + 12 : x + 1, y + 1, 9, 9, acikMi ? 0xffffffff : t.soluk);
};
// =====================================================================
//  MASAUSTU
// =====================================================================
var RAKAM = {
    "0": ["###", "#.#", "#.#", "#.#", "###"], "1": [".#.", "##.", ".#.", ".#.", "###"], "2": ["###", "..#", "###", "#..", "###"],
```
