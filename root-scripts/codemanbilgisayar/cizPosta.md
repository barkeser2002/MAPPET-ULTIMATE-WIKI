# codemanbilgisayar.js — cizPosta() (satır 1935)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](cizPosta-2.md)

```javascript
// =====================================================================
//  POSTA UYGULAMASI
// =====================================================================
function cizPosta(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var kutu = benimKutu(p);
    var NW = clamp(R(W * 0.2), 84, 118);

    // ---- sol menu ----
    A.yr(x0, y0, NW, H, t.pan2);
    A.btn(x0 + 4, y0 + 4, NW - 8, L.BH + 2, "posta_yeni", "Yeni posta", t, { tip: "ana", ikon: "add" });
    var oy = y0 + L.BH + 10, oh = L.kucuk ? 16 : 18;
    for (var i = 0; i < POSTA_KLASOR.length; i++) {
        var k = POSTA_KLASOR[i];
        if (k.id === "rehber") { A.ayrac(x0 + 6, oy + 2, NW - 12, t); oy += 6; }
        var sayi = k.id === "rehber" ? 0 : klasorSay(kutu, k.id);
        var aktif = !st.yaz && st.pk === k.id;
        A.ogeSatir(x0 + 3, oy, NW - 6, oh, "posta_klasor:" + k.id, k.ad, k.ikon, sayi, aktif, t,
            k.id === "gelen" && sayi ? t.vurgu : undefined);
        oy += oh + 1;
    }
    // depolama
    if (oy + 26 < y0 + H) {
        var by = y0 + H - 20;
        A.t("Depo", x0 + 6, by - 2, t.soluk, 0);
        A.t(kutu.length + "/" + CONFIG.maxMail, x0 + NW - 6, by - 2, t.soluk, 1);
        var oran = kutu.length / CONFIG.maxMail;
        A.bar(x0 + 6, by + 9, NW - 12, 4, oran, oran > 0.85 ? t.kotu : t.vurgu, t);
    }

    var rx = x0 + NW + 5, rw = W - NW - 5;
    if (st.yaz) { cizPostaYaz(A, p, st, L, t, rx, y0, rw, H); return; }
    if (st.pk === "rehber") { cizRehber(A, p, st, L, t, rx, y0, rw, H); return; }

    var liste = mailListe(kutu, st.pk, st.para, st.pfiltre);
    var tek = rw < 330;           // dar ekran: tek panel
    var LW = tek ? rw : clamp(R(rw * 0.44), 140, 250);
    var okuX = rx + LW + 5, okuW = rw - LW - 5;
```
