# codemanbilgisayar.js — cizPostaOku() (satır 2051)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](cizPostaOku-2.md)

```javascript
function cizPostaOku(A, p, st, L, t, x, y, w, h, m, geri) {
    A.yr(x, y, w, h, t.pan2);
    var ay = ayarlarAl(p);
    var cy = y + 5;
    var bx = x + 5;
    if (geri) { A.btn(x + 4, cy, 16, 14, "posta_geri", "", t, { ikon: "move_left" }); bx = x + 24; }
    // konu
    var bas = sar(m.konu, w - (bx - x) - 26, 2);
    for (var i = 0; i < bas.length; i++) A.t(bas[i], bx, cy + 2 + i * 10, t.yazi, 0);
    A.btn(x + w - 20, cy, 16, 14, "posta_yildiz:" + m.id, "", t, { ikon: "favorite", tip: "hayalet", fg: m.yildiz ? t.uyari : t.soluk });
    cy += bas.length * 10 + 6;
    // gonderen
    avatar(A, x + 5, cy, 18, m.kim);
    var gidenMi = m.kutu === "giden" || m.kutu === "taslak";
    A.tk((m.sys ? "[Sistem] " : "") + m.kim + (m.onem ? "  !" : ""), x + 28, cy, w - 34, m.sys ? t.uyari : t.yazi, 0);
    A.tk("Kime: " + (m.kime || "-"), x + 28, cy + 10, w - 34, t.soluk, 0);
    cy += 21;
    A.t(gunAdi(m.ts) + ", " + tsTarih(m.ts) + "  " + tsSaat(m.ts, ay.saat24), x + 5, cy, alfa(t.soluk, 0xbb), 0);
    if (m.kutu === "giden") {
        var n = alindiSay(m), top = aliciSay(m);
        A.t(n ? (n >= top ? "Okundu" : "Okundu " + n + "/" + top) : "Iletildi", x + w - 6, cy, n ? t.iyi : t.soluk, 1);
    }
    cy += 11;
    A.ayrac(x + 4, cy, w - 8, t);
    cy += 4;
    // ek / kargo kartlari
    if (m.ek) {
        A.yr(x + 4, cy, w - 8, 18, t.pan3);
        A.i(m.ek.tur === "cizim" ? "image" : "file", x + 13, cy + 9, m.ek.tur === "cizim" ? 0xffff8fb1 : 0xff7dd3fc);
        var etiket = m.kutu === "gelen" || m.kutu === "arsiv" ? (m.ekKaydedildi ? "Kaydedildi" : "Kaydet") : "";
        var ew = etiket ? gen(etiket) + 12 : 0;
        A.tk(m.ek.ad + (m.ek.tur !== "cizim" ? "  (" + boyutStr(str(m.ek.icerik).length) + ")" : ""), x + 22, cy + 5, w - 34 - ew, t.yazi, 0);
```
