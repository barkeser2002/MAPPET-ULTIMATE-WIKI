# codemanbilgisayar.js — cizBilgi() (satır 3179)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizBilgi-2.md)

```javascript
// =====================================================================
//  SISTEM BILGISI
// =====================================================================
function cizBilgi(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var sw = W >= 420 ? R(W * 0.42) : W;
    A.yr(x0, y0, sw, H, t.pan2);
    var mx = x0 + sw / 2;
    A.gr(x0 + 1, y0 + 1, sw - 2, 60, alfa(t.vurgu, 0x40), 0);
    glifCiz(A, "ekran", R(mx - 18), y0 + 10, 3, t.vurgu2, t.vurgu);
    A.t("AthenaOS " + CONFIG.surum, mx, y0 + 50, t.yazi, 0.5);
    A.t("AthenaBook Pro", mx, y0 + 61, t.soluk, 0.5);
    var bil = [["Islemci", "AthenaCore i7 (8 cekirdek)"], ["Bellek", "16 GB"], ["Depolama", "512 GB SSD"], ["Ag", "NKVD Fiber"],
               ["Cevrimici", oyuncuListesi().length + " oyuncu"], ["Rehber", rehberListe().length + " kayitli"]];
    var cy = y0 + 78;
    for (var i = 0; i < bil.length && cy + 10 < y0 + H; i++) {
        A.t(bil[i][0], x0 + 8, cy, t.soluk, 0);
        A.tk(bil[i][1], x0 + sw - 8, cy, sw - 70, t.yazi, 1);
        cy += 12;
    }
    if (W < 420) return;
    var x = x0 + sw + 5, w = W - sw - 5;
    A.yr(x, y0, w, H, t.pan2);
    cy = y0 + 6;
    A.t("HESAP", x + 8, cy, t.vurgu2, 0); cy += 12;
    avatar(A, x + 8, cy, 28, pName(p));
    A.tk(pName(p), x + 42, cy + 3, w - 50, t.yazi, 0);
    A.t(yetkiliMi(p) ? "Yonetici" : "Vatandas", x + 42, cy + 15, yetkiliMi(p) ? t.uyari : t.iyi, 0);
    cy += 36;
    var kutu = benimKutu(p);
    var ist = [["Gelen", klasorSay(kutu, "gelen") + " yeni"], ["Giden", String(klasorSay(kutu, "giden"))], ["Dosya", String(dosyalarAl(p).length)], ["Cizim", String(galeriAl(p).length)]];
    var kw = Math.floor((w - 16 - 9) / 4);
    for (var k = 0; k < ist.length; k++) {
        var kx = x + 8 + k * (kw + 3);
        A.yr(kx, cy, kw, 28, t.pan3);
```
