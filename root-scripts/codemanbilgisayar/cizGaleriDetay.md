# codemanbilgisayar.js — cizGaleriDetay() (satır 2714)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizGaleriDetay(A, p, st, L, t, x, y, w, h, g, geri) {
    A.yr(x, y, w, h, t.pan2);
    if (!g) {
        A.i("image", x + w / 2, y + h / 2 - 10, t.cizgi);
        A.t("Bir cizim sec", x + w / 2, y + h / 2 + 4, t.soluk, 0.5);
        return;
    }
    var bx = x + 6;
    if (geri) { A.btn(x + 4, y + 4, 16, 14, "galeri_kapat", "", t, { ikon: "move_left" }); bx = x + 24; }
    A.tk(g.ad, bx, y + 5, w - (bx - x) - 6, t.yazi, 0);
    A.t(tsTarih(g.ts) + " " + tsSaat(g.ts, true), bx, y + 15, t.soluk, 0);
    var pw = w - 12, ph = h - 70;
    var s = Math.max(1, Math.floor(Math.min(pw / CONFIG.tuvalW, ph / CONFIG.tuvalH)));
    tuvalCiz(A, g.px, x + R((w - s * CONFIG.tuvalW) / 2), y + 30, s, false);
    var araclar = [["galeri_duzenle:" + g.id, "Duzenle", "edit", "ana"], ["galeri_postala:" + g.id, "Postala", "upload", ""],
                   ["galeri_ad:" + g.id, "Ad", "edit", ""], ["galeri_sil:" + g.id, "Sil", "remove", "tehlike"]];
    aracCubugu(A, x + 4, y + h - 20, w - 8, 17, araclar, t);
}
```
