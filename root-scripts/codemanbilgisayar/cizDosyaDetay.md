# codemanbilgisayar.js — cizDosyaDetay() (satır 2459)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizDosyaDetay-2.md)

```javascript
function cizDosyaDetay(A, p, st, L, t, x, y, w, h, f, arr, geri) {
    A.yr(x, y, w, h, t.pan2);
    if (!f) {
        var kl = dosyaBul(arr, st.dk);
        A.i("folder", x + w / 2, y + h / 2 - 22, t.cizgi);
        A.t(kl ? kl.ad : "Ana dizin", x + w / 2, y + h / 2 - 8, t.yazi, 0.5);
        A.t(dosyaCocuklar(arr, st.dk).length + " oge", x + w / 2, y + h / 2 + 4, t.soluk, 0.5);
        A.t("Bir dosya sec veya yeni olustur.", x + w / 2, y + h / 2 + 18, alfa(t.soluk, 0x99), 0.5);
        return;
    }
    var bx = x + 5;
    if (geri) { A.btn(x + 4, y + 4, 16, 14, "dosya_kapat", "", t, { ikon: "move_left" }); bx = x + 24; }
    A.i(dosyaTurIkon(f.tur), bx + 6, y + 11, dosyaTurRenk(f.tur));
    A.tk(f.ad, bx + 15, y + 4, w - (bx - x) - 22, t.yazi, 0);
    A.tk(dosyaTurAd(f.tur) + "  -  " + tsTarih(f.ts) + " " + tsSaat(f.ts, true), bx + 15, y + 14, w - (bx - x) - 22, t.soluk, 0);
    var cy = y + 26;
    A.ayrac(x + 4, cy - 2, w - 8, t);
    var araclar;
    if (f.tur === "folder") {
        var n = dosyaCocuklar(arr, f.id).length;
        A.i("folder", x + w / 2, cy + 30, t.uyari);
        A.t(n + " oge", x + w / 2, cy + 44, t.soluk, 0.5);
        A.tk(dosyaYolStr(arr, f.id), x + w / 2, cy + 56, w - 12, alfa(t.soluk, 0xaa), 0.5);
        araclar = [["dosya_git:" + f.id, "Ac", "folder", "ana"], ["dosya_ad:" + f.id, "Adlandir", "edit", ""], ["dosya_sil:" + f.id, "Sil", "remove", "tehlike"]];
    } else if (f.tur === "cizim") {
        var g = galeriBul(galeriAl(p), f.galeriId);
        var pw = w - 16, ph = h - 60;
        if (g) {
            var s = Math.max(1, Math.floor(Math.min(pw / CONFIG.tuvalW, ph / CONFIG.tuvalH)));
            var gw = s * CONFIG.tuvalW, gh = s * CONFIG.tuvalH;
            tuvalCiz(A, g.px, x + R((w - gw) / 2), cy + 4, s, false);
```
