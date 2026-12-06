# codemanbilgisayar.js — üst seviye kod

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 7/12 · [önceki](_ust-seviye-6.md) · [sonraki](_ust-seviye-8.md)

```javascript
var SUNUCU = null;
var SERVER = null;
var CHUNK = 12000;
var ONB = {};        // istek onbellegi: anahtar -> parse edilmis deger
var YAZILDI = {};    // bu istekte yazilan anahtarlar (istatistik)
// =====================================================================
//  POSTA VERISI
//  pc_mail_<ad> = [ { id, kim, kimL, kime, konu, icerik, ts, okundu, kutu,
//                     yildiz, onem, ref, alindi{}, ek{}, kargo{}, sys } ]
//  kutu: gelen | giden | taslak | arsiv | cop
// =====================================================================
var KUTULAR = { gelen: 1, giden: 1, taslak: 1, arsiv: 1, cop: 1 };
var K = Katman.prototype;
// panel sinirina kirp (graphics bileseni kendisi kirpmaz)
K.kirp = function (a) {
    if (!this.W) return a;
    var x = a[0], y = a[1], w = a[2], h = a[3];
    if (x < 0) { w += x; x = 0; }
    if (y < 0) { h += y; y = 0; }
    if (x + w > this.W) w = this.W - x;
    if (y + h > this.H) h = this.H - y;
    return [x, y, w, h];
};
K.r = function (x, y, w, h, c) {
    if (w <= 0 || h <= 0) return null;
    if (this.W && (x < 0 || y < 0 || x + w > this.W || y + h > this.H)) { var k = this.kirp([x, y, w, h]); x = k[0]; y = k[1]; w = k[2]; h = k[3]; if (w <= 0 || h <= 0) return null; }
    this.n++;
    return this.g ? this.g.rect(R(x), R(y), R(w), R(h), ii(c)) : null;
};
K.gr = function (x, y, w, h, c1, c2, yatay) {
    if (w <= 0 || h <= 0) return null;
    if (this.W && (x < 0 || y < 0 || x + w > this.W || y + h > this.H)) { var k = this.kirp([x, y, w, h]); x = k[0]; y = k[1]; w = k[2]; h = k[3]; if (w <= 0 || h <= 0) return null; }
    this.n++;
    return this.g ? this.g.gradient(R(x), R(y), R(w), R(h), ii(c1), ii(c2), !!yatay) : null;
};
K.t = function (s, x, y, c, ax) {
    s = str(s);
    if (!s) return null;
```
